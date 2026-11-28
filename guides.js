// Ticks, search and "hide found" for the guide pages. Ticks stay in this browser only.
(function(){
  var main=document.querySelector('main.guide[data-cat]');if(!main)return;
  var key='owt.web.'+main.getAttribute('data-cat');
  var done={};try{done=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  var items=[].slice.call(document.querySelectorAll('.it[data-id]'));
  var prog=document.querySelector('.prog'),count=document.querySelector('.count');
  function save(){try{localStorage.setItem(key,JSON.stringify(done))}catch(e){}}
  function refresh(){var n=0;items.forEach(function(li){if(done[li.dataset.id])n++});if(prog)prog.textContent=n;update()}
  items.forEach(function(li){var cb=li.querySelector('input[type=checkbox]');if(!cb)return;
    if(done[li.dataset.id]){cb.checked=true;li.classList.add('done')}
    cb.addEventListener('change',function(){if(cb.checked){done[li.dataset.id]=1;li.classList.add('done')}else{delete done[li.dataset.id];li.classList.remove('done')}save();refresh()})});
  var f=document.querySelector('.filter'),hf=document.querySelector('.hidefound input');
  function update(){var q=(f&&f.value||'').toLowerCase().trim(),shown=0;
    items.forEach(function(li){var ok=!q||li.textContent.toLowerCase().indexOf(q)>=0;li.style.display=ok?'':'none';if(ok&&!(hf&&hf.checked&&li.classList.contains('done')))shown++});
    [].forEach.call(document.querySelectorAll('.grp'),function(g){var any=[].some.call(g.querySelectorAll('.it'),function(li){return li.style.display!=='none'&&!(hf&&hf.checked&&li.classList.contains('done'))});g.style.display=any?'':'none'});
    if(count)count.textContent=shown+' shown'}
  if(f)f.addEventListener('input',update);
  if(hf)hf.addEventListener('change',function(){document.body.classList.toggle('hide-found',hf.checked);update()});
  refresh();
})();
