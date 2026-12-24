/* 全站统一外壳脚本（静态专题页用）：侧栏折叠 + 回顶 + 明暗切换 */
(function(){
'use strict';
var KEY='jml-theme';
var html=document.documentElement;

/* 主题初始化（支持 ?theme= 与系统跟随） */
(function(){
  try{
    var q=(location.search||'').match(/[?&]theme=(dark|light)/);
    var t=q?q[1]:(localStorage.getItem(KEY)||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
    html.dataset.theme=t;
  }catch(e){html.dataset.theme='light';}
})();

var btn=document.querySelector('.jml-theme');
function icon(){
  var d=html.dataset.theme==='dark';
  if(btn){btn.textContent=d?'☀':'☾';btn.title=d?'切换到亮色主题':'切换到暗色主题';}
}
if(btn)btn.addEventListener('click',function(){
  var next=html.dataset.theme==='dark'?'light':'dark';
  html.dataset.theme=next;
  try{localStorage.setItem(KEY,next);}catch(e){}
  icon();retint();
});
icon();

/* SVG 重着色 */
var MAP={
  '#212529':'#e9eef5','#495057':'#b6c0cc','#868e96':'#8f99a8','#adb5bd':'#77828f','#ffffff':'#1c232d'
};
var RMAP={};
Object.keys(MAP).forEach(function(k){RMAP[MAP[k]]=k;});
function retint(){
  var d=html.dataset.theme==='dark';
  var m=d?MAP:RMAP;
  document.querySelectorAll('svg [fill]').forEach(function(e){
    if(e.dataset.defFilled)return;
    var v=e.getAttribute('fill');
    if(v&&m[v]!==undefined)e.setAttribute('fill',m[v]);
  });
  document.querySelectorAll('svg text').forEach(function(e){
    if(d){
      if(!e.dataset.defFilled&&!e.getAttribute('fill')){
        e.dataset.defFilled='1';e.setAttribute('fill','#e9eef5');
      }
    }else if(e.dataset.defFilled){
      e.removeAttribute('fill');delete e.dataset.defFilled;
    }
  });
  document.querySelectorAll('svg [stroke]').forEach(function(e){
    var v=e.getAttribute('stroke');
    if(v&&m[v]!==undefined)e.setAttribute('stroke',m[v]);
  });
}
if(html.dataset.theme==='dark')retint();

/* 侧栏折叠 */
var toggle=document.getElementById('jmlSidebarToggle');
var sidebar=document.getElementById('jmlSidebar');
if(toggle&&sidebar){
  toggle.addEventListener('click',function(){
    sidebar.classList.toggle('collapsed');
    try{localStorage.setItem('jml-sidebar',sidebar.classList.contains('collapsed')?'1':'0');}catch(e){}
  });
  try{if(localStorage.getItem('jml-sidebar')==='1')sidebar.classList.add('collapsed');}catch(e){}
}

/* 回到顶部 */
var top=document.getElementById('jmlTop');
if(top){
  window.addEventListener('scroll',function(){
    top.classList.toggle('show',window.scrollY>400);
  },{passive:true});
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
}

/* 跟随系统主题 */
if(window.matchMedia){
  var stored=null;
  try{stored=localStorage.getItem(KEY);}catch(e){}
  var mq=window.matchMedia('(prefers-color-scheme: dark)');
  if(!stored&&mq.addEventListener){
    mq.addEventListener('change',function(e){
      html.dataset.theme=e.matches?'dark':'light';
      icon();retint();
    });
  }
}
})();