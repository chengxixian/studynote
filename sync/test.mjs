import assert from 'node:assert/strict'
import {prepare} from './engine.js'
const tree=[]
const api={
 async findRootFolder(name){return this.findChildByName('0',name)},
 async findChildByName(pid,name){return tree.find(f=>f.pid===pid&&f.name===name)},
 async listDirectory(pid){return tree.filter(f=>f.pid===pid)},
 async ensureFolder(pid,name){
  const f=await this.findChildByName(pid,name)
  if(f)return f.fid
  const fid=crypto.randomUUID()
  tree.push({pid,name,fid,isDirectory:true})
  return fid
 },
 async uploadFile(pid,name,bytes){tree.push({pid,name,size:bytes.length,bytes})},
 async downloadFile(f){return f.bytes}
}
const sample={subjects:[{name:'高等数学',id:'subj-math',chapters:[{name:'极限',id:'chap-limits',cards:[{id:'c-sec',title:'测试',content:'∫∞</script>'}]}]}]}
const render=(s,c)=>'<html><head></head><body>'+c.name+'</body></html>'
const preview=d=>prepare(api,'studynote',d.state,d.base,render)
const sync=async d=>Object.assign(d,await (await preview(d)).commit())
const a={state:sample,base:{device:'one'}},b={state:{subjects:[]},base:{device:'two'}}
const edit=(d,t)=>d.state.subjects[0].chapters[0].cards[0].content=t
assert.equal((await preview(a)).changes.length,1)
assert.equal(tree.length,0)
await sync(a)
assert.match(tree.find(x=>x.name.endsWith('.html')).name,/高等数学 · 极限/)
await sync(b)
assert.deepEqual(b.state,sample)
assert.deepEqual((await preview(b)).changes,[])
edit(a,'A')
await sync(a)
await sync(b)
assert.deepEqual(b.state,a.state)
edit(a,'ABC')
edit(b,'XYZ')
await sync(a)
await sync(b)
await sync(a)
for(const d of [a,b]){
 assert.equal(d.state.subjects.length,2)
 assert.deepEqual(d.state.subjects.map(s=>s.chapters[0].cards[0].content).sort(),['ABC','XYZ'])
 assert.deepEqual((await preview(d)).changes,[])
}
a.state.subjects.shift()
await sync(a)
assert.equal((await preview(b)).changes[0][0],'本机移除')
await sync(b)
assert.equal(b.state.subjects.length,1)
console.log('Preview, HTML roundtrip, incremental edit, concurrent conflict, deletion PASS')
