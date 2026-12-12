{
const bs=[...document.querySelectorAll('#chips button')],as=[...document.querySelectorAll('[data-a]')];
bs.forEach(b=>b.addEventListener('click',()=>{const i=b.dataset.i;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));as.forEach(a=>a.hidden=a.dataset.a!==i)}));
const f=document.getElementById('f');
if(f)f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').style.display='block'});
}
