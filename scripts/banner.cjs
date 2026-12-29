// Render an editorial cover using a supplied illustration at its original aspect ratio.
// Node 18+ and @napi-rs/canvas. No network or repository discovery.
const fs = require('node:fs');
const path = require('node:path');
const deps = path.join(require('node:os').homedir(), '.cache', 'codex-runtimes',
  'codex-primary-runtime', 'dependencies', 'node');
const {createCanvas, loadImage} = require(require.resolve('@napi-rs/canvas', {paths:[__dirname, deps]}));
const [art, out, title, category, number] = process.argv.slice(2);
if (!art || !out || !title || !category || !/^\d{2,3}$/.test(number || '')) {
  throw Error('Usage: node banner.cjs cover.webp output-dir "Web2Figma" "Product Design" 02');
}
const width = 1600, height = 484;
function draw(image, dark) {
  const page = createCanvas(width,height);
  const ctx = page.getContext('2d');
  const ink = dark ? '#eef2f7' : '#1a1a1a';
  const muted = dark ? '#acb9c9' : '#555d65';
  const blue = '#96c8ff';
  const sans = '"Arial", "Helvetica Neue", "Microsoft YaHei", "DejaVu Sans", sans-serif';
  ctx.fillStyle = dark ? '#111317' : '#ffffff';
  ctx.fillRect(0,0,width,height);
  for (const [x,y,r] of [[50,0,530],[1170,285,530]]) {
    const wash = ctx.createRadialGradient(x,y,1,x,y,r);
    wash.addColorStop(0, dark ? '#29426399' : '#e8f3ffcc');
    wash.addColorStop(1, dark ? '#29426300' : '#e8f3ff00');
    ctx.fillStyle = wash;
    ctx.fillRect(0,0,width,height);
  }
  ctx.fillStyle = dark ? '#ffffff0b' : '#00000009';
  for(let x=0;x<width;x+=48) ctx.fillRect(x,0,1,height);
  for(let y=0;y<height;y+=48) ctx.fillRect(0,y,width,1);
  ctx.strokeStyle = dark ? '#ffffff25' : '#00000017';
  ctx.lineWidth=2;
  ctx.font='bold 108px '+sans;
  ctx.textAlign='right';
  ctx.strokeText(number,1570,110);
  ctx.textAlign='left';
  ctx.fillStyle=blue;
  ctx.strokeStyle=ink;
  ctx.beginPath();ctx.arc(102,105,9,0,2*Math.PI);ctx.fill();ctx.stroke();
  ctx.fillStyle=ink;
  ctx.font='bold 32px '+sans;
  ctx.fillText('Agent Skill',127,116);
  const measure=(str,px)=>{
    ctx.font='bold '+px+'px '+sans;
    return ctx.measureText(str).width;
  };
  const words=title.trim().split(/\s+/);
  let lines=[title];
  if (measure(title,98)>750 && words.length>1) {
    let best=Infinity;
    for(let i=1;i<words.length;i++){
      const option=[words.slice(0,i).join(' '),words.slice(i).join(' ')];
      const max=Math.max(...option.map(t=>measure(t,100)));
      if(max<best){ best=max; lines=option; }
    }
  }
  let size=lines.length===2?100:154;
  while(size>=64 && lines.some(t=>measure(t,size)>750)) size-=2;
  if(size<64) throw Error('Choose a shorter display title.');
  lines.forEach((line,i)=>{
    const y=240+size*(0.34+i-(lines.length-1)/2);
    const length=measure(line,size);
    if (i===lines.length-1) {
      ctx.fillStyle= dark ? '#96c8ff66' : blue;
      ctx.fillRect(90,y-size*0.17,length+10,size*0.22);
    }
    ctx.fillStyle=ink;
    ctx.fillText(line,86,y);
  });
  ctx.fillStyle=muted;
  ctx.font='bold 25px '+sans;
  const label=category.toUpperCase().split('').join('\u2009');
  if(ctx.measureText(label).width>750) throw Error('Shorten the category.');
  ctx.fillText(label,94,388);
  const scale=Math.min(640/image.width,428/image.height);
  const w=image.width*scale, h=image.height*scale;
  if (dark) {
    const glow=ctx.createRadialGradient(1180,245,90,1180,245,390);
    glow.addColorStop(0,'#96c8ff60');
    glow.addColorStop(1,'#96c8ff00');
    ctx.fillStyle=glow;
    ctx.fillRect(0,0,width,height);
    ctx.shadowColor='#dceeff';
    ctx.shadowBlur=6;
  }
  ctx.drawImage(image,1180-w/2,454-h,w,h);
  return page.toBuffer('image/png');
}
(async()=>{
  const image=await loadImage(fs.readFileSync(art));
  const light=draw(image,false), dark=draw(image,true);
  fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(path.join(out,'banner.png'),light);
  fs.writeFileSync(path.join(out,'banner-dark.png'),dark);
})().catch(err=>{ console.error(err.message);process.exitCode=1; });
