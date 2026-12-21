'use strict';
(()=>{
const box=document.getElementById('lluvia');if(!box)return;
const D={
 cuenca:{name:'En la cuenca hasta Pilar',text:'Promedio de todas las celdas de 5 km de la cuenca del río Paraguay hasta Pilar.',v:{2026:128.7,2015:72.1,1983:57.4,1992:42.1}},
 tramo:{name:'Entre Asunción y Pilar',text:'Promedio de las celdas del área que drena al río entre Asunción y Pilar.',v:{2026:131.6,2015:64.0,1983:42.1,1992:25.5}},
 celda:{name:'En la celda de Pilar',text:'Una sola celda de 5 × 5 km, la que contiene a la ciudad de Pilar.',v:{2026:262.3,2015:179.3,1983:26.7,1992:0}}
};
const Y={2015:{label:'2015–16',alt:'entre el 11 y el 25 de diciembre de 2015'},1983:{label:'1982–83',alt:'entre el 11 y el 25 de mayo de 1983'},1992:{label:'1992',alt:'entre el 11 y el 25 de mayo de 1992'}};
const mm=v=>v.toFixed(1).replace('.',',')+' mm';
const x=v=>v.toFixed(2).replace('.',',');
let zona='cuenca',year='1983';
const $=s=>box.querySelector(s),$$=s=>[...box.querySelectorAll(s)];
function draw(){
 const d=D[zona],max=Math.max(...Object.values(d.v)),now=d.v[2026];
 $('#zoneText').textContent=d.text;
 $$('.rainrow').forEach(r=>{
  const val=r.querySelector('.rval'),y=val.dataset.year,v=d.v[y];
  r.querySelector('.rbar i').style.width=(v/max*100)+'%';
  if(y==='2026'){val.innerHTML='<b>'+mm(v)+'</b>';return}
  val.innerHTML=mm(v)+'<small>'+(v>0?'2026 = '+x(now/v)+'×':'sin lluvia')+'</small>';
  r.setAttribute('aria-pressed',y===year);
 });
 $$('[data-zona]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.zona===zona));
 const p=d.v[year],lab=Y[year].label;
 $('#rainSum').innerHTML=p>0
  ?d.name+', 2026 acumuló <b>'+mm(now)+'</b>: <b>'+x(now/p)+' veces</b> lo de '+lab+' ('+mm(p)+').'
  :d.name+', 2026 acumuló <b>'+mm(now)+'</b>. En la quincena de '+lab+' no se registró lluvia.';
 const img=$('#swipePast');
 if(!img.src.endsWith('lluvia-'+year+'.webp')){img.src='lluvia-'+year+'.webp';img.alt='Lluvia acumulada '+Y[year].alt+' en la cuenca'}
 $('#swipeTag').textContent=lab;
 const ins=$('#insetPast');ins.src='pilar-'+year+'.webp';ins.alt='Celdas de 5 km alrededor de Pilar '+Y[year].alt;
 $('#insetPastCap').textContent='Entorno de Pilar · '+lab;
}
$$('[data-zona]').forEach(b=>b.addEventListener('click',()=>{zona=b.dataset.zona;draw()}));
$$('button.rainrow').forEach(b=>b.addEventListener('click',()=>{year=b.dataset.year;draw()}));
const sw=$('#swipe'),rg=$('#swipeRange');
rg.addEventListener('input',()=>sw.style.setProperty('--pos',rg.value+'%'));
draw();
})();
