const main=document.querySelector('main'), art=document.querySelector('#art')
const variants=['circuit','wave','pixel'].flatMap(n=>[n,n+'-dark'])
document.querySelector('nav').innerHTML=variants.map(n=>`<a href="#${n}">${n}</a>`).join('')
const A='var(--a)',B='var(--b)',bg='var(--bg)'
function draw(){
 const [theme,dark]=(variants.find(n=>location.hash==='#'+n)||variants[0]).split('-')
 main.className=theme+(dark?' dark':'')
 const rgb=v=>getComputedStyle(main).getPropertyValue('--'+v).trim().slice(1).match(/../g).map(h=>parseInt(h,16)/255)
 const channels=['R','G','B'].map((c,i)=>`<feFunc${c} type="table" tableValues="${[0,rgb('a')[i],rgb('a')[i],rgb('b')[i],rgb('b')[i]*.42+rgb('screen')[i]*.58,rgb('screen')[i],rgb('screen')[i]].join(' ')}"/>`).join('')
 let s=`<defs><filter id="tint" color-interpolation-filters="sRGB"><feColorMatrix values="0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 1 0"/><feComponentTransfer>${channels}</feComponentTransfer></filter>
 <linearGradient id="flow"><stop stop-color="${A}"/><stop offset="1" stop-color="${B}"/></linearGradient>
 <radialGradient id="lit"><stop stop-color="${A}" stop-opacity=".24"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient></defs>`
 const line=(d,c=A,w=1,o=1)=>s+=`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" opacity="${o}"/>`
 const box=(x,y,w,h,c,o=1)=>s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`
 const dot=(x,y,r,c,o=1)=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`
 dot(1370,140,260,'url(#lit)')
 if(theme==='circuit'){
 dot(240,135,300,'url(#lit)')
 for(let x=0;x<1584;x+=32)line('M'+x+' 0v310',A,1,.064)
 for(let y=0;y<310;y+=32)line('M0 '+y+'h1584',A,1,.064)
 for(let x=32;x<1584;x+=96)for(let y=32;y<310;y+=96)if(x<490||x>1190)line(`M${x-4} ${y}h8m-4 -4v8`,A,1,.45)
 s+='<g transform="translate(320 133)">'
 for(let j=0;j<4;j++){
 s+='<g transform="rotate('+j*90+')">'
 for(let i=-3;i<=3;i++){
 let x=i*12,y=80+Math.abs(i)*9,v=i*17
 let c=i%2?A:B
 line(`M${x} 52V${y}l${v} ${Math.abs(v)}v${i%2 && j!==3?170:16}`,c,1.6,.58)
 dot(x+v,y+Math.abs(v)+16,3.6,c)
 box(x-3,49,6,14,c,.75)
 }
 s+='</g>'
 }
 s+=`<rect x="-54" y="-54" width="108" height="108" rx="12" fill="${bg}" stroke="${A}" stroke-width="3"/><rect x="-45" y="-45" width="90" height="90" rx="6" fill="${A}" opacity=".13"/>`
 line('M-17 -15L-33 0L-17 15M17 -15L33 0L17 15M6 -23L-6 23',A,6)
 s+='</g>'
 line('M795 225H925l9 -9h25',A,4);dot(959,216,5,B)
 line('M1010 218h85l38 -38h41m-14 -14l14 14 -14 14',A,4);dot(1010,218,6,B)
 }else if(theme==='wave'){
 dot(175,65,344,'url(#lit)')
 s+='<defs><linearGradient id="fade"><stop stop-color="var(--a)"/><stop offset=".62" stop-color="var(--b)"/><stop offset="1" stop-color="var(--b)" stop-opacity="0"/></linearGradient></defs>'
 for(let i=0;i<68;i++){
 line(`M-40 ${80+i*4}C180 ${-240+i*9} 258 ${420-i*7} 515 ${88+i*3}`,'url(#fade)',1.55,.58-i*.004)
 line(`M1190 ${285-i*2}Q1350 ${-150+i*9} 1610 ${130-i*3}`,'url(#flow)',1.2,.32)
 }
 for(let i=0;i<4;i++)s+=`<ellipse cx="1364" cy="160" rx="${209+i*10}" ry="${102+i*10}" transform="rotate(-28 1364 160)" fill="none" stroke="${B}" opacity=".42"/>`
 line('M801 224Q877 209 961 222Q917 221 868 230','url(#flow)',4)
 line('M991 203C1078 269 1145 196 1094 188C1052 182 1091 279 1180 164M1152 168L1180 164L1179 192','url(#flow)',4)
 }else{
 for(let x=0;x<1584;x+=9)for(let y=0;y<310;y+=9){
 let r=Math.max(0,1.9-Math.min(x,1584-x)/290)
 if(r>0)box(x,y,r*1.75,r*1.75,A,.35)
 }
 for(let i=0;i<12;i++){
 let x=470-i*27,y=i*30-50
 line(`M0 ${y+122}H${x-122}l122 -122`,A,12,.115)
 }
 const cube=(x,y,k,c)=>{
 s+=`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}" stroke="${bg}" stroke-width="3"><path d="M0 0l54 -30 54 30 -54 30Z"/><path d="M0 0l54 30v62L0 62Z" fill="color-mix(in srgb, ${c} 65%, ${bg})"/><path d="M108 0L54 30v62l54 -30Z" fill="color-mix(in srgb, ${c} 87%, ${bg})"/></g>`
 }
 cube(216,126,1,A);cube(324,126,1,A);cube(270,156,1,A);cube(270,77,1,B)
 for(const [x,y] of [[173,99],[434,64],[390,237],[1210,32],[1530,77]]){box(x,y,13,13,B);box(x+18,y-18,8,8,A)}
 for(let i=0;i<10;i++)line(`M${828+i*14} 239l7 -12`,B,8)
 line('M1016 207h80v-13h21v-13h68m-22 -20h12v10h10v20h-10v10h-12',A,7)
 }
 art.innerHTML=s
}
window.onhashchange=draw
draw()
