import {buildSyncPlan} from './vendor/sync-engine.ts'
import {sha256Hex} from './vendor/hash.ts'
import {createBatchManifest,parseBatchManifest} from './vendor/manifest.ts'
const enc=new TextEncoder()
const decode=b=>new TextDecoder('utf-8',{fatal:true}).decode(b)
const limit=4*1024*1024
const pathOf=(s,c)=>s.id+'/'+c.id+'.html'
const valid=/^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\.html$/
const vault='studynote-html-v1'
function pack(s,c,render){
 const {chapters,...subject}=s
 const meta=JSON.stringify({subject,chapter:c}).replaceAll('<','\\u003c')
 return enc.encode(render(s,c).replace('</head>',()=>'<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px/1.7 system-ui;margin:24px auto;max-width:840px;padding:0 18px;overflow-wrap:anywhere}article{border-bottom:1px solid #ccc;padding:12px 0}svg{max-width:100%}table{display:block;overflow:auto}</style><script type="application/json" id="studynote-data">'+meta+'</script></head>'))
}
function unpack(bytes,path){
 const raw=decode(bytes).match(/<script type="application\/json" id="studynote-data">([^<]*)<\/script>/)
 if(!raw)throw Error('缺少 HTML 章节数据')
 const {subject:s,chapter:c}=JSON.parse(raw[1])
 if(!valid.test(path)||pathOf(s,c)!==path||typeof s.name!=='string'||typeof c.name!=='string'||!Array.isArray(c.cards)||!c.cards.every(k=>typeof k.content==='string'&&typeof k.title==='string'&&typeof k.id==='string'))throw Error('章节格式错误')
 return {s,c}
}
async function list(api,parent,name){
 const dir=parent&&await api.findChildByName(parent,name)
 if(dir&&!dir.isDirectory)throw Error('同步目录同名文件冲突')
 return dir?await api.listDirectory(dir.fid):[]
}
export async function prepare(api,folder,state,base,render){
 const local=new Map(),labels=new Map(),localFiles=[]
 for(const s of state.subjects)for(const c of s.chapters){
  if(c.localCopy)continue
  const path=pathOf(s,c)
  if(!valid.test(path)||local.has(path))throw Error('章节编号重复或无效')
  const bytes=pack(s,c,render)
  if(bytes.length>limit)throw Error('章节超过 4 MiB，请拆分：'+c.name)
  local.set(path,bytes)
  labels.set(path,(s.name+' · '+c.name).replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').slice(0,45))
  localFiles.push({path,sha256:await sha256Hex(bytes),size:bytes.length})
 }
 const root=await api.findRootFolder(folder)
 if(root&&!root.isDirectory)throw Error('网盘有同名文件')
 if(base.root&&base.root!==root?.fid)throw Error('原网盘目录已变化，暂停同步')
 const manifests=await list(api,root?.fid,'versions')
 const files=await list(api,root?.fid,'HTML')
 const blobs=new Map()
 for(const f of files){
  const id=f.name.match(/([a-f0-9]{64})\.html$/)?.[1]
  if(id)blobs.set(id,f)
 }
 const events=new Map()
 for(const f of manifests){
  if(!/^[a-f0-9]{64}\.json$/.test(f.name))continue
  const batch=await parseBatchManifest(await api.downloadFile(f,limit),vault,f.name)
  for(const e of batch.events){
   if(!valid.test(e.path))throw Error('同步目录含不支持的路径')
   events.set(e.id,e)
  }
 }
 const plan=await buildSyncPlan({localFiles,presentPaths:[...local.keys()],snapshots:base.snapshots||{},remoteEvents:[...events.values()],deviceId:base.device,now:Date.now(),configDir:'.studynote'})
 if(plan.skipped.length)throw Error(plan.skipped[0].reason)
 const changes=[],next=JSON.parse(JSON.stringify(state))
 const uploads=new Map()
 for(const e of plan.events){
  changes.push([e.kind==='file'?'上传':'同步删除',labels.get(e.path)||e.path])
  if(e.kind==='file'&&!blobs.has(e.sha256))uploads.set(e.sha256,e)
 }
 async function get(e){
  let bytes=local.get(e.path)
  if(!bytes||await sha256Hex(bytes)!==e.sha256){
   const file=blobs.get(e.sha256)
   if(!file||file.size>limit)throw Error('找不到完整的 HTML 版本')
   bytes=await api.downloadFile(file,limit)
  }
  if(await sha256Hex(bytes)!==e.sha256)throw Error('文件校验失败，未覆盖本地数据')
  return unpack(bytes,e.path)
 }
 function apply(s,c){
  let subject=next.subjects.find(x=>x.id===s.id)
  if(!subject){subject={...s,chapters:[]};next.subjects.push(subject)}
  else Object.assign(subject,s,{chapters:subject.chapters})
  const i=subject.chapters.findIndex(x=>x.id===c.id)
  if(i<0)subject.chapters.push(c)
  else subject.chapters[i]=c
 }
 for(const p of plan.paths){
  const {winner,conflictCopies,deleted}=p.result
  for(const event of conflictCopies){
   if(event.kind!=='file')continue
   const id='conflict-'+event.id
   if(next.subjects.some(s=>s.chapters.some(c=>c.id===id)))continue
   const {s,c}=await get(event)
   changes.push(['保留冲突副本',c.name])
   apply({...s,id:'conflicts',name:'同步冲突'},{...c,id,localCopy:true,name:c.name+' · '+new Date(event.createdAt).toLocaleDateString()})
  }
  if(deleted&&p.localPresent){
   changes.push(['本机移除',labels.get(p.path)])
   for(const s of next.subjects)s.chapters=s.chapters.filter(c=>pathOf(s,c)!==p.path)
  }else if(winner&&winner.sha256!==p.expectedLocalHash){
   const {s,c}=await get(winner)
   changes.push(['下载',s.name+' · '+c.name])
   apply(s,c)
  }
 }
 next.subjects=next.subjects.filter(s=>s.chapters.length||state.subjects.some(t=>t.id===s.id&&!t.chapters.length))
 if(!next.subjects.length)throw Error('同步将清空本机，请先备份')
 return {changes,async commit(){
  let fid=root?.fid
  if(plan.events.length){
   fid=fid||await api.ensureFolder('0',folder)
   const html=await api.ensureFolder(fid,'HTML'),versions=await api.ensureFolder(fid,'versions')
   for(const [hash,e] of uploads){
    await api.uploadFile(html,labels.get(e.path)+' - '+hash+'.html',local.get(e.path))
   }
   const batch=await createBatchManifest(vault,base.device,plan.events)
   await api.uploadFile(versions,batch.batchId+'.json',batch.bytes)
  }
  return {state:next,base:{device:base.device,root:fid,snapshots:plan.nextSnapshots}}
 }}
}
