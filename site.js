(function(){
  var root=document.documentElement,KEY='theme';
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  var t=get()||(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');
  root.setAttribute('data-theme',t);
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.querySelector('.theme-toggle');
    if(b){b.setAttribute('aria-pressed',t==='light');b.addEventListener('click',function(){
      t=root.getAttribute('data-theme')==='light'?'dark':'light';
      root.setAttribute('data-theme',t);b.setAttribute('aria-pressed',t==='light');
      try{localStorage.setItem(KEY,t)}catch(e){}
    })}
    var cards=document.querySelectorAll('.dock-card');
    cards.forEach(function(c){var h=c.querySelector('.dock-head');
      h.addEventListener('click',function(){
        if(!matchMedia('(max-width:820px)').matches)return;
        var was=c.classList.contains('open');
        cards.forEach(function(x){x.classList.remove('open')});
        if(!was)c.classList.add('open');
      })});
    document.addEventListener('click',function(e){if(!e.target.closest('.dock'))cards.forEach(function(x){x.classList.remove('open')})});
  });
})();
