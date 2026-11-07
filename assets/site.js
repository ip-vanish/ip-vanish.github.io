(function(){
  var h=document.querySelector('header.site'),b=document.querySelector('.hamb');
  if(h&&b){b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')})}
  var s=document.querySelector('.subsel');
  if(s){s.addEventListener('change',function(){if(s.value)location.href=s.value})}
})();
(function(){
  var EVT="cta_click";
  function send(info){
    try{if(window.gtag){gtag('event',EVT,{offer:info.offer,place:info.place,page_path:location.pathname,transport_type:'beacon'})}
        else if(window.dataLayer){dataLayer.push({event:EVT,offer:info.offer,place:info.place,page_path:location.pathname})}}catch(e){}
    try{if(window.zbClick)window.zbClick(info)}catch(e){}
  }
  document.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a[data-track]');
    if(!a)return;
    send({event:EVT,offer:a.getAttribute('data-offer')||'',place:a.getAttribute('data-place')||'',page:location.pathname,href:a.getAttribute('href')||''});
  },true);
})();
