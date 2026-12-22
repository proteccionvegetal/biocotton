(()=>{ 'use strict';
 const root=document.documentElement, key='lemarscience-color-theme', system=matchMedia('(prefers-color-scheme: dark)');
 const read=()=>{try{const v=localStorage.getItem(key);return v==='dark'||v==='light'?v:null;}catch{return null;}};
 let choice=read(), button;
 function apply(){const dark=(choice || (system.matches?'dark':'light'))==='dark';root.dataset.theme=dark?'dark':'light';if(button){button.setAttribute('aria-pressed',String(dark));button.querySelector('span').textContent=dark?'☀':'☾';button.title=dark?'Cambiar a modo claro':'Cambiar a modo oscuro';}}
 apply();
 system.addEventListener?.('change',()=>{if(!choice)apply();});
 addEventListener('storage',e=>{if(e.key===key||e.key===null){choice=read();apply();}});
 document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('body > header, header');if(!header)return;
 const fallback=document.createElement('div');fallback.className='bc-theme-actions';fallback.hidden=true;header.after(fallback);
 button=document.createElement('button');button.type='button';button.className='bc-theme-toggle';button.setAttribute('aria-label','Modo oscuro');const icon=document.createElement('span');icon.setAttribute('aria-hidden','true');button.append(icon);apply();
 // Reuse the existing controls below the header, and keep a compact sibling on other sections.
 const rows=[...document.querySelectorAll('.hero-page-actions,.growth-page-actions')].filter(row=>!row.closest('header'));
 const visible=el=>!el.closest('[hidden]')&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
 function place(){const row=rows.find(visible);const target=row||fallback;if(button.parentElement!==target)target.append(button);fallback.hidden=!!row||!visible(header);}
 place();
 const observer=new MutationObserver(place);
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});
 for(const section of document.querySelectorAll('main > section'))observer.observe(section,{attributes:true,attributeFilter:['hidden','class']});
 addEventListener('resize',place,{passive:true});
 addEventListener('hashchange',()=>requestAnimationFrame(place));
 button.addEventListener('click',()=>{choice=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(key,choice);}catch{}apply();});
 },{once:true});
})();
