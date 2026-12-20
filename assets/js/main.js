document.addEventListener('DOMContentLoaded',function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  var dp=document.getElementById('d-proj'),dc=document.getElementById('d-cat');
  function fd(){var any=false;document.querySelectorAll('#docs li').forEach(function(li){
    var ok=(!dp.value||li.dataset.project===dp.value)&&(!dc.value||li.dataset.category===dc.value);
    li.hidden=!ok;if(ok)any=true});document.getElementById('no-docs').hidden=any}
  if(dp){dp.addEventListener('change',fd);dc.addEventListener('change',fd)}
  var fn=document.getElementById('f-proj');
  if(fn)fn.addEventListener('change',function(){document.querySelectorAll('#news li').forEach(function(li){
    li.hidden=!!fn.value&&li.textContent.indexOf(fn.value)<0})});
  var f=document.getElementById('support');
  if(f){var sel=document.getElementById('s-proj'),q=new URLSearchParams(location.search).get('progetto');
    if(q){var o=sel.querySelector('[data-id="'+q+'"]');if(o)o.selected=true}
    f.addEventListener('submit',function(e){e.preventDefault();
      var t=document.getElementById('s-type').value,m=document.getElementById('s-msg').value,p=sel.options[sel.selectedIndex].text;
      location.href='mailto:'+sel.value+'?subject='+encodeURIComponent(t+' - '+p)+'&body='+encodeURIComponent(m)})}
});
