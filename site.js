const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
 const open = menu.getAttribute('aria-expanded') === 'true';
 menu.setAttribute('aria-expanded', String(!open));
 nav.classList.toggle('open', !open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
 nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');
}));
const links=[...nav.querySelectorAll('a[href^="#"]')];
const sections=links.map(a=>document.querySelector(a.getAttribute('href')));
function activeNav(){
 const pos=window.scrollY+Math.min(window.innerHeight/3,180);
 let active=-1;sections.forEach((s,i)=>{if(s.offsetTop<=pos)active=i});
 links.forEach((a,i)=>{a.classList.toggle('active',i===active);if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',activeNav,{passive:true});activeNav();
const items=[...document.querySelectorAll('.zoom')];
const dialog=document.getElementById('lightbox');
const expanded=document.getElementById('expanded');
const label=document.getElementById('image-label');
const count=document.getElementById('image-count');
let current=0, opener;
function show(index){
 current=(index+items.length)%items.length;
 const img=items[current].querySelector('img');
 expanded.src=img.src;expanded.alt=img.alt;label.textContent=img.alt;
 count.textContent=(current+1)+' / '+items.length;
}
items.forEach((button,i)=>button.addEventListener('click',()=>{
 opener=button;show(i);dialog.showModal();document.body.style.overflow='hidden';
}));
document.getElementById('close-image').addEventListener('click',()=>dialog.close());
document.getElementById('prev-image').addEventListener('click',()=>show(current-1));
document.getElementById('next-image').addEventListener('click',()=>show(current+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(current-1)}if(e.key==='ArrowRight'){e.preventDefault();show(current+1)}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
