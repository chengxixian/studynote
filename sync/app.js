import {initSharing} from './sharing.js'
import QRCode from 'qrcode'
import {QuarkClient} from './vendor/quark-api.ts'
import {QuarkQrLogin} from './vendor/quark-login.ts'
import {readPairingCode} from './vendor/pairing-code.ts'
import {createSafeHeaders,assertNoRedirect} from './vendor/transport.ts'
import {prepare} from './engine.js'

const pending=new Map()
let serial=0
window.quarkReply=(id,res)=>{pending.get(id)?.(res);pending.delete(id)}
function encode(b){
 if(typeof b==='string')b=new TextEncoder().encode(b)
 let s=''
 for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192))
 return btoa(s)
}
const transport={async request(r){
 const headers=createSafeHeaders(r.url,r.cookie,r.headers,r.purpose)
 const id=++serial
 const res=await new Promise((resolve,reject)=>{
  const t=setTimeout(()=>{pending.delete(id);reject(Error('连接超时，请重试'))},90000)
  pending.set(id,x=>{clearTimeout(t);resolve(x)})
  QuarkNative.send(id,JSON.stringify({url:r.url,method:r.method,headers,max:r.maxResponseBytes,body:r.body===undefined?undefined:encode(r.body)}))
 })
 if(!res)throw Error('无法连接夸克，请检查网络后重试')
 assertNoRedirect(res.status)
 const data=Uint8Array.from(atob(res.data),ch=>ch.charCodeAt(0))
 return {...res,data,url:r.url,text:()=>new TextDecoder().decode(data)}
}}
const device=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('')
const folder='studynote'
const el=id=>document.getElementById(id)
const button=(id,name,primary=false)=>'<button class="btn '+(primary?'btn-primary':'btn-tonal')+'" id="'+id+'">'+name+'</button>'
export function start(ui){
 let session,busy=false,lastError=''
 const read=()=>{try{return JSON.parse(QuarkNative.load())}catch{return null}}
 session=read()
 const key=()=> 'studynote.sync.'+session.id
 const base=()=>JSON.parse(localStorage.getItem(key())||'null')||{device:device()}
 const save=b=>localStorage.setItem(key(),JSON.stringify(b))
 const store=s=>{
  if(!QuarkNative.save(s?JSON.stringify(s):''))throw Error('无法保存登录信息')
  session=s
 }
 const visible=box=>box.isConnected&&el('modalBackdrop').classList.contains('open')
 function panel(content){
  ui.modal('<h3 class="modal-title">夸克网盘同步</h3><div id="quarkBox">'+content+'</div><div class="modal-actions">'+button('dismiss','关闭')+'</div>')
  el('dismiss').dataset.action='close-modal'
  return el('quarkBox')
 }
 function show(message=''){
  if(busy){panel('正在同步，请稍候…');return}
  const msg=message||lastError
  const info=msg?'<p role="status">'+ui.esc(msg)+'</p>':''
  if(!session){
   panel(info+'<p>各设备登录同一夸克账号，使用专属目录 <b>/studynote</b>。每章保存为 HTML，首次同步前可预览变更。</p>'+button('qr','扫码登录',true)+button('pair','导入授权码')+'<p>使用夸克非官方网页接口。登录会话用 Android 密钥库加密保存在本机。</p>')
   el('qr').onclick=qr
   el('pair').onclick=pair
   return
  }
  const b=base()
  panel('<b>'+ui.esc(session.name||'已登录')+'</b> · /studynote/HTML<p>'+(b.last?'上次同步 '+new Date(b.last).toLocaleString():'尚未同步')+'</p>'+info+
   button('preview','预览同步',true)+button('logout','退出登录')+
   (b.last?'<label><input type="checkbox" id="onStart" '+(b.onStart?'checked':'')+'> 启动时同步</label><label><input type="checkbox" id="period" '+(b.period?'checked':'')+'> 前台每 5 分钟同步</label>':'')+
   '<p>每次变更保留历史版本。删除和冲突需手动确认，冲突副本保存在本机「同步冲突」学科。</p>')
  for(const name of ['onStart','period'])if(el(name))el(name).onchange=e=>save({...base(),[name]:e.target.checked})
  el('preview').onclick=()=>sync(false)
  el('logout').onclick=()=>{if(confirm('清除本机夸克登录信息？已有笔记会保留。')){save({...base(),onStart:false,period:false});store(null);lastError='';show()}}
 }
 async function login(cookie,box,expected){
  const client=new QuarkClient(transport,cookie)
  const account=await client.checkAccount()
  if(!visible(box))return
  if(!account.accountId||(expected&&account.accountId!==expected))throw Error('夸克账号校验失败')
  store({cookie:client.sessionCookie,id:account.accountId,name:account.nickname})
  lastError='';show('登录成功，请预览变更')
 }
 async function qr(){
  const box=panel('正在获取登录二维码…')
  try{
   const auth=new QuarkQrLogin(transport)
   const q=await auth.createSession()
   if(!visible(box))return
   box.innerHTML='<canvas></canvas><p>用已登录的夸克 App 扫码并确认。请勿分享二维码。</p>'
   await QRCode.toCanvas(box.firstChild,q.qrUrl,{width:238,margin:3})
   while(visible(box)&&Date.now()<q.expiresAt){
    await new Promise(r=>setTimeout(r,2300))
    if(!visible(box))return
    const v=await auth.poll(q)
    if(!visible(box))return
    if(v.state==='approved'){await login(await auth.exchangeTicket(v.serviceTicket),box);return}
    if(v.state!=='pending')break
   }
   if(visible(box))show('二维码已过期或取消，请重新登录')
  }catch(e){if(visible(box))show(e.message)}
 }
 function pair(){
  const box=panel('<p>在电脑端 Quark Note Sync 生成加密授权码。仅用于登录，笔记始终使用独立的 studynote 目录。</p><div class="field"><textarea id="qcode" placeholder="QPS1 授权码"></textarea><input id="qpass" type="password" autocomplete="off" placeholder="配对口令"></div>'+button('readCode','验证并登录',true))
  el('readCode').onclick=async()=>{
   try{
    const code=el('qcode').value.trim(),password=el('qpass').value
    box.textContent='正在校验…'
    const p=await readPairingCode(code,password)
    await login(p.cookie,box,p.accountId)
   }catch(e){if(visible(box))show(e.message)}
  }
 }
 async function sync(auto){
  if(busy||!session)return
  if(auto&&(document.hidden||el('modalBackdrop').classList.contains('open')||el('dockSheet').classList.contains('open')))return
  busy=true
  let box=auto?null:panel('正在检查本机与夸克网盘的版本…')
  const client=new QuarkClient(transport,session.cookie)
  const snapshot=JSON.stringify(ui.get()),b=base()
  let result=''
  try{
   if(await client.checkConnection()!==session.id)throw Error('账号已变化，请重新登录')
   const plan=await prepare(client,folder,JSON.parse(snapshot),b,ui.render)
   const changes=plan.changes
   if(auto&&changes.some(([op])=>!['上传','下载'].includes(op)))throw Error('存在删除或冲突，请手动预览同步')
   if(!auto&&changes.length){
    if(!visible(box))return
    box=panel('<b>'+changes.length+' 项变更</b><div style="max-height:42vh;overflow:auto">'+changes.map(([op,title])=>'<p>'+op+'　'+ui.esc(title)+'</p>').join('')+'</div>'+button('applySync','确认同步',true))
    const approved=await new Promise(resolve=>{
     const timer=setInterval(()=>{if(!visible(box)){clearInterval(timer);resolve(false)}},150)
     el('applySync').onclick=()=>{clearInterval(timer);resolve(true)}
    })
    if(!approved)return
    box.textContent='正在同步 HTML 笔记…'
   }
   if(JSON.stringify(ui.get())!==snapshot)throw Error('本机内容已变更，请重新预览')
   const update=await plan.commit()
   if(JSON.stringify(ui.get())!==snapshot)throw Error('本机内容已变更，未覆盖，请重新预览')
   if(changes.length)ui.apply(update.state)
   save({...b,...update.base,last:Date.now()})
   lastError=''
   result=changes.length?'已同步 '+changes.length+' 项变更':'笔记已是最新'
  }catch(e){
   lastError=result=e.name==='QuotaExceededError'?'本机空间不足，请备份后重试':e.message
  }finally{
   busy=false
   if(session&&client.sessionCookie!==session.cookie)store({...session,cookie:client.sessionCookie})
   if(el('quarkBox')&&visible(el('quarkBox')))show(result)
   else if(result&&(!auto||lastError))ui.toast(result)
  }
 }
 initSharing(ui,transport,()=>{
  if (!session) {
    show('请先登录夸克，然后重新打开分享或导入')
    return null
  }
  return new QuarkClient(transport, session.cookie)
 })
 el('square').onclick=()=>show()
 if(session&&base().last&&base().onStart)setTimeout(()=>sync(true),1200)
 setInterval(()=>{if(session&&base().last&&base().period)sync(true)},300000)
}

