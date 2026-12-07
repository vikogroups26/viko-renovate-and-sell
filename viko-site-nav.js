document.querySelectorAll('.viko-nav-toggle').forEach(menu=>{
 const trigger=menu.querySelector('summary');
 menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){e.preventDefault();menu.open=false;trigger.focus();}});
 menu.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{menu.open=false;}));
 document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
});
