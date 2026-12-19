const fs=require('fs'),vm=require('vm'),noop=()=>{};
const el=new Proxy({getContext:k=>k==='2d'?el:null,style:{},classList:{toggle:noop,add:noop,remove:noop},dataset:{},options:[],children:[],value:'0',querySelectorAll:()=>[]},{get:(o,k)=>o[k]??noop});
el.parentElement=el;
let ctx={Option:function(){},document:{querySelector:()=>el,getElementById:()=>el,createElement:()=>el,querySelectorAll:()=>[],body:el,documentElement:el,addEventListener:noop},window:el,innerWidth:960,innerHeight:600,devicePixelRatio:1,requestAnimationFrame:noop,addEventListener:noop,performance,console,localStorage:el,save:(f,a)=>fs.writeFileSync(f+'.bin',Buffer.from(new Float32Array(a).buffer))};
vm.runInNewContext(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+`
for(tier of [3,2,1,0])for(let m of ['ext','int','stairs','hall','lift','street','top']){
 change(m);updateTraffic(0,true);
 if(mode!==m||!verts.length||verts.length%27||!verts.every(Number.isFinite))throw Error(m)
 if(tier===3){console.log(m,verts.length,glassVerts.length);save(m+'verts',verts);save(m+'glassVerts',glassVerts)}
}`,ctx)
