(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  // dark / light theme
  var root=document.documentElement, tb=$('.theme');
  function paint(){ var d=root.getAttribute('data-theme')==='dark'; if(tb){ tb.setAttribute('aria-pressed',d?'true':'false'); tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode'); } }
  if(tb){ tb.addEventListener('click',function(){
    var d=root.getAttribute('data-theme')==='dark'?'light':'dark';
    root.setAttribute('data-theme',d); try{ localStorage.setItem('vidyora-theme',d); }catch(e){} paint();
  }); }
  paint();

  // mobile menu
  var mb=$('.menu'), nav=$('#nav');
  if(mb&&nav){
    mb.addEventListener('click',function(){ var o=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',o?'true':'false'); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('open')){ nav.classList.remove('open'); mb.setAttribute('aria-expanded','false'); mb.focus(); } });
  }

  // in-page tab groups: a button carries data-t = id of its panel
  $$('.tabbar').forEach(function(bar){
    var btns=$$('button',bar);
    function select(b){
      btns.forEach(function(x){
        var on=x===b; x.setAttribute('aria-selected',on?'true':'false'); x.tabIndex=on?0:-1;
        var p=document.getElementById(x.getAttribute('data-t')); if(p) p.hidden=!on;
      });
    }
    btns.forEach(function(b,i){
      b.addEventListener('click',function(){ select(b); });
      b.addEventListener('keydown',function(e){
        var n=null;
        if(e.key==='ArrowRight') n=btns[(i+1)%btns.length]; else if(e.key==='ArrowLeft') n=btns[(i-1+btns.length)%btns.length];
        if(n){ e.preventDefault(); n.focus(); select(n); }
      });
      b.tabIndex=i===0?0:-1;
    });
    var h=(location.hash||'').slice(1); var m=btns.filter(function(x){return x.getAttribute('data-t')===h})[0];
    if(m) select(m);
  });

  // people photos: hide a card whose image fails; hide the band if all fail
  $$('img[data-photo]').forEach(function(im){
    function bad(){ var f=im.closest('figure'); if(f) f.remove(); var g=$('#people'); if(g&&!$('#people figure')) g.hidden=true; }
    if(im.complete&&im.naturalWidth===0) bad(); else im.addEventListener('error',bad);
  });

  // lightbox
  var lb=$('#lb'), lbi=$('#lbimg'), last=null;
  if(lb){
    document.addEventListener('click',function(e){
      var z=e.target.closest('.zoom');
      if(z&&z.getAttribute('data-zoom')){ last=z; lbi.src=z.getAttribute('data-zoom'); lbi.alt=z.getAttribute('data-alt')||''; lb.hidden=false; $('#lbx').focus(); return; }
      if(!lb.hidden&&(e.target===lb||e.target.closest('#lbx'))){ lb.hidden=true; lbi.removeAttribute('src'); if(last) last.focus(); }
    });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!lb.hidden){ lb.hidden=true; lbi.removeAttribute('src'); if(last) last.focus(); } });
  }

  // demo request form builds WhatsApp and e-mail links
  var f=$('#dform');
  if(f){
    var wa=$('#send-wa'), ml=$('#send-mail'), WA0=wa.getAttribute('href').split('?')[0], ML0=ml.getAttribute('href').split('?')[0];
    function upd(){
      var n=$('#f-name').value.trim(), s=$('#f-school').value.trim(), p=$('#f-phone').value.trim(), z=$('#f-size').value;
      var t='Hello Vidyora, I would like a demo of your school management system.'+(n?'\nName: '+n:'')+(s?'\nSchool: '+s:'')+(p?'\nPhone: '+p:'')+'\nStudents: '+z;
      wa.href=WA0+'?text='+encodeURIComponent(t);
      ml.href=ML0+'?subject='+encodeURIComponent('Vidyora demo request'+(s?' - '+s:''))+'&body='+encodeURIComponent(t);
    }
    $$('input,select',f).forEach(function(x){ x.addEventListener('input',upd); x.addEventListener('change',upd); });
    f.addEventListener('submit',function(e){ e.preventDefault(); });
    upd();
  }
  var y=$('#yr'); if(y) y.textContent=new Date().getFullYear();
})();
