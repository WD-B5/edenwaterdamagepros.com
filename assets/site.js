(function(){
  var nav=document.querySelector('nav.main');
  var btn=document.getElementById('burger');
  if(!nav||!btn){return;}
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
  });
  nav.querySelectorAll('.mobilemenu a').forEach(function(a){
    a.addEventListener('click',function(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');});
  });
  window.addEventListener('resize',function(){
    if(window.innerWidth>900){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}
  });
})();
