// Search for the guide pages.
(function(){
  var f=document.querySelector('.filter');if(!f)return;
  var items=[].slice.call(document.querySelectorAll('.it')),count=document.querySelector('.count');
  function update(){var q=f.value.toLowerCase().trim(),shown=0;
    items.forEach(function(li){var ok=!q||li.textContent.toLowerCase().indexOf(q)>=0;li.style.display=ok?'':'none';if(ok)shown++});
    [].forEach.call(document.querySelectorAll('.grp'),function(g){g.style.display=[].some.call(g.querySelectorAll('.it'),function(li){return li.style.display!=='none'})?'':'none'});
    if(count)count.textContent=shown+' shown'}
  f.addEventListener('input',update);update();
})();
