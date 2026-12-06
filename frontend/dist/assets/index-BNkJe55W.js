const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AboutPage-zphoP5nS.js","assets/runtime-core.esm-bundler-BlNjOvdp.js","assets/ArticlesPage-BIhCiLyh.js","assets/ArticlePage-RW5GRDPd.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,N as p,O as m,P as h,Q as g,R as _,S as v,T as ee,U as y,V as b,W as x,X as S,Y as te,Z as ne,_ as C,a as w,b as T,c as re,d as ie,et as E,f as D,g as ae,h as oe,i as se,j as O,k as ce,l as k,m as le,n as ue,o as A,p as de,q as fe,r as j,s as M,t as pe,tt as me,u as he,v as ge,w as _e,x as ve,y as ye,z as be}from"./runtime-core.esm-bundler-BlNjOvdp.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var xe=void 0,Se=typeof window<`u`&&window.trustedTypes;if(Se)try{xe=Se.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ce=xe?e=>xe.createHTML(e):e=>e,we=`http://www.w3.org/2000/svg`,Te=`http://www.w3.org/1998/Math/MathML`,N=typeof document<`u`?document:null,Ee=N&&N.createElement(`template`),De={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?N.createElementNS(we,e):t===`mathml`?N.createElementNS(Te,e):n?N.createElement(e,{is:n}):N.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>N.createTextNode(e),createComment:e=>N.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>N.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{Ee.innerHTML=Ce(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Ee.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},P=`transition`,Oe=`animation`,ke=Symbol(`_vtc`),Ae={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},je=b({},ue,Ae),Me=(e=>(e.displayName=`Transition`,e.props=je,e))((e,{slots:t})=>ae(pe,Pe(e),t)),F=(e,t=[])=>{x(e)?e.forEach(e=>e(...t)):e&&e(...t)},Ne=e=>e?x(e)?e.some(e=>e.length>1):e.length>1:!1;function Pe(e){let t={};for(let n in e)n in Ae||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:c=a,appearActiveClass:l=o,appearToClass:u=s,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:f=`${n}-leave-active`,leaveToClass:p=`${n}-leave-to`}=e,m=Fe(i),h=m&&m[0],g=m&&m[1],{onBeforeEnter:_,onEnter:v,onEnterCancelled:ee,onLeave:y,onLeaveCancelled:x,onBeforeAppear:S=_,onAppear:te=v,onAppearCancelled:ne=ee}=t,C=(e,t,n,r)=>{e._enterCancelled=r,L(e,t?u:s),L(e,t?l:o),n&&n()},w=(e,t)=>{e._isLeaving=!1,L(e,d),L(e,p),L(e,f),t&&t()},T=e=>(t,n)=>{let i=e?te:v,o=()=>C(t,e,n);F(i,[t,o]),Le(()=>{L(t,e?c:a),I(t,e?u:s),Ne(i)||ze(t,r,h,o)})};return b(t,{onBeforeEnter(e){F(_,[e]),I(e,a),I(e,o)},onBeforeAppear(e){F(S,[e]),I(e,c),I(e,l)},onEnter:T(!1),onAppear:T(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>w(e,t);I(e,d),e._enterCancelled?(I(e,f),Ue(e)):(Ue(e),I(e,f)),Le(()=>{e._isLeaving&&(L(e,d),I(e,p),Ne(y)||ze(e,r,g,n))}),F(y,[e,n])},onEnterCancelled(e){C(e,!1,void 0,!0),F(ee,[e])},onAppearCancelled(e){C(e,!0,void 0,!0),F(ne,[e])},onLeaveCancelled(e){w(e),F(x,[e])}})}function Fe(e){if(e==null)return null;if(fe(e))return[Ie(e.enter),Ie(e.leave)];{let t=Ie(e);return[t,t]}}function Ie(e){return me(e)}function I(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[ke]||(e[ke]=new Set)).add(t)}function L(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[ke];n&&(n.delete(t),n.size||(e[ke]=void 0))}function Le(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Re=0;function ze(e,t,n,r){let i=e._endId=++Re,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=Be(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function Be(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${P}Delay`),a=r(`${P}Duration`),o=Ve(i,a),s=r(`${Oe}Delay`),c=r(`${Oe}Duration`),l=Ve(s,c),u=null,d=0,f=0;t===P?o>0&&(u=P,d=o,f=a.length):t===Oe?l>0&&(u=Oe,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?P:Oe:null,f=u?u===P?a.length:c.length:0);let p=u===P&&/\b(?:transform|all)(?:,|$)/.test(r(`${P}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function Ve(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>He(t)+He(e[n])))}function He(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function Ue(e){return(e?e.ownerDocument:document).body.offsetHeight}function We(e,t,n){let r=e[ke];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var Ge=Symbol(`_vod`),Ke=Symbol(`_vsh`),qe={name:`show`,beforeMount(e,{value:t},{transition:n}){e[Ge]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):Je(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),Je(e,!0),r.enter(e)):r.leave(e,()=>{Je(e,!1)}):Je(e,t))},beforeUnmount(e,{value:t}){Je(e,t)}};function Je(e,t){e.style.display=t?e[Ge]:`none`,e[Ke]=!t}var Ye=Symbol(``),Xe=/(?:^|;)\s*display\s*:/;function Ze(e,t,n){let r=e.style,i=S(n),a=!1;if(n&&!i){if(t)if(S(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]==null&&$e(r,t,``)}else for(let e in t)n[e]==null&&$e(r,e,``);for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?$e(r,i,``):rt(e,i,!S(t)&&t?t[i]:void 0,o)||$e(r,i,o)}}else if(i){if(t!==n){let e=r[Ye];e&&(n+=`;`+e),r.cssText=n,a=Xe.test(n)}}else t&&e.removeAttribute(`style`);Ge in e&&(e[Ge]=a?r.display:``,e[Ke]&&(r.display=`none`))}var Qe=/\s*!important$/;function $e(e,t,n){if(x(n))n.forEach(n=>$e(e,t,n));else if(n==null&&(n=``),t.startsWith(`--`))e.setProperty(t,n);else{let r=nt(e,t);Qe.test(n)?e.setProperty(c(r),n.replace(Qe,``),`important`):e[r]=n}}var et=[`Webkit`,`Moz`,`ms`],tt={};function nt(e,t){let r=tt[t];if(r)return r;let i=be(t);if(i!==`filter`&&i in e)return tt[t]=i;i=n(i);for(let n=0;n<et.length;n++){let r=et[n]+i;if(r in e)return tt[t]=r}return t}function rt(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&S(r)&&n===r}var it=`http://www.w3.org/1999/xlink`;function at(e,t,n,r,i,a=te(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(it,t.slice(6,t.length)):e.setAttributeNS(it,t,n):n==null||a&&!y(n)?e.removeAttribute(t):e.setAttribute(t,a?``:ne(n)?String(n):n)}function ot(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ce(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=y(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function st(e,t,n,r){e.addEventListener(t,n,r)}function ct(e,t,n,r){e.removeEventListener(t,n,r)}var lt=Symbol(`_vei`);function ut(e,t,n,r,i=null){let a=e[lt]||(e[lt]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=ft(t);r?st(e,n,a[t]=gt(r,i),s):o&&(ct(e,n,o,s),a[t]=void 0)}}var dt=/(?:Once|Passive|Capture)$/;function ft(e){let t;if(dt.test(e)){t={};let n;for(;n=e.match(dt);)e=e.slice(0,e.length-n[0].length),t[n[0].toLowerCase()]=!0}return[e[2]===`:`?e.slice(3):c(e.slice(2)),t]}var pt=0,mt=Promise.resolve(),ht=()=>pt||(mt.then(()=>pt=0),pt=Date.now());function gt(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(x(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&se(e,t,5,a)}}else se(r,t,5,[e])};return n.value=e,n.attached=ht(),n}var _t=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,vt=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?We(e,r,o):t===`style`?Ze(e,n,r):u(t)?d(t)||ut(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):yt(e,t,r,o))?(ot(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&at(e,t,r,o,a,t!==`value`)):e._isVueCE&&(bt(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!S(r)))?ot(e,be(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),at(e,t,r,o))};function yt(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&_t(t)&&s(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return _t(t)&&S(n)?!1:t in e}function bt(e,t){let n=e._def.props;if(!n)return!1;let r=be(t);return Array.isArray(n)?n.some(e=>be(e)===r):Object.keys(n).some(e=>be(e)===r)}var xt=new WeakMap,St=new WeakMap,Ct=Symbol(`_moveCb`),wt=Symbol(`_enterCb`),Tt=(e=>(delete e.props.mode,e))({name:`TransitionGroup`,props:b({},je,{tag:String,moveClass:String}),setup(e,{slots:t}){let n=le(),r=ce(),a,o;return ve(()=>{if(!a.length)return;let t=e.moveClass||`${e.name||`v`}-move`;if(!At(a[0].el,n.vnode.el,t)){a=[];return}a.forEach(Et),a.forEach(Dt);let r=a.filter(Ot);Ue(n.vnode.el),r.forEach(e=>{let n=e.el,r=n.style;I(n,t),r.transform=r.webkitTransform=r.transitionDuration=``;let i=n[Ct]=e=>{e&&e.target!==n||(!e||e.propertyName.endsWith(`transform`))&&(n.removeEventListener(`transitionend`,i),n[Ct]=null,L(n,t))};n.addEventListener(`transitionend`,i)}),a=[]}),()=>{let s=f(e),c=Pe(s),l=s.tag||j;if(a=[],o)for(let e=0;e<o.length;e++){let t=o[e];t.el&&t.el instanceof Element&&!t.el[Ke]&&(a.push(t),m(t,i(t,c,r,n)),xt.set(t,kt(t.el)))}o=t.default?oe(t.default()):[];for(let e=0;e<o.length;e++){let t=o[e];t.key!=null&&m(t,i(t,c,r,n))}return D(l,null,o)}}});function Et(e){let t=e.el;t[Ct]&&t[Ct](),t[wt]&&t[wt]()}function Dt(e){St.set(e,kt(e.el))}function Ot(e){let t=xt.get(e),n=St.get(e),r=t.left-n.left,i=t.top-n.top;if(r||i){let t=e.el,n=t.style,a=t.getBoundingClientRect(),o=1,s=1;return t.offsetWidth&&(o=a.width/t.offsetWidth),t.offsetHeight&&(s=a.height/t.offsetHeight),(!Number.isFinite(o)||o===0)&&(o=1),(!Number.isFinite(s)||s===0)&&(s=1),Math.abs(o-1)<.01&&(o=1),Math.abs(s-1)<.01&&(s=1),n.transform=n.webkitTransform=`translate(${r/o}px,${i/s}px)`,n.transitionDuration=`0s`,e}}function kt(e){let t=e.getBoundingClientRect();return{left:t.left,top:t.top}}function At(e,t,n){let r=e.cloneNode(),i=e[ke];i&&i.forEach(e=>{e.split(/\s+/).forEach(e=>e&&r.classList.remove(e))}),n.split(/\s+/).forEach(e=>e&&r.classList.add(e)),r.style.display=`none`;let a=t.nodeType===1?t:t.parentNode;a.appendChild(r);let{hasTransform:o}=Be(r);return a.removeChild(r),o}var jt=[`ctrl`,`shift`,`alt`,`meta`],Mt={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>jt.some(n=>e[`${n}Key`]&&!t.includes(n))},Nt=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=Mt[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Pt=b({patchProp:vt},De),Ft;function It(){return Ft||(Ft=he(Pt))}var Lt=((...e)=>{let t=It().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=zt(e);if(!r)return;let i=t._component;!s(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,Rt(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function Rt(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function zt(e){return S(e)?document.querySelector(e):e}var R={site:{title:`若谷的个人主页`,icon:`/jianYiBoKe/assets/avatar.jpg`,background:`/jianYiBoKe/assets/site-bg.png`,useSpecialLightPalette:!1,useSpecialDarkPalette:!1},author:{name:`若谷`,avatar:`/jianYiBoKe/assets/avatar.jpg`,intro:`你好，我是若谷，学习java的爱好者 | Trust The Process.`,aiPortrait:`/jianYiBoKe/assets/portrait.png`,mbti:`INTJ`,aboutMeintro:`河南人，阴差阳错来到这个学校，Java ，正在把 所学的知识一点点写进这座博客。喜欢把复杂问题拆开，也喜欢把学到的内容整理成可以复用的笔记。`},navLinks:[{name:`首页`,url:`/`},{name:`社交`,url:`#socials`},{name:`文章`,url:`/articles`},{name:`关于我`,url:`/about`}],blog:{url:`/articles`,rssFeed:``,randomCoverApi:``},socials:[{name:`Bilibili`,label:`Videos`,icon:`/jianYiBoKe/assets/icons/bilibili-line.svg`,url:`https://space.bilibili.com/`},{name:`163Music`,label:`Music`,icon:`/jianYiBoKe/assets/icons/MdiMusicClefTreble.svg`,url:`https://music.163.com/`}],footer:{icp:``,copyright:`© 2026 若谷. All rights reserved.`,email:`hello@example.com`,links:[{name:`Email`,icon:`/jianYiBoKe/assets/icons/mail-line.svg`,url:`mailto:hello@example.com`},{name:`GitHub`,icon:`/jianYiBoKe/assets/icons/github-line.svg`,url:`https://github.com/`}]}},z=typeof document<`u`;function Bt(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Vt(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&Bt(e.default)}var B=Object.assign;function Ht(e,t){let n={};for(let r in t){let i=t[r];n[r]=V(i)?i.map(e):e(i)}return n}var Ut=()=>{},V=Array.isArray;function Wt(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var Gt=/#/g,Kt=/&/g,qt=/\//g,Jt=/=/g,Yt=/\?/g,Xt=/\+/g,Zt=/%5B/g,Qt=/%5D/g,$t=/%5E/g,en=/%60/g,tn=/%7B/g,nn=/%7C/g,rn=/%7D/g,an=/%20/g;function on(e){return e==null?``:encodeURI(``+e).replace(nn,`|`).replace(Zt,`[`).replace(Qt,`]`)}function sn(e){return on(e).replace(tn,`{`).replace(rn,`}`).replace($t,`^`)}function cn(e){return on(e).replace(Xt,`%2B`).replace(an,`+`).replace(Gt,`%23`).replace(Kt,`%26`).replace(en,"`").replace(tn,`{`).replace(rn,`}`).replace($t,`^`)}function ln(e){return cn(e).replace(Jt,`%3D`)}function un(e){return on(e).replace(Gt,`%23`).replace(Yt,`%3F`)}function dn(e){return un(e).replace(qt,`%2F`)}function fn(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var pn=/\/$/,mn=e=>e.replace(pn,``);function hn(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r=r||t.slice(0,s),o=t.slice(s,t.length)),r=Cn(r==null?t:r,n),{fullPath:r+a+o,path:r,query:i,hash:fn(o)}}function gn(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function _n(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function vn(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&yn(t.matched[r],n.matched[i])&&bn(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function yn(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function bn(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!xn(e[n],t[n]))return!1;return!0}function xn(e,t){return V(e)?Sn(e,t):V(t)?Sn(t,e):(e==null?void 0:e.valueOf())===(t==null?void 0:t.valueOf())}function Sn(e,t){return V(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function Cn(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`)if(s===`..`)a>1&&a--;else break;return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var H={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0},wn=function(e){return e.pop=`pop`,e.push=`push`,e}({}),Tn=function(e){return e.back=`back`,e.forward=`forward`,e.unknown=``,e}({});function En(e){if(!e)if(z){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`;return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),mn(e)}var Dn=/^[^#]+#/;function On(e,t){return e.replace(Dn,`#`)+t}function kn(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}var An=()=>({left:window.scrollX,top:window.scrollY});function jn(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=kn(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function Mn(e,t){return(history.state?history.state.position-t:-1)+e}var Nn=new Map;function Pn(e,t){Nn.set(e,t)}function Fn(e){let t=Nn.get(e);return Nn.delete(e),t}function In(e){return typeof e==`string`||e&&typeof e==`object`}function Ln(e){return typeof e==`string`||typeof e==`symbol`}var U=function(e){return e[e.MATCHER_NOT_FOUND=1]=`MATCHER_NOT_FOUND`,e[e.NAVIGATION_GUARD_REDIRECT=2]=`NAVIGATION_GUARD_REDIRECT`,e[e.NAVIGATION_ABORTED=4]=`NAVIGATION_ABORTED`,e[e.NAVIGATION_CANCELLED=8]=`NAVIGATION_CANCELLED`,e[e.NAVIGATION_DUPLICATED=16]=`NAVIGATION_DUPLICATED`,e}({}),Rn=Symbol(``);U.MATCHER_NOT_FOUND,U.NAVIGATION_GUARD_REDIRECT,U.NAVIGATION_ABORTED,U.NAVIGATION_CANCELLED,U.NAVIGATION_DUPLICATED;function zn(e,t){return B(Error(),{type:e,[Rn]:!0},t)}function W(e,t){return e instanceof Error&&Rn in e&&(t==null||!!(e.type&t))}function Bn(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(Xt,` `),i=r.indexOf(`=`),a=fn(i<0?r:r.slice(0,i)),o=i<0?null:fn(r.slice(i+1));if(a in t){let e=t[a];V(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function Vn(e){let t=``;for(let n in e){let r=e[n];if(n=ln(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}(V(r)?r.map(e=>e&&cn(e)):[r&&cn(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function Hn(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=V(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}var Un=Symbol(``),Wn=Symbol(``),Gn=Symbol(``),Kn=Symbol(``),qn=Symbol(``);function Jn(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function G(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(zn(U.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):In(e)?c(zn(U.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function Yn(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(!(t!==`beforeRouteEnter`&&!o.instances[e]))if(Bt(s)){let c=(s.__vccOpts||s)[t];c&&a.push(G(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=Vt(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&G(c,n,r,o,e,i)()}))}}return a}function Xn(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>yn(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>yn(e,s))||i.push(s))}return[n,r,i]}var Zn=()=>location.protocol+`//`+location.host;function Qn(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),_n(n,``)}return _n(n,e)+r+i}function $n(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=Qn(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:wn.pop,direction:u?u>0?Tn.forward:Tn.back:Tn.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){if(document.visibilityState===`hidden`){let{history:e}=window;if(!e.state)return;e.replaceState(B({},e.state,{scroll:An()}),``)}}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u),document.removeEventListener(`visibilitychange`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),document.addEventListener(`visibilitychange`,u),{pauseListeners:c,listen:l,destroy:d}}function er(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?An():null}}function tr(e){let{history:t,location:n}=window,r={value:Qn(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:Zn()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){a(e,B({},t.state,er(i.value.back,e,i.value.forward,!0),n,{position:i.value.position}),!0),r.value=e}function s(e,n){let o=B({},i.value,t.state,{forward:e,scroll:An()});a(o.current,o,!0),a(e,B({},er(r.value,e,null),{position:o.position+1},n),!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function nr(e){e=En(e);let t=tr(e),n=$n(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=B({location:``,base:e,go:r,createHref:On.bind(null,e)},t,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}function rr(e){return e=location.host?e||location.pathname+location.search:``,e.includes(`#`)||(e+=`#`),nr(e)}var K=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.Group=2]=`Group`,e}({}),q=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.ParamRegExp=2]=`ParamRegExp`,e[e.ParamRegExpEnd=3]=`ParamRegExpEnd`,e[e.EscapeNext=4]=`EscapeNext`,e}(q||{}),ir={type:K.Static,value:``},ar=/[a-zA-Z0-9_]/;function or(e){if(!e)return[[]];if(e===`/`)return[[ir]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=q.Static,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&(n===q.Static?a.push({type:K.Static,value:l}):n===q.Param||n===q.ParamRegExp||n===q.ParamRegExpEnd?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:K.Param,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),l=``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==q.ParamRegExp){r=n,n=q.EscapeNext;continue}switch(n){case q.Static:c===`/`?(l&&d(),o()):c===`:`?(d(),n=q.Param):f();break;case q.EscapeNext:f(),n=r;break;case q.Param:c===`(`?n=q.ParamRegExp:ar.test(c)?f():(d(),n=q.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case q.ParamRegExp:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=q.ParamRegExpEnd:u+=c;break;case q.ParamRegExpEnd:d(),n=q.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`);break}}return n===q.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var sr=`[^/]+?`,cr={sensitive:!1,strict:!1,start:!0,end:!0},J=function(e){return e[e._multiplier=10]=`_multiplier`,e[e.Root=90]=`Root`,e[e.Segment=40]=`Segment`,e[e.SubSegment=30]=`SubSegment`,e[e.Static=40]=`Static`,e[e.Dynamic=20]=`Dynamic`,e[e.BonusCustomRegExp=10]=`BonusCustomRegExp`,e[e.BonusWildcard=-50]=`BonusWildcard`,e[e.BonusRepeatable=-20]=`BonusRepeatable`,e[e.BonusOptional=-8]=`BonusOptional`,e[e.BonusStrict=.7000000000000001]=`BonusStrict`,e[e.BonusCaseSensitive=.25]=`BonusCaseSensitive`,e}(J||{}),lr=/[.+*?^${}()[\]/\\]/g;function ur(e,t){let n=B({},cr,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[J.Root];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=J.Segment+(n.sensitive?J.BonusCaseSensitive:0);if(o.type===K.Static)r||(i+=`/`),i+=o.value.replace(lr,`\\$&`),s+=J.Static;else if(o.type===K.Param){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||sr;if(u!==sr){s+=J.BonusCustomRegExp;try{`${u}`}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=J.Dynamic,c&&(s+=J.BonusOptional),n&&(s+=J.BonusRepeatable),u===`.*`&&(s+=J.BonusWildcard)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=J.BonusStrict}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===K.Static)n+=e.value;else if(e.type===K.Param){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(V(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=V(c)?c.join(`/`):c;if(!l)if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`);n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function dr(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===J.Static+J.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===J.Static+J.Segment?1:-1:0}function fr(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=dr(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(pr(r))return 1;if(pr(i))return-1}return i.length-r.length}function pr(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var mr={strict:!1,end:!0,sensitive:!1};function hr(e,t,n){let r=B(ur(or(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function gr(e,t){let n=[],r=new Map;t=Wt(mr,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=vr(e);s.aliasOf=r&&r.record;let l=Wt(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(vr(B({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=hr(t,n,l),r?r.alias.push(d):(f=f||d,f!==d&&f.alias.push(d),i&&e.name&&!br(d)&&o(e.name)),wr(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r=r||d}return f?()=>{o(f)}:Ut}function o(e){if(Ln(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=Sr(e,n);n.splice(t,0,e),e.record.name&&!br(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw zn(U.MATCHER_NOT_FOUND,{location:e});s=i.record.name,a=B(_r(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&_r(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw zn(U.MATCHER_NOT_FOUND,{location:e,currentLocation:t});s=i.record.name,a=B({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:xr(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function _r(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function vr(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:yr(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function yr(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function br(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function xr(e){return e.reduce((e,t)=>B(e,t.meta),{})}function Sr(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;fr(e,t[i])<0?r=i:n=i+1}let i=Cr(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function Cr(e){let t=e;for(;t=t.parent;)if(wr(t)&&fr(e,t)===0)return t}function wr({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Tr(e){let t=C(Gn),n=C(Kn),r=w(()=>{let n=_(e.to);return t.resolve(n)}),i=w(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(yn.bind(null,i));if(o>-1)return o;let s=Ar(e[t-2]);return t>1&&Ar(i)===s&&a[a.length-1].path!==s?a.findIndex(yn.bind(null,e[t-2])):o}),a=w(()=>i.value>-1&&kr(n.params,r.value.params)),o=w(()=>i.value>-1&&i.value===n.matched.length-1&&bn(n.params,r.value.params));function s(n={}){if(Or(n)){let n=t[_(e.replace)?`replace`:`push`](_(e.to)).catch(Ut);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:r,href:w(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function Er(e){return e.length===1?e[0]:e}var Dr=de({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Tr,setup(e,{slots:t}){let n=p(Tr(e)),{options:r}=C(Gn),i=w(()=>({[jr(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[jr(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&Er(t.default(n));return e.custom?r:ae(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}});function Or(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&!(e.button!==void 0&&e.button!==0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function kr(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!V(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}return!0}function Ar(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var jr=(e,t,n)=>e==null?t==null?n:t:e,Mr=de({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:n,slots:i}){let a=C(qn),o=w(()=>e.route||a.value),s=C(Wn,0),c=w(()=>{let e=_(s),{matched:t}=o.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),l=w(()=>o.value.matched[c.value]);r(Wn,w(()=>c.value+1)),r(Un,l),r(qn,o);let u=h();return t(()=>[u.value,l.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!yn(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let t=o.value,r=e.name,a=l.value,s=a&&a.components[r];if(!s)return Nr(i.default,{Component:s,route:t});let c=a.props[r],d=ae(s,B({},c?c===!0?t.params:typeof c==`function`?c(t):c:null,n,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(a.instances[r]=null)},ref:u}));return Nr(i.default,{Component:d,route:t})||d}}});function Nr(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var Pr=Mr;function Fr(e){let t=gr(e.routes,e),n=e.parseQuery||Bn,r=e.stringifyQuery||Vn,i=e.history,a=Jn(),s=Jn(),c=Jn(),u=l(H),d=H;z&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let f=Ht.bind(null,e=>``+e),p=Ht.bind(null,dn),m=Ht.bind(null,fn);function h(e,n){let r,i;return Ln(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function g(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function v(){return t.getRoutes().map(e=>e.record)}function ee(e){return!!t.getRecordMatcher(e)}function y(e,a){if(a=B({},a||u.value),typeof e==`string`){let r=hn(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return B(r,o,{params:m(o.params),hash:fn(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=B({},e,{path:hn(n,e.path,a.path).path});else{let t=B({},e.params);for(let e in t)t[e]==null&&delete t[e];o=B({},e,{params:p(t)}),a.params=p(a.params)}let s=t.resolve(o,a),c=e.hash||``;s.params=f(m(s.params));let l=gn(r,B({},e,{hash:sn(c),path:s.path})),d=i.createHref(l);return B({fullPath:l,hash:c,query:r===Vn?Hn(e.query):e.query||{}},s,{redirectedFrom:void 0,href:d})}function b(e){return typeof e==`string`?hn(n,e,u.value.path):B({},e)}function x(e,t){if(d!==e)return zn(U.NAVIGATION_CANCELLED,{from:t,to:e})}function S(e){return C(e)}function te(e){return S(B(b(e),{replace:!0}))}function ne(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=b(i):{path:i},i.params={}),B({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function C(e,t){let n=d=y(e),i=u.value,a=e.state,o=e.force,s=e.replace===!0,c=ne(n,i);if(c)return C(B(b(c),{state:typeof c==`object`?B({},a,c.state):a,force:o,replace:s}),t||n);let l=n;l.redirectedFrom=t;let f;return!o&&vn(r,i,n)&&(f=zn(U.NAVIGATION_DUPLICATED,{to:l,from:i}),ue(i,i,!0,!1)),(f?Promise.resolve(f):re(l,i)).catch(e=>W(e)?W(e,U.NAVIGATION_GUARD_REDIRECT)?e:le(e):ce(e,l,i)).then(e=>{if(e){if(W(e,U.NAVIGATION_GUARD_REDIRECT))return C(B({replace:s},b(e.to),{state:typeof e.to==`object`?B({},a,e.to.state):a,force:o}),t||l)}else e=E(l,i,!0,s,a);return ie(l,i,e),e})}function w(e,t){let n=x(e,t);return n?Promise.reject(n):Promise.resolve()}function T(e){let t=fe.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function re(e,t){let n,[r,i,o]=Xn(e,t);n=Yn(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(G(r,e,t))});let c=w.bind(null,e,t);return n.push(c),M(n).then(()=>{n=[];for(let r of a.list())n.push(G(r,e,t));return n.push(c),M(n)}).then(()=>{n=Yn(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(G(r,e,t))});return n.push(c),M(n)}).then(()=>{n=[];for(let r of o)if(r.beforeEnter)if(V(r.beforeEnter))for(let i of r.beforeEnter)n.push(G(i,e,t));else n.push(G(r.beforeEnter,e,t));return n.push(c),M(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=Yn(o,`beforeRouteEnter`,e,t,T),n.push(c),M(n))).then(()=>{n=[];for(let r of s.list())n.push(G(r,e,t));return n.push(c),M(n)}).catch(e=>W(e,U.NAVIGATION_CANCELLED)?e:Promise.reject(e))}function ie(e,t,n){c.list().forEach(r=>T(()=>r(e,t,n)))}function E(e,t,n,r,a){let o=x(e,t);if(o)return o;let s=t===H,c=z?history.state:{};n&&(r||s?i.replace(e.fullPath,B({scroll:s&&c&&c.scroll},a)):i.push(e.fullPath,a)),u.value=e,ue(e,t,n,s),le()}let D;function ae(){D||(D=i.listen((e,t,n)=>{if(!j.listening)return;let r=y(e),a=ne(r,j.currentRoute.value);if(a){C(B(a,{replace:!0,force:!0}),r).catch(Ut);return}d=r;let o=u.value;z&&Pn(Mn(o.fullPath,n.delta),An()),re(r,o).catch(e=>W(e,U.NAVIGATION_ABORTED|U.NAVIGATION_CANCELLED)?e:W(e,U.NAVIGATION_GUARD_REDIRECT)?(C(B(b(e.to),{force:!0}),r).then(e=>{W(e,U.NAVIGATION_ABORTED|U.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===wn.pop&&i.go(-1,!1)}).catch(Ut),Promise.reject()):(n.delta&&i.go(-n.delta,!1),ce(e,r,o))).then(e=>{e=e||E(r,o,!1),e&&(n.delta&&!W(e,U.NAVIGATION_CANCELLED)?i.go(-n.delta,!1):n.type===wn.pop&&W(e,U.NAVIGATION_ABORTED|U.NAVIGATION_DUPLICATED)&&i.go(-1,!1)),ie(r,o,e)}).catch(Ut)}))}let oe=Jn(),se=Jn(),O;function ce(e,t,n){le(e);let r=se.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function k(){return O&&u.value!==H?Promise.resolve():new Promise((e,t)=>{oe.add([e,t])})}function le(e){return O||(O=!e,ae(),oe.list().forEach(([t,n])=>e?n(e):t()),oe.reset()),e}function ue(t,n,r,i){let{scrollBehavior:a}=e;if(!z||!a)return Promise.resolve();let o=!r&&Fn(Mn(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return ge().then(()=>a(t,n,o)).then(e=>e&&jn(e)).catch(e=>ce(e,t,n))}let A=e=>i.go(e),de,fe=new Set,j={currentRoute:u,listening:!0,addRoute:h,removeRoute:g,clearRoutes:t.clearRoutes,hasRoute:ee,getRoutes:v,resolve:y,options:e,push:S,replace:te,go:A,back:()=>A(-1),forward:()=>A(1),beforeEach:a.add,beforeResolve:s.add,afterEach:c.add,onError:se.add,isReady:k,install(e){e.component(`RouterLink`,Dr),e.component(`RouterView`,Pr),e.config.globalProperties.$router=j,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>_(u)}),z&&!de&&u.value===H&&(de=!0,S(i.location).catch(e=>{}));let t={};for(let e in H)Object.defineProperty(t,e,{get:()=>u.value[e],enumerable:!0});e.provide(Gn,j),e.provide(Kn,o(t)),e.provide(qn,u);let n=e.unmount;fe.add(e),e.unmount=function(){fe.delete(e),fe.size<1&&(d=H,D&&D(),D=null,u.value=H,de=!1,O=!1),n()}}};function M(e){return e.reduce((e,t)=>e.then(()=>T(t)),Promise.resolve())}return j}function Ir(){return C(Gn)}function Lr(e){return C(Kn)}(()=>{let e=(e,t,n)=>{let r=t=>{let n=e.querySelectorAll(t);return n.length==1?n[0]:n},i=r(`.main-button`),a=r(`.daytime-background`),o=r(`.cloud`),s=r(`.cloud-son`),c=r(`.cloud-light`),l=r(`.components`),u=r(`.moon`),d=r(`.stars`),f=r(`.star`),p=!1,m=!1;window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,()=>{h()});let h=()=>{window.matchMedia(`(prefers-color-scheme: dark)`).matches?p||l.onclick():p&&l.onclick()};l.onclick=()=>{p?(i.style.transform=`translateX(0)`,i.style.backgroundColor=`rgba(255, 195, 35,1)`,i.style.boxShadow=`3em 3em 5em rgba(0, 0, 0, 0.5), inset  -3em -5em 3em -3em rgba(0, 0, 0, 0.5), inset  4em 5em 2em -2em rgba(255, 230, 80,1)`,a[0].style.transform=`translateX(0)`,a[1].style.transform=`translateX(0)`,a[2].style.transform=`translateX(0)`,o.style.transform=`translateY(10em)`,c.style.transform=`translateY(10em)`,l.style.backgroundColor=`rgba(70, 133, 192,1)`,u[0].style.opacity=`0`,u[1].style.opacity=`0`,u[2].style.opacity=`0`,d.style.transform=`translateY(-125em)`,d.style.opacity=`0`,n(`light`)):(i.style.transform=`translateX(110em)`,i.style.backgroundColor=`rgba(195, 200,210,1)`,i.style.boxShadow=`3em 3em 5em rgba(0, 0, 0, 0.5), inset  -3em -5em 3em -3em rgba(0, 0, 0, 0.5), inset  4em 5em 2em -2em rgba(255, 255, 210,1)`,a[0].style.transform=`translateX(110em)`,a[1].style.transform=`translateX(80em)`,a[2].style.transform=`translateX(50em)`,o.style.transform=`translateY(80em)`,c.style.transform=`translateY(80em)`,l.style.backgroundColor=`rgba(25,30,50,1)`,u[0].style.opacity=`1`,u[1].style.opacity=`1`,u[2].style.opacity=`1`,d.style.transform=`translateY(-62.5em)`,d.style.opacity=`1`,n(`dark`)),m=!0,setTimeout(function(){m=!1},500),p=!p},i.addEventListener(`mousemove`,function(){m||(p?(i.style.transform=`translateX(100em)`,a[0].style.transform=`translateX(100em)`,a[1].style.transform=`translateX(73em)`,a[2].style.transform=`translateX(46em)`,f[0].style.top=`10em`,f[0].style.left=`36em`,f[1].style.top=`40em`,f[1].style.left=`87em`,f[2].style.top=`26em`,f[2].style.left=`16em`,f[3].style.top=`38em`,f[3].style.left=`63em`,f[4].style.top=`20.5em`,f[4].style.left=`72em`,f[5].style.top=`51.5em`,f[5].style.left=`35em`):(i.style.transform=`translateX(10em)`,a[0].style.transform=`translateX(10em)`,a[1].style.transform=`translateX(7em)`,a[2].style.transform=`translateX(4em)`,s[0].style.right=`-24em`,s[0].style.bottom=`10em`,s[1].style.right=`-12em`,s[1].style.bottom=`-27em`,s[2].style.right=`17em`,s[2].style.bottom=`-43em`,s[3].style.right=`46em`,s[3].style.bottom=`-39em`,s[4].style.right=`70em`,s[4].style.bottom=`-65em`,s[5].style.right=`109em`,s[5].style.bottom=`-54em`,s[6].style.right=`-23em`,s[6].style.bottom=`10em`,s[7].style.right=`-11em`,s[7].style.bottom=`-26em`,s[8].style.right=`18em`,s[8].style.bottom=`-42em`,s[9].style.right=`47em`,s[9].style.bottom=`-38em`,s[10].style.right=`74em`,s[10].style.bottom=`-64em`,s[11].style.right=`110em`,s[11].style.bottom=`-55em`))}),i.addEventListener(`mouseout`,function(){m||(p?(i.style.transform=`translateX(110em)`,a[0].style.transform=`translateX(110em)`,a[1].style.transform=`translateX(80em)`,a[2].style.transform=`translateX(50em)`,f[0].style.top=`11em`,f[0].style.left=`39em`,f[1].style.top=`39em`,f[1].style.left=`91em`,f[2].style.top=`26em`,f[2].style.left=`19em`,f[3].style.top=`37em`,f[3].style.left=`66em`,f[4].style.top=`21em`,f[4].style.left=`75em`,f[5].style.top=`51em`,f[5].style.left=`38em`):(i.style.transform=`translateX(0em)`,a[0].style.transform=`translateX(0em)`,a[1].style.transform=`translateX(0em)`,a[2].style.transform=`translateX(0em)`,s[0].style.right=`-20em`,s[0].style.bottom=`10em`,s[1].style.right=`-10em`,s[1].style.bottom=`-25em`,s[2].style.right=`20em`,s[2].style.bottom=`-40em`,s[3].style.right=`50em`,s[3].style.bottom=`-35em`,s[4].style.right=`75em`,s[4].style.bottom=`-60em`,s[5].style.right=`110em`,s[5].style.bottom=`-50em`,s[6].style.right=`-20em`,s[6].style.bottom=`10em`,s[7].style.right=`-10em`,s[7].style.bottom=`-25em`,s[8].style.right=`20em`,s[8].style.bottom=`-40em`,s[9].style.right=`50em`,s[9].style.bottom=`-35em`,s[10].style.right=`75em`,s[10].style.bottom=`-60em`,s[11].style.right=`110em`,s[11].style.bottom=`-50em`))});let g=()=>{let e=[`2em`,`-2em`];return e[Math.floor(Math.random()*e.length)]},_=e=>{let t=g(),n=g();e.style.transform=`translate(${t}, ${n})`},v=e.querySelectorAll(`.cloud-son`);setInterval(()=>{v.forEach(_)},1e3),t===`dark`&&l.onclick()};class t extends HTMLElement{constructor(){super()}connectedCallback(){let t=this.getAttribute(`value`)||`light`,n=+this.getAttribute(`size`)||3,r=this.attachShadow({mode:`closed`}),i=document.createElement(`div`);i.setAttribute(`class`,`container`),i.setAttribute(`style`,`font-size: ${(n/3).toFixed(2)}px`),i.innerHTML=`<div class="components"><div class="main-button"><div class="moon"></div><div class="moon"></div><div class="moon"></div></div><div class="daytime-background"></div><div class="daytime-background"></div><div class="daytime-background"></div><div class="cloud"><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div></div><div class="cloud-light"><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div><div class="cloud-son"></div></div><div class="stars"><div class="star big"><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div></div><div class="star big"><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div></div><div class="star medium"><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div></div><div class="star medium"><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div></div><div class="star small"><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div></div><div class="star small"><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div><div class="star-son"></div></div></div></div>`;let a=document.createElement(`style`);a.textContent=`* { margin: 0; padding: 0; transition: 0.7s; -webkit-tap-highlight-color:rgba(0,0,0,0); } .container { position: absolute;top: 50%;left: 50%;margin-top: -35em;margin-left: -90em;width: 180em; height: 70em; display: inline-block; vertical-align: bottom; transform: translate3d(0, 0, 0); } .components{ position:fixed; width: 180em; height: 70em; background-color: rgba(70, 133, 192,1); border-radius: 100em; box-shadow: inset 0 0 5em 3em rgba(0, 0, 0, 0.5); overflow: hidden; transition: 0.7s; transition-timing-function: cubic-bezier( 0,0.5, 1,1); cursor: pointer; } .main-button{ margin: 7.5em 0 0 7.5em; width: 55em; height:55em; background-color: rgba(255, 195, 35,1); border-radius: 50%; box-shadow:3em 3em 5em rgba(0, 0, 0, 0.5), inset -3em -5em 3em -3em rgba(0, 0, 0, 0.5), inset 4em 5em 2em -2em rgba(255, 230, 80,1); transition: 1.0s; transition-timing-function: cubic-bezier(0.56, 1.35, 0.52, 1.00); } .moon{ position: absolute; background-color: rgba(150, 160, 180, 1); box-shadow:inset 0em 0em 1em 1em rgba(0, 0, 0, 0.3) ; border-radius: 50%; transition: 0.5s; opacity: 0; } .moon:nth-child(1){ top: 7.5em; left: 25em; width: 12.5em; height: 12.5em; } .moon:nth-child(2){ top: 20em; left: 7.5em; width: 20em; height: 20em; } .moon:nth-child(3){ top: 32.5em; left: 32.5em; width: 12.5em; height: 12.5em; } .daytime-background { position: absolute; border-radius: 50%; transition: 1.0s; transition-timing-function: cubic-bezier(0.56, 1.35, 0.52, 1.00); } .daytime-background:nth-child(2){ top: -20em; left: -20em; width: 110em; height:110em; background-color: rgba(255, 255, 255,0.2); z-index: -2; } .daytime-background:nth-child(3){ top: -32.5em; left: -17.5em; width: 135em; height:135em; background-color: rgba(255, 255, 255,0.1); z-index: -3; } .daytime-background:nth-child(4){ top: -45em; left: -15em; width: 160em; height:160em; background-color: rgba(255, 255, 255,0.05); z-index: -4; } .cloud,.cloud-light{ transform: translateY(10em); transition: 1.0s; transition-timing-function: cubic-bezier(0.56, 1.35, 0.52, 1.00); } .cloud-son{ position: absolute; background-color: #fff; border-radius: 50%; z-index: -1; transition: transform 6s,right 1s,bottom 1s; } .cloud-son:nth-child(6n+1){ right: -20em; bottom: 10em; width: 50em; height: 50em; } .cloud-son:nth-child(6n+2) { right: -10em; bottom: -25em; width: 60em; height: 60em; } .cloud-son:nth-child(6n+3) { right: 20em; bottom: -40em; width: 60em; height: 60em; } .cloud-son:nth-child(6n+4) { right: 50em; bottom: -35em; width: 60em; height: 60em; } .cloud-son:nth-child(6n+5) { right: 75em; bottom: -60em; width: 75em; height: 75em; } .cloud-son:nth-child(6n+6) { right: 110em; bottom: -50em; width: 60em; height: 60em; } .cloud{ z-index: -2; } .cloud-light{ position: absolute; right: 0em; bottom: 25em; opacity: 0.5; z-index: -3; /*transform: rotate(-5deg);*/ } .stars{ transform: translateY(-125em); z-index: -2; transition: 1.0s; transition-timing-function: cubic-bezier(0.56, 1.35, 0.52, 1.00); } .big { --size: 7.5em; } .medium { --size: 5em; } .small { --size: 3em; } .star { position: absolute; width: calc(2*var(--size)); height: calc(2*var(--size)); } .star:nth-child(1){ top: 11em; left: 39em; animation-name: star; animation-duration: 3.5s; } .star:nth-child(2){ top: 39em; left: 91em; animation-name: star; animation-duration: 4.1s; } .star:nth-child(3){ top: 26em; left: 19em; animation-name: star; animation-duration: 4.9s; } .star:nth-child(4){ top: 37em; left: 66em; animation-name: star; animation-duration: 5.3s; } .star:nth-child(5){ top: 21em; left: 75em; animation-name: star; animation-duration: 3s; } .star:nth-child(6){ top: 51em; left: 38em; animation-name: star; animation-duration: 2.2s; } @keyframes star { 0%,20%{ transform: scale(0); } 20%,100% { transform: scale(1); } } .star-son{ float: left; } .star-son:nth-child(1) { --pos: left 0; } .star-son:nth-child(2) { --pos: right 0; } .star-son:nth-child(3) { --pos: 0 bottom; } .star-son:nth-child(4) { --pos: right bottom; } .star-son { width: var(--size); height: var(--size); background-image: radial-gradient(circle var(--size) at var(--pos), transparent var(--size), #fff); } .star{ transform: scale(1); transition-timing-function: cubic-bezier(0.56, 1.35, 0.52, 1.00); transition: 1s; animation-iteration-count:infinite; animation-direction: alternate; animation-timing-function: linear; } .twinkle { transform: scale(0); }`,e(i,t,e=>{this.dispatchEvent(new CustomEvent(`change`,{detail:e}))}),r.appendChild(a),r.appendChild(i)}}customElements.get(`theme-button`)||customElements.define(`theme-button`,t)})();var Rr=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},zr={class:`theme-toggle`},Br=[`value`],Vr=`preferred-theme`,Hr=Rr({__name:`ThemeToggle`,setup(e){let t=(()=>{if(typeof window>`u`)return`light`;let e=localStorage.getItem(Vr);return e===`light`||e===`dark`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`})(),n=()=>{var e;return(e=R.site)!=null&&e.useSpecialLightPalette?`#D3F2DE`:`aliceblue`},r=()=>{var e;return(e=R.site)!=null&&e.useSpecialDarkPalette?`#28314E`:`#424242`},i=e=>{let t=e===`dark`;document.documentElement.classList.toggle(`dark`,t),document.body.style.backgroundColor=t?r():n()},a=e=>{let t=e.detail===`dark`?`dark`:`light`;i(t),localStorage.setItem(Vr,t)};return ye(()=>{i(t)}),(e,n)=>(v(),k(`div`,zr,[A(`theme-button`,{value:_(t),size:`2`,onChange:a},null,40,Br)]))}},[[`__scopeId`,`data-v-2d9a6943`]]),Ur={class:`relative h-full`},Wr={class:`flex items-center justify-between md:h-full`},Gr=[`src`],Kr={class:`name-chip font-bold text-base md:text-lg dark:text-white`},qr={class:`hidden md:flex gap-2 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`},Jr=[`href`,`onClick`],Yr={class:`z-[60]`},Xr={class:`md:hidden mt-2 overflow-x-auto no-scrollbar`},Zr={class:`flex gap-2 pr-2`},Qr=[`href`,`onClick`],$r={__name:`NavBar`,setup(e){let t=h(null),n=Ir(),r=Lr(),i=()=>{n.push(`/`)},a=e=>!e||!e.startsWith(`/`)?!1:e===`/`?r.path===`/`:r.path===e||r.path.startsWith(e+`/`),o=(e,n=20)=>{var r;let i=document.querySelector(e);if(!i){if(n<=0)return;window.requestAnimationFrame(()=>o(e,n-1));return}let a=((r=t.value)==null?void 0:r.offsetHeight)||0,s=i.getBoundingClientRect().top+window.scrollY-a-8;window.scrollTo({top:s,behavior:`smooth`})},s=e=>{var n;let r=document.querySelector(e);if(!r)return;let i=((n=t.value)==null?void 0:n.offsetHeight)||0,a=r.getBoundingClientRect().top+window.scrollY-i-8;window.scrollTo({top:a,behavior:`smooth`})},c=e=>{if(e){if(e.startsWith(`#`)){if(r.path!==`/`){n.push({path:`/`,hash:e}).then(()=>{o(e)});return}s(e),n.replace({hash:e});return}if(e.startsWith(`/`)){n.push(e);return}window.location.href=e}};return(e,n)=>(v(),k(`nav`,{ref_key:`navRef`,ref:t,class:`fixed top-0 left-0 right-0 z-50 h-[120px] md:h-[76px] px-4 md:px-8 py-3 md:py-4 backdrop-blur-md bg-white/70 dark:bg-[#424242]/80 transition-colors duration-500`},[A(`div`,Ur,[A(`div`,Wr,[A(`button`,{onClick:i,class:`flex items-center gap-2.5 md:gap-3 h-full cursor-pointer`,"aria-label":`Go Home`},[A(`img`,{src:_(R).author.avatar,class:`w-9 h-9 md:w-10 md:h-10 rounded-full shadow-md`,alt:`avatar`},null,8,Gr),A(`span`,Kr,E(_(R).author.name),1)]),A(`div`,qr,[(v(!0),k(j,null,_e(_(R).navLinks,e=>(v(),k(`a`,{key:e.name,href:e.url,onClick:Nt(t=>c(e.url),[`prevent`]),class:g([`px-4 py-2 rounded-xl transition-all duration-300 hover:bg-black/10 dark:hover:bg-white/20 dark:text-gray-200`,a(e.url)?`bg-black/10 dark:bg-white/20 font-semibold`:``])},E(e.name),11,Jr))),128))]),A(`div`,Yr,[D(Hr)])]),A(`div`,Xr,[A(`div`,Zr,[(v(!0),k(j,null,_e(_(R).navLinks,e=>(v(),k(`a`,{key:`mobile-${e.name}`,href:e.url,onClick:Nt(t=>c(e.url),[`prevent`]),class:g([`shrink-0 px-3.5 py-2 text-sm rounded-lg bg-white/60 dark:bg-white/10 dark:text-gray-200`,a(e.url)?`font-semibold ring-1 ring-black/10 dark:ring-white/25`:``])},E(e.name),11,Qr))),128))])])])],512))}},ei={class:`relative z-10 py-6 md:py-8 px-4 md:px-10 mt-14 md:mt-20 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row gap-4 md:gap-0 justify-between md:items-center text-sm text-gray-500 dark:text-gray-400`},ti={class:`flex flex-col gap-1`},ni={key:0,href:`https://beian.miit.gov.cn/`,target:`_blank`,rel:`noopener noreferrer`,class:`hover:text-gray-900 dark:hover:text-white`},ri={class:`flex gap-4 items-center text-xl`},ii=[`href`,`title`],ai=[`src`,`alt`],oi={key:1,class:`text-xs leading-none`},si={__name:`AppFooter`,setup(e){return(e,t)=>(v(),k(`footer`,ei,[A(`div`,ti,[A(`span`,null,E(_(R).footer.copyright),1),_(R).footer.icp?(v(),k(`a`,ni,E(_(R).footer.icp),1)):re(``,!0)]),A(`div`,ri,[(v(!0),k(j,null,_e(_(R).footer.links,e=>(v(),k(`a`,{key:e.url,href:e.url,target:`_blank`,rel:`noopener noreferrer`,class:`hover:text-gray-900 dark:hover:text-white transition-colors inline-flex items-center justify-center w-5 h-5`,title:e.name},[e.icon?(v(),k(`img`,{key:0,src:e.icon,alt:e.name,class:`w-5 h-5`},null,8,ai)):(v(),k(`span`,oi,E(e.name.substring(0,2)),1))],8,ii))),128))])]))}},ci={class:`min-h-screen transition-all duration-700 relative overflow-x-hidden bg-slate-50 dark:bg-[#1a1a1a]`},li={class:`fixed inset-0 z-0 pointer-events-none`},ui=[`src`],di={class:`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-[120px] md:pt-[76px]`},fi={__name:`App`,setup(e){return(e,t)=>(v(),k(`div`,ci,[A(`div`,li,[A(`img`,{src:_(R).site.background,class:`w-full h-full object-cover opacity-20 dark:opacity-10 blur-none sm:blur-sm`},null,8,ui),t[0]||(t[0]=A(`div`,{class:`absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-black/50 dark:to-[#1a1a1a]`},null,-1))]),D($r),A(`main`,di,[D(_(Pr),null,{default:O(({Component:e,route:t})=>[D(Me,{name:`route-fade`,mode:`out-in`},{default:O(()=>[(v(),M(a(e),{key:t.fullPath}))]),_:2},1024)]),_:1})]),D(si)]))}},pi={class:`relative min-h-[calc(100vh-120px)] min-h-[calc(100dvh-120px)] md:min-h-screen flex items-center px-4 md:px-10 pt-8 md:pt-20 overflow-hidden`},mi=[`src`],hi={class:`w-full md:w-2/3 md:pl-16 z-10`},gi={class:`md:hidden flex justify-center mb-6`},_i=[`src`],vi={class:`text-[26px] sm:text-4xl md:text-5xl font-extrabold mb-4 md:mb-6 dark:text-white`},yi={class:`text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-7 md:mb-12 max-w-2xl leading-relaxed`},bi=[`href`],xi={__name:`HeroSection`,setup(t){let n=Ir(),r=h(0),i=()=>{r.value=window.scrollY},a=()=>{let e=R.blog.url.startsWith(`#`)?document.querySelector(R.blog.url):null;if(e){let t=e.getBoundingClientRect().top+window.scrollY-92;window.scrollTo({top:t,behavior:`smooth`});return}if(R.blog.url.startsWith(`/`)){n.push(R.blog.url);return}window.open(R.blog.url,`_blank`,`noopener`)};return ye(()=>window.addEventListener(`scroll`,i)),T(()=>window.removeEventListener(`scroll`,i)),(t,n)=>(v(),k(`section`,pi,[A(`div`,{class:`hidden md:flex w-1/3 h-full justify-end items-end relative`,style:e({transform:`translateY(${r.value*.5}px)`,opacity:1-r.value/600})},[A(`img`,{src:_(R).author.aiPortrait,class:`max-h-[80vh] object-contain drop-shadow-2xl`,style:{"-webkit-mask-image":`linear-gradient(to bottom, black 70%, transparent 100%)`,"mask-image":`linear-gradient(to bottom, black 70%, transparent 100%)`},alt:`AI Portrait`},null,8,mi)],4),A(`div`,hi,[A(`div`,gi,[A(`img`,{src:_(R).author.aiPortrait,class:`w-full max-w-[210px] object-contain drop-shadow-xl`,style:{"-webkit-mask-image":`linear-gradient(to bottom, black 75%, transparent 100%)`,"mask-image":`linear-gradient(to bottom, black 75%, transparent 100%)`},alt:`AI Portrait`},null,8,_i)]),A(`h1`,vi,`Hi, I'm `+E(_(R).author.name),1),A(`p`,yi,E(_(R).author.intro),1),A(`a`,{href:_(R).blog.url,onClick:Nt(a,[`prevent`]),class:`inline-block px-6 md:px-8 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300`},` 浏览知识点 `,8,bi)])]))}},Si={class:`py-14 md:py-20`,id:`socials`},Ci={key:0,class:`space-y-4`},wi=[`href`],Ti={class:`bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl p-5 rounded-2xl border border-white/40 dark:border-gray-700/40 shadow-[0_10px_28px_rgba(0,0,0,0.05)] dark:shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-all duration-300 active:scale-[0.99]`},Ei={class:`text-3xl mb-3 h-9 flex items-center`},Di=[`src`,`alt`],Oi={key:1},ki={class:`font-bold dark:text-white`},Ai={class:`text-sm text-gray-500`},ji={key:0,class:`flex items-center justify-between pt-2`},Mi=[`disabled`],Ni={class:`text-sm text-gray-500 dark:text-gray-400`},Pi=[`disabled`],Fi={key:1,class:`flex flex-wrap gap-6 justify-center`},Ii=[`href`],Li={class:`bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl p-6 rounded-[2rem] border border-white/40 dark:border-gray-700/40 shadow-[0_10px_28px_rgba(0,0,0,0.05)] dark:shadow-[0_14px_30px_rgba(0,0,0,0.45)] transition-all duration-500 group-hover:-translate-y-2 group-hover:bg-white dark:group-hover:bg-gray-700`},Ri={class:`text-4xl mb-4 h-10 flex items-center`},zi=[`src`,`alt`],Bi={key:1},Vi={class:`font-bold dark:text-white`},Hi={class:`text-sm text-gray-500`},Ui=3,Wi={__name:`CardSection`,setup(e){let t=h(!1),n=h(1),r=w(()=>{var e;return Math.max(1,Math.ceil((((e=R.socials)==null?void 0:e.length)||0)/Ui))}),i=w(()=>{let e=(n.value-1)*Ui;return(R.socials||[]).slice(e,e+Ui)}),a=()=>{let e=window.innerWidth<768;e!==t.value&&(t.value=e,n.value=1)},o=()=>{n.value>1&&--n.value},s=()=>{n.value<r.value&&(n.value+=1)},c=e=>typeof e==`string`?/^(https?:)?\/\//.test(e)||e.endsWith(`.svg`):!1;return ye(()=>{a(),window.addEventListener(`resize`,a)}),T(()=>{window.removeEventListener(`resize`,a)}),(e,a)=>(v(),k(`section`,Si,[a[0]||(a[0]=A(`div`,{class:`flex justify-between items-center mb-6 md:mb-10`},[A(`h2`,{class:`text-2xl md:text-3xl font-bold dark:text-white flex items-center gap-2`},[A(`span`,{class:`w-2 h-7 md:h-8 bg-blue-500 rounded-full`}),ie(` 社交与链接 `)])],-1)),t.value?(v(),k(`div`,Ci,[(v(!0),k(j,null,_e(i.value,e=>(v(),k(`a`,{key:e.name,href:e.url,target:`_blank`,rel:`noopener noreferrer`,class:`block`},[A(`div`,Ti,[A(`div`,Ei,[c(e.icon)?(v(),k(`img`,{key:0,src:e.icon,alt:e.name+` icon`,class:`h-9 w-9 object-contain bg-transparent dark:invert`},null,8,Di)):(v(),k(`span`,Oi,E(e.icon),1))]),A(`h3`,ki,E(e.name),1),A(`p`,Ai,E(e.label),1)])],8,wi))),128)),r.value>1?(v(),k(`div`,ji,[A(`button`,{onClick:o,disabled:n.value===1,class:`px-3 py-1.5 rounded-lg text-sm bg-white/70 dark:bg-gray-800/70 disabled:opacity-40`},` 上一页 `,8,Mi),A(`span`,Ni,E(n.value)+` / `+E(r.value),1),A(`button`,{onClick:s,disabled:n.value===r.value,class:`px-3 py-1.5 rounded-lg text-sm bg-white/70 dark:bg-gray-800/70 disabled:opacity-40`},` 下一页 `,8,Pi)])):re(``,!0)])):(v(),k(`div`,Fi,[(v(!0),k(j,null,_e(_(R).socials,e=>(v(),k(`a`,{key:e.name,href:e.url,target:`_blank`,rel:`noopener noreferrer`,class:`w-full sm:w-[280px] group block cursor-pointer`},[A(`div`,Li,[A(`div`,Ri,[c(e.icon)?(v(),k(`img`,{key:0,src:e.icon,alt:e.name+` icon`,class:`h-10 w-10 object-contain bg-transparent dark:invert`},null,8,zi)):(v(),k(`span`,Bi,E(e.icon),1))]),A(`h3`,Vi,E(e.name),1),A(`p`,Hi,E(e.label),1)])],8,Ii))),128))]))]))}},Gi=[[`#38bdf8`,`#a78bfa`],[`#0ea5e9`,`#2563eb`],[`#f43f5e`,`#f59e0b`],[`#8b5cf6`,`#ec4899`],[`#14b8a6`,`#0ea5e9`],[`#fb7185`,`#f59e0b`]],Ki={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&apos;`};function qi(e){return String(e).replace(/[&<>"']/g,e=>Ki[e])}function Ji(e=0,t=``){let n=`${e||``}${t||``}`||`blog`,r=0;for(let e=0;e<n.length;e++)r=r*31+n.charCodeAt(e)|0;return Gi[Math.abs(r)%Gi.length]}function Yi(e,t,n){let r=String(e||`BLOG NOTES`).trim(),i=qi(r.slice(0,14)),a=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${n}"/></linearGradient><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/></pattern></defs><rect width="1200" height="600" fill="url(#g)"/><rect width="1200" height="600" fill="url(#grid)"/><circle cx="980" cy="110" r="220" fill="rgba(255,255,255,0.08)"/><circle cx="190" cy="510" r="260" fill="rgba(255,255,255,0.05)"/><g text-anchor="middle" font-family="sans-serif"><text x="600" y="300" font-size="${Math.max(44,Math.min(72,Math.floor(680/Math.max(r.length,1))))}" font-weight="bold" fill="rgba(255,255,255,0.95)">${i}</text><text x="600" y="360" font-size="24" letter-spacing="6" fill="rgba(255,255,255,0.7)">BLOG · NOTES</text></g></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`}function Y(e={}){let[t,n]=Ji(e.id,e.title);return Yi(e.title||e.label||`BLOG NOTES`,t,n)}function Xi(e){return typeof e!=`string`||!e?!1:/^data:image\//.test(e)||/^https?:\/\//i.test(e)||e.startsWith(`blob:`)}var Zi=[{key:`sb-all`,title:`Spring Boot 核心知识点整理（39 条）`,summary:`由《04-SpringBoot核心.docx》整理的 39 个 Spring Boot 核心知识点，按三层架构、IOC/DI、事务、AOP、自动配置等主题合并成一篇完整笔记。`,tagIds:[4],nums:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39],content:`## 一、三层架构与 IOC/DI：从分层解耦到依赖注入

### 1. Web开发三层架构：Controller/Service/Dao

三层架构（黑马JavaWeb课程）：

controller：控制层，接收前端发送的请求，对请求进行处理，并响应数据。

service：业务逻辑层，处理具体的业务逻辑。

dao：数据访问层（Data Access Object）（持久层），负责数据访问操作，包括数据的增、删、改、查。

请求流程：浏览器 → Controller（接收请求、响应数据）→ Service（逻辑处理）→ Dao（数据访问）。

### 2. 分层解耦：IOC、DI、Bean概念

分层解耦：

控制反转：Inversion Of Control，简称IOC。对象的创建控制权由程序自身转移到外部（容器），这种思想称为控制反转。

依赖注入：Dependency Injection，简称DI。容器为应用程序提供运行时，所依赖的资源，称之为依赖注入。

Bean对象：IOC容器中创建、管理的对象，称之为Bean。

示意图：Controller 中通过 \`private UserService userService\` 依赖注入 UserService，ServiceImpl 中 \`private UserDao userDao\` 依赖注入 UserDao，这些对象由容器（IOC）统一创建管理。

### 3. IOC容器管理与依赖注入注解

如何将一个类交给IOC容器管理？

\`@Component\`（注意：是加在实现类上，而非接口上）

如何从IOC容器中找到该类型的bean，然后完成依赖注入？

\`@Autowired\`

### 4. Spring IOC声明Bean的四个注解

IOC详解：要把某个对象交给 IOC 容器管理，需要在对应的类上加上如下注解之一。

| 注解 | 说明 | 位置 |

|---|---|---|

| \`@Component\` | 声明 bean 的基础注解 | 不属于以下三类时，用此注解 |

| \`@Controller\` | @Component 的衍生注解 | 标注在控制层类上 |

| \`@Service\` | @Component 的衍生注解 | 标注在业务层类上 |

| \`@Repository\` | @Component 的衍生注解 | 标注在数据访问层类上（由于与 mybatis 整合，用的少） |

附图：Controller（接收请求/响应数据）→ Service（逻辑处理）→ Dao（数据访问）三层架构。

### 5. @Autowired 进行依赖注入的三种常见方式

基于 @Autowired 进行依赖注入的常见方式有如下三种：

① 属性注入：

\`\`\`java

@RestController

public class UserController {

@Autowired

private UserService userService;

\`\`\`

// ......

}

② 构造器注入：

\`\`\`java

@RestController

public class UserController {

private final UserService userService;

@Autowired

public UserController(UserService userService) {

\`\`\`

this.userService = userService;

}

}

③ setter 注入：

\`\`\`java

@RestController

public class UserController {

private UserService userService;

@Autowired

public void setUserService(UserService userService) {

\`\`\`

this.userService = userService;

}

}

### 6. @Autowired按类型注入与多同类型Bean的三种解决方案

\`\`\`java

@Autowired 详解

\`\`\`

\`@Autowired\` 注解，默认是按照类型进行注入的。

如果存在多个相同类型的bean，将会报出如下错误：

> Field userService in com.itheima.controller.UserController required a single bean, but 2 were found:

> - userServiceImpl: defined in file [... UserServiceImpl.class]

> - userServiceImpl2: defined in file [... UserServiceImpl2.class]

> Action: Consider marking one of the beans as @Primary, updating the consumer to accept multiple beans, or using @Qualifier to identify the bean that should be consumed

注入示例：

\`\`\`java

@RestController

public class UserController {

@Autowired

private UserService userService;

\`\`\`

}

解决方案：

方案一：\`@Primary\` —— 在被选中的实现类上标注（如 \`@Primary @Service public class UserServiceImpl implements UserService\`），作为默认首选 bean。

方案二：\`@Qualifier\` —— 注入处写 \`@Autowired @Qualifier("userServiceImpl") private UserService userService;\`，指定 bean 名称。

方案三：\`@Resource\` —— 注入处写 \`@Resource(name = "userServiceImpl") private UserService userService;\`，按名称注入。

## 二、Druid 连接池与 yml 配置语法

### 7. SpringBoot切换Druid数据库连接池

切换数据库连接池：

pom.xml 引入依赖：

\`\`\`xml

<dependency>

<groupId>com.alibaba</groupId>

<artifactId>druid-spring-boot-starter</artifactId>

<version>1.2.19</version>

</dependency>

\`\`\`

application.properties 配置：

\`\`\`text

spring.datasource.type=com.alibaba.druid.pool.DruidDataSource

spring.datasource.url=jdbc:mysql://localhost:3306/web

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.datasource.username=root

spring.datasource.password=1234

\`\`\`

### 8. yml配置文件语法格式与集合定义

yml 配置文件（黑马程序员）。

格式：

数值前边必须有空格，作为分隔符。

使用缩进表示层级关系，缩进时不允许使用 Tab 键，只能用空格（idea 中会自动将 Tab 转换为空格）。

缩进的空格数目不重要，只要相同层级的元素左侧对齐即可。

\`#\` 表示注释，从这个字符一直到行尾都会被解析器忽略。

示例（application.yml）：

\`\`\`text

#配置服务器相关信息

server:

\`\`\`

port: 8080

address: 127.0.0.1

定义对象 / Map 集合：

\`\`\`yaml

user:

\`\`\`

name: 张三

age: 18

password: 123456

定义数组 / List / Set 集合：

\`\`\`yaml

hobby:

- java

- game

- sport

\`\`\`

注意：在 yml 格式的配置文件中，如果配置项的值是以 0 开头的，值需要使用 \`''\` 引起来，因为以 0 开头在 yml 中表示 8 进制的数据。

## 三、Controller 参数接收：RequestParam 与批量参数

### 9. Controller通过HttpServletRequest接收参数

接收请求参数：DELETE \`/depts?id=8\`

方式一：通过原始的 HttpServletRequest 对象获取请求参数。

\`\`\`java

@DeleteMapping("/depts")

public Result delete(HttpServletRequest request){

\`\`\`

String idStr = request.getParameter("id");

int id = Integer.parseInt(idStr);

System.out.println("根据ID删除部门：" + id);

return Result.success();

}

### 10. SpringBoot接收请求参数@RequestBody

Controller接收参数

接收请求参数示例：DELETE \`/depts?id=8\`（简单参数）

方式二：通过Spring提供的 \`@RequestParam\` 注解，将请求参数绑定给方法形参。

\`\`\`java

@DeleteMapping("/depts")

public Result delete(@RequestParam("id") Integer deptId){

\`\`\`

System.out.println("根据ID删除部门：" + deptId);

return Result.success();

}

注意：@RequestParam注解required属性默认为true，代表该参数必须传递，如果不传递将报错。如果参数可选，可以将属性设置为false。

### 20. 删除员工：Controller接收批量请求参数

删除员工 - Controller 接收请求参数。接收请求参数：\`DELETE /emps?ids=1,2,3\`

方式一：在 Controller 方法中通过数组来接收

\`\`\`java

@DeleteMapping

public Result delete(Integer[] ids) {

\`\`\`

log.info("根据id批量删除员工:{}", ids);

return Result.success();

}

方式二：在 Controller 方法中通过集合来接收

\`\`\`java

@DeleteMapping

public Result delete(@RequestParam List<Integer> ids) {

\`\`\`

log.info("根据id批量删除员工:{}", ids);

return Result.success();

}

## 四、文件上传与阿里云 OSS 配置

### 11. SpringBoot文件上传前后端实现要点

文件上传（黑马SpringBoot课程）：

前端页面三要素：\`<form action="/upload" method="post" enctype="multipart/form-data">\`；文件项：\`<input type="file" name="file">\`；表单含姓名、年龄文本项与提交按钮。

服务端接收文件：

\`\`\`java

@Slf4j

@RestController

public class UploadController {

@PostMapping("/upload")

public Result handleFileUpload(String name, Integer age, MultipartFile file) {

\`\`\`

log.info("文件上传:{}", file);

return Result.success();

}

}

要点：表单必须 method=post 且 enctype=multipart/form-data；服务端用 MultipartFile 类型参数接收，参数名与表单name一致。

### 16. 文件上传接口：UUID重命名并保存文件

文件上传接口代码（UploadController）：

\`\`\`java

@Slf4j

@RestController

public class UploadController {

@PostMapping("/upload")

public Result upload(String name, Integer age, MultipartFile file) throws IOException {

\`\`\`

log.info("接收参数：{},{},{},", name, age, file);

//获取原始文件名

String originalFilename = file.getOriginalFilename(); //1.jpg 22.2.2.2.png

//新的文件名

String extension = originalFilename.substring(originalFilename.lastIndexOf("."));

String newFileName = UUID.randomUUID().toString() + extension;

//保存文件

file.transferTo(new File("D:/images/" + newFileName));

return Result.success();

}

}

核心思路：截取原文件后缀，用UUID生成新文件名避免重名，transferTo保存到本地磁盘。

### 17. 配置阿里云 OSS AccessKey 环境变量（Windows）

教程《2). 配置 AccessKey》。以管理员身份打开 CMD 命令行，执行如下命令，配置系统的环境变量：

\`\`\`bat

set OSS_ACCESS_KEY_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

set OSS_ACCESS_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

\`\`\`

注意：将上述的 ACCESS_KEY_ID 与 ACCESS_KEY_SECRET 的值一定要替换成自己的。

执行如下命令，让更改生效：

\`\`\`bat

setx OSS_ACCESS_KEY_ID "%OSS_ACCESS_KEY_ID%"

setx OSS_ACCESS_KEY_SECRET "%OSS_ACCESS_KEY_SECRET%"

\`\`\`

执行如下命令，验证环境变量是否生效：

\`\`\`bat

echo %OSS_ACCESS_KEY_ID%

\`\`\`

（阿里云 OSS 通过环境变量读取密钥，避免在代码中硬编码敏感凭证）

### 18. @ConfigurationProperties绑定yml配置到JavaBean

\`\`\`java

@ConfigurationProperties（黑马程序员）配置属性绑定示例。

\`\`\`

yml 配置（前缀 aliyun.oss）：

\`\`\`yaml

aliyun:

oss:

\`\`\`

endpoint: https://oss-cn-beijing.aliyuncs.com

bucketName: java-ai

region: cn-beijing

实体类通过注解绑定前缀：

\`\`\`java

@Data

@Component

@ConfigurationProperties(prefix = "aliyun.oss")

public class AliyunOSSProperties {

private String endpoint;

private String bucketName;

private String region;

\`\`\`

}

使用方注入该属性对象：

\`\`\`java

@Component

public class AliyunOSSOperator {

@Autowired

private AliyunOSSProperties aliyunOSSProperties;

public String upload(byte[] content, String originalFilename) throws Exception {

\`\`\`

String endpoint = aliyunOSSProperties.getEndpoint();

... aliyunOSSProperties.getBucketName();

}

}

通过 \`@ConfigurationProperties(prefix = "aliyun.oss")\` 将 yml 中对应前缀的配置值自动封装到 Java 对象中。

### 19. Spring使用@Value注解注入配置属性（阿里云OSS示例）

//方式一：通过@Value注解一个属性一个属性的注入

\`\`\`java

@Value("\${aliyun.oss.endpoint}")

private String endpoint;

@Value("\${aliyun.oss.bucketName}")

private String bucketName;

@Value("\${aliyun.oss.region}")

private String region;

\`\`\`

知识点：使用 @Value("\${配置项key}") 注解可将配置文件（如 application.yml）中的属性值逐个注入到字段中，常用于阿里云OSS等第三方服务的配置注入。

## 五、Spring 事务管理：@Transactional、rollbackFor 与传播行为

### 12. Spring 事务管理：@Transactional 注解的使用

黑马程序员课件《Spring 事务管理-控制事务》。

注解：\`@Transactional\`

作用：将当前方法交给 Spring 进行事务管理，方法执行前开启事务；成功执行完毕提交事务；出现异常回滚事务

位置：业务（service）层的方法上、类上、接口上

方法上：

\`\`\`java

@Transactional

@Override

public void save(Emp emp) {

\`\`\`

//1.补全基础属性

emp.setCreateTime(LocalDateTime.now());

emp.setUpdateTime(LocalDateTime.now());

//2.保存员工基本信息

empMapper.insert(emp);

int i = 1/0;

//3.保存员工的工作经历信息 - 批量

Integer empId = emp.getId();

List<EmpExpr> exprList = ...

}

类上：

\`\`\`java

@Transactional

@Service

public class EmpServiceImpl implements EmpService { }

\`\`\`

接口上：

\`\`\`java

@Transactional

public interface EmpService { }

\`\`\`

下方 application.yml 配置日志，查看 Spring 事务管理的底层日志：

\`\`\`yaml

logging:

level:

\`\`\`

org.springframework.jdbc.support.JdbcTransactionManager: debug

### 13. @Transactional事务管理注解的作用与位置

Spring事务管理的注解@Transactional的作用是什么，可以加在什么位置？

\`@Transactional\`：会在方法运行之前，开启事务；运行完毕后，根据运行的结果，来提交或回滚事务。

位置：方法上、类上、接口上。

### 14. Spring事务进阶：rollbackFor属性控制回滚

事务进阶—rollbackFor（黑马程序员）。

说明：\`rollbackFor\` 属性用于控制出现何种异常类型时回滚事务。（默认情况下，只有出现 RuntimeException 才会回滚。）

代码示例（EmpServiceImpl）：

\`\`\`java

@Transactional(rollbackFor = {Exception.class})

@Override

public void save(Emp emp) {

\`\`\`

//1.保存员工基本信息

emp.setCreateTime(LocalDateTime.now());

emp.setUpdateTime(LocalDateTime.now());

empMapper.insert(emp);

//2. 保存员工的工作经历信息

//... 省略

}

### 15. Spring事务进阶：事务传播行为propagation

事务进阶-propagation

事务传播行为：指的就是当一个事务方法被另一个事务方法调用时，这个事务方法应该如何进行事务控制。

示例：事务方法 a() 内部调用 userService.b()，则需要在 b() 上通过 propagation 属性配置传播行为。

\`\`\`java

@Transactional

public void a(){

\`\`\`

//.....

userService.b();

//.....

}

\`\`\`java

@Transactional(propagation = Propagation.REQUIRED)

public void b(){

\`\`\`

//.....

}

【传播行为属性值及含义】

REQUIRED：【默认值】需要事务，有则加入，无则创建新事务

REQUIRES_NEW：需要新事务，无论有无，总是创建新事务

SUPPORTS：支持事务，有则加入，无则在无事务状态中运行

NOT_SUPPORTED：不支持事务，在无事务状态下运行，如果当前存在已有事务，则挂起当前事务

MANDATORY：必须有事务，否则抛异常

NEVER：必须没事务，否则抛异常

## 六、接口文档与公共字段自动填充

### 21. knife4j接口文档的三步配置方法

knife4j 使用方式（黑马课程）：

导入 knife4j 的maven坐标

在配置类中加入 knife4j 相关配置

设置静态资源映射，否则接口文档页面无法访问

配置示例（WebMvcConfiguration）：

\`\`\`java

@Bean

public Docket docket(){

\`\`\`

ApiInfo apiInfo = new ApiInfoBuilder()

.title("苍穹外卖项目接口文档")

.version("2.0")

.description("苍穹外卖项目接口文档")

.build();

Docket docket = new Docket(DocumentationType.SWAGGER_2)

.apiInfo(apiInfo)

.select()

//指定生成接口需要扫描的包

.apis(RequestHandlerSelectors.basePackage("com.sky.controller"))

.paths(PathSelectors.any())

.build();

return docket;

}

### 22. Swagger接口文档常用注解说明

常用注解：通过注解可以控制生成的接口文档，使接口文档拥有更好的可读性，常用注解如下：

\`@Api\`：用在类上，例如Controller，表示对类的说明

\`@ApiModel\`：用在类上，例如entity、DTO、VO

\`@ApiModelProperty\`：用在属性上，描述属性信息

\`@ApiOperation\`：用在方法上，例如Controller的方法，说明方法的用途、作用

### 23. 公共字段自动填充实现思路（AutoFill注解+AOP）

实现思路（公共字段自动填充，苍穹外卖类项目）：

公共字段表：

| 序号 | 字段名 | 含义 | 数据类型 | 操作类型 |

|---|---|---|---|---|

| 1 | create_time | 创建时间 | datetime | insert |

| 2 | create_user | 创建人id | bigint | insert |

| 3 | update_time | 修改时间 | datetime | insert、update |

| 4 | update_user | 修改人id | bigint | insert、update |

实现步骤：

自定义注解 AutoFill，用于标识需要进行公共字段自动填充的方法

自定义切面类 AutoFillAspect，统一拦截加入了 AutoFill 注解的方法，通过反射为公共字段赋值

在 Mapper 的方法上加入 AutoFill 注解

技术点：枚举、注解、AOP、反射。

## 七、AOP 全套：核心概念、通知类型与切点表达式

### 24. AOP核心概念：连接点/通知/切点/切面

AOP核心概念（黑马Spring课程）：

连接点：JoinPoint，可以被AOP控制的方法（暗含方法执行时的相关信息）

通知：Advice，指那些重复的逻辑，也就是共性功能（最终体现为一个方法）

切入点：PointCut，匹配连接点的条件，通知仅会在切入点方法执行时被应用

切面：Aspect，描述通知与切入点的对应关系（通知+切入点）

目标对象：Target，通知所应用的对象

示例：@Aspect + @Component 的 RecordTimeAspect，\`@Around("execution(* com.itheima.service.impl.*.*(..))")\` 环绕通知记录DeptServiceImpl各方法（list/delete/save/getById）的执行耗时：\`long begin = System.currentTimeMillis(); Object result = pjp.proceed(); long end = System.currentTimeMillis(); log.info("方法执行耗时: {}ms", end-begin);\`

### 26. SpringAOP五种通知类型及注意点

通知类型：根据通知方法执行时机的不同，将通知类型分为以下常见的五类：

\`@Around\`：环绕通知，此注解标注的通知方法在目标方法前、后都被执行

\`@Before\`：前置通知，此注解标注的通知方法在目标方法前被执行

\`@After\`：后置通知，此注解标注的通知方法在目标方法后被执行，无论是否有异常都会执行

\`@AfterReturning\`：返回后通知，此注解标注的通知方法在目标方法后被执行，有异常不会执行

\`@AfterThrowing\`：异常后通知，此注解标注的通知方法发生异常后执行

注意1：@Around环绕通知需要自己调用 \`ProceedingJoinPoint.proceed()\` 来让原始方法执行，其他通知不需要考虑目标方法执行。

注意2：@Around环绕通知方法的返回值，必须指定为Object，来接收原始方法的返回值。

示例：@Aspect + @Component 定义 RecordTimeAspect，@Around("execution(* com.itheima.service.impl.DeptServiceImpl.*(..))") 中用 System.currentTimeMillis() 统计耗时。

### 27. AOP多切面通知执行顺序

通知顺序（AOP）

当有多个切面的切入点都匹配到了目标方法，目标方法运行时，多个通知方法都会被执行。

执行顺序：

不同切面类中，默认按照切面类的类名字母排序：

目标方法前的通知方法：字母排名靠前的先执行

目标方法后的通知方法：字母排名靠后的后执行

用 \`@Order(数字)\` 加在切面类上来控制顺序：

目标方法前的通知方法：数字小的先执行

目标方法后的通知方法：数字小的后执行

示例：\`@Slf4j @Order(5) @Aspect @Component public class RecordTimeAspect {}\`；MyAspect2/MyAspect3 中分别有 \`@Before("execution(* com.itheima.service.impl.DeptServiceImpl.*(..))")\` 与 \`@After(...)\`。

### 28. AOP切入点表达式execution与@annotation

切入点表达式（黑马课程）：

介绍：描述切入点方法的一种表达式。

作用：用来决定项目中的哪些方法需要加入通知。

常见形式：

\`execution(......)\`：根据方法的签名来匹配

\`@annotation(......)\`：根据注解匹配

示例：

\`\`\`java

@Before("execution(public void com.itheima.service.impl.DeptServiceImpl.delete(java.lang.Integer))")

public void before(JoinPoint joinPoint){

@Before("@annotation(com.itheima.anno.Log)")

public void before(){

\`\`\`

### 29. AOP 切入点表达式 execution 的匹配语法

黑马程序员课件《切入点表达式-execution》。

\`\`\`java

@Before("execution(public void com.itheima.service.impl.DeptServiceImpl.delete(java.lang.Integer))")

public void before(JoinPoint joinPoint){

\`\`\`

}

execution 主要根据方法的返回值、包名、类名、方法名、方法参数等信息来匹配，语法为：

\`execution(访问修饰符? 返回值 包名.类名.?方法名(方法参数) throws 异常?)\`

其中带 ? 的表示可以省略的部分：

访问修饰符：可省略（比如：public、protected）

包名.类名：可省略

throws 异常：可省略（注意是方法上声明抛出的异常，不是实际抛出的异常）

可以使用通配符描述切入点：

\`*\`：单个独立的任意符号，可以通配任意返回值、包名、类名、方法名、任意类型的一个参数，也可以通配包、类、方法名的一部分。例如 \`execution(* com.*.service.*.update*(*))\`

\`..\`：多个连续的任意符号，可以通配任意层级的包，或任意类型、任意个数的参数。例如 \`execution(* com.itheima...\`

核心：基于方法的签名来匹配切入点方法。

### 30. @annotation切点表达式匹配特定注解的方法

切入点表达式-@annotation

\`@annotation\` 切入点表达式，用于匹配标识有特定注解的方法。

通知方法示例：

\`\`\`java

@Around("@annotation(com.itheima.anno.LogOperation)")

public Object logAround(ProceedingJoinPoint joinPoint) throws Throwable {

\`\`\`

long startTime = System.currentTimeMillis();

Object result = joinPoint.proceed();

...

}

目标方法示例（标注 \`@LogOperation\` 后即被匹配到）：

\`\`\`java

@LogOperation

@DeleteMapping

public Result delete(Integer id){

\`\`\`

System.out.println("根据ID删除部门数据：" + id);

deptService.delete(id);

return Result.success();

}

\`\`\`java

@LogOperation

@PostMapping

public Result save(@RequestBody Dept dept){

\`\`\`

System.out.println("新增部门数据：" + dept);

deptService.save(dept);

return Result.success();

}

提示：@annotation 括号里其实就是这个注解的全类名。

### 31. Spring AOP连接点JoinPoint使用与四种通知区别

连接点（Spring AOP，黑马程序员）：

在 Spring 中用 JoinPoint 抽象了连接点，用它可以获得方法执行时的相关信息，如目标类名、方法名、方法参数等。

对于 \`@Around\` 通知，获取连接点信息只能使用 \`ProceedingJoinPoint\`。

对于其它四种通知，获取连接点信息只能使用 \`JoinPoint\`，它是 \`ProceedingJoinPoint\` 的父类型。

环绕通知代码示例：

\`\`\`java

@Around("execution(* com.itheima.service.DeptService.*(..))")

public Object around(ProceedingJoinPoint joinPoint) throws Throwable {

\`\`\`

String className = joinPoint.getTarget().getClass().getName(); //获取目标类名

Signature signature = joinPoint.getSignature(); //获取目标方法签名

String methodName = joinPoint.getSignature().getName(); //获取目标方法名

Object[] args = joinPoint.getArgs(); //获取目标方法运行参数

Object res = joinPoint.proceed(); //调用原始方法

return res;

}

前置通知代码示例：

\`\`\`java

@Before("execution(* com.itheima.service.DeptService.*(..))")

public void before(JoinPoint joinPoint) {

\`\`\`

String className = joinPoint.getTarget().getClass().getName(); //获取目标类名

Signature signature = joinPoint.getSignature(); //获取目标方法签名

String methodName = joinPoint.getSignature().getName(); //获取目标方法名

Object[] args = joinPoint.getArgs(); //获取目标方法运行参数

}

## 八、Bean 作用域、自动配置与自定义 starter

### 25. 面试题：Spring Bean单例与线程安全

Spring Bean面试题（黑马课程）：

面试题1：Spring容器的bean是单例的还是多例的？单例的bean是什么时候实例化的？

默认是单例的

单例的bean，默认是项目启动时实例化的（通过@Lazy可以延迟初始化）

面试题2：Spring容器的bean是线程安全的吗？

bean的线程安全取决于bean的状态及bean的作用域

单例bean：如果是无状态的bean，内部不保存任何状态信息，则是线程安全的。

单例bean：如果是有状态的bean，内部会保存状态信息，多个线程会同时操作该bean时，可能会出现数据不一致的问题，这样的bean则是线程不安全的。

### 32. Spring Bean的五种作用域及其说明

bean作用域

Spring支持五种作用域，后三种在web环境才生效：

\`singleton\`：容器内同名称的 bean 只有一个实例（单例）（默认）

\`prototype\`：每次使用该 bean 时会创建新的实例（非单例/多例）

\`request\`：每个请求范围内会创建新的实例（web环境中，了解）

\`session\`：每个会话范围内会创建新的实例（web环境中，了解）

\`application\`：每个应用范围内会创建新的实例（web环境中，了解）

### 33. Bean作用域：单例bean与多例bean

Bean 作用域：

单例的 bean（singleton）：容器中该 bean 只有一个实例。示例 \`@Scope("singleton")\`，无状态的 bean（如 DeptController 中依赖注入 DeptService）。

多例的 bean（prototype）：每次获取都创建新实例。示例 \`@Scope("prototype")\`，有状态的 bean（如 DataProcessor 中维护 \`private List<EmpModel> dataList = new ArrayList<>();\`、\`private Integer errCount = 0;\` 等成员状态）。

注意：实际开发当中，绝大部分的 Bean 是单例的，也就是说绝大部分 Bean 不需要配置 scope 属性，因为默认就是单例的。

### 34. @Bean注册第三方Bean及配置类

第三方Bean：

如果要管理的bean对象来自于第三方（不是自定义的），是无法用 @Component 及衍生注解声明bean的，就需要用到 @Bean 注解。

若要管理的第三方bean对象，建议对这些bean进行集中分类配置，可以通过 @Configuration 注解声明一个配置类。

启动类中声明 @Bean 方法（不推荐）vs 独立配置类（推荐）：

\`\`\`java

@Configuration

public class OSSConfig {

@Bean

public AliyunOSSOperator aliyunOSSOperator(AliyunOSSProperties ossProperties) {

\`\`\`

return new AliyunOSSOperator(ossProperties);

}

}

注意：如果第三方bean需要依赖其它bean对象，直接在bean定义方法中设置形参即可，容器会根据类型自动装配。

注意：通过@Bean注解的name或value属性可以声明bean的名称，如果不指定，默认bean的名称就是方法名。

### 35. SpringBoot自动配置@Import导入

自动配置实现方案二（第三方工具包 itheima-utils 被 springboot-web-config 项目依赖使用）：

方案：通过 @Import 导入。@Import导入的类会被Spring加载到IOC容器中，导入形式主要有以下几种：

导入 普通类

导入 配置类

导入 ImportSelector 接口实现类

示例：

\`\`\`java

@Import({TokenParser.class, HeaderConfig.class})

@SpringBootApplication

public class SpringbootWebConfig2Application {

\`\`\`

//...

}

HeaderConfig 为 @Configuration 配置类，内含 @Bean 方法注册 HeaderParser、HeaderGenerator；TokenParser 为普通类含 parse() 方法；包内还有 EnableHeaderConfig 注解与 MyImportSelector（ImportSelector实现）。

### 36. SpringBoot自动配置@Conditional条件注解

自动配置-@Conditional（黑马课程）：

作用：按照一定的条件进行判断，在满足给定条件后才会注册对应的 bean 对象到 Spring IOC 容器中。

位置：方法、类

\`@Conditional\` 本身是一个父注解，派生出大量的子注解：

\`@ConditionalOnClass\`：判断环境中是否有对应字节码文件，才注册 bean 到 IOC 容器。

\`@ConditionalOnMissingBean\`：判断环境中没有对应的 bean（类型 或 名称），才注册 bean 到 IOC 容器。

\`@ConditionalOnProperty\`：判断配置文件中有对应属性和值，才注册 bean 到 IOC 容器。

示例：

\`\`\`java

@Bean

@ConditionalOnMissingBean

public Gson gson(GsonBuilder gsonBuilder) {

\`\`\`

return gsonBuilder.create();

}

### 37. Spring Boot @Conditional 与自定义自动配置

面试/复习问答截图（Spring Boot）。

\`\`\`java

@Conditional 及其衍生注解的作用是什么？

\`\`\`

满足给定条件后，注册对应的 bean 对象到 Spring IOC 容器中。

\`\`\`java

@Conditional 及其衍生注解可以作用在什么地方？

\`\`\`

方法上：针对于当前这个方法声明的 bean

类上：针对于这个类中所有的方法声明的 bean

自己定义自动配置类的核心是什么？如何完成自动配置？

定义自动配置类

将自动配置类配置在 \`META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports\` 文件中

### 38. 自定义starter：起步依赖与自动配置的封装

自定义starter

场景：在实际开发中，经常会定义一些公共组件，提供给各个项目团队使用。而在SpringBoot的项目中，一般会将这些公共组件封装为SpringBoot的starter（包含了起步依赖和自动配置的功能）。

SpringBoot官方starter由两部分组成：

\`org.springframework.boot:spring-boot-autoconfigure\` —— 自动配置功能

\`org.springframework.boot:spring-boot-starter\` —— 依赖管理功能

其它技术提供的starter（结构相同）：

\`org.mybatis.spring.boot:mybatis-spring-boot-autoconfigure:3.0.3\` + \`org.mybatis.spring.boot:mybatis-spring-boot-starter:3.0.3\`

\`com.github.pagehelper:pagehelper-spring-boot-autoconfigure:1.4.7\` + \`com.github.pagehelper:pagehelper-spring-boot-starter:1.4.7\`

即：每个 starter 都包含「autoconfigure（自动配置）」与「starter（依赖管理）」两部分。

### 39. 自定义SpringBoot starter的步骤

自定义 starter（黑马程序员）：

需求：自定义 \`aliyun-oss-spring-boot-starter\`，完成阿里云 OSS 操作工具类 \`AliyunOSSOperator\` 的自动配置。

目标：引入起步依赖引入之后，要想使用阿里云 OSS，注入 \`AliyunOSSOperator\` 直接使用即可。

步骤：

创建 \`aliyun-oss-spring-boot-starter\` 模块。

创建 \`aliyun-oss-spring-boot-autoconfigure\` 模块，在 starter 中引入该模块。

在 \`aliyun-oss-spring-boot-autoconfigure\` 模块中定义自动配置功能，并定义自动配置文件 \`META-INF/spring/xxxx.imports\`。

结构说明：\`aliyun-oss-spring-boot-starter\` 负责依赖管理功能；\`aliyun-oss-spring-boot-autoconfigure\` 负责自动配置功能。`}],Qi=[{key:`kb-a`,title:`Java 基础与工具链详解（20 条）`,summary:`JUnit 断言与注解、日志配置、ThreadLocal，以及 Maven 依赖管理与 Git 协作。`,cover:`Java 基础`,tagIds:[8],content:`这一类共 20 个知识点。JUnit 断言与注解、日志配置、ThreadLocal，以及 Maven 依赖管理与 Git 协作。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## Java基础与日志、单元测试（5 个）

### 1. JUnit单元测试常用断言方法一览

断言：JUnit 提供了一些辅助方法，用来帮助我们确定被测试的方法是否按照预期的效果正常工作，这种方式称为断言。

| 断言方法 | 描述 |
|---|---|
| \`Assertions.assertEquals(Object exp, Object act, String msg)\` | 检查两个值是否相等，不相等就报错 |
| \`Assertions.assertNotEquals(Object unexp, Object act, String msg)\` | 检查两个值是否不相等，相等就报错 |
| \`Assertions.assertNull(Object act, String msg)\` | 检查对象是否为 null，不为 null 就报错 |
| \`Assertions.assertNotNull(Object act, String msg)\` | 检查对象是否不为 null，为 null 就报错 |
| \`Assertions.assertTrue(boolean condition, String msg)\` | 检查条件是否为 true，不为 true 就报错 |
| \`Assertions.assertFalse(boolean condition, String msg)\` | 检查条件是否为 false，不为 false 就报错 |
| \`Assertions.assertThrows(Class expType, Executable exec, String msg)\` | 检查程序运行抛出的异常，是否符合预期 |

### 2. JUnit 单元测试常见注解汇总

黑马程序员课件《JUnit 常见注解》。在 JUnit 中还提供了一些注解增强其功能，常见的注解如下：

| 注解 | 说明 | 备注 |
| --- | --- | --- |
| @Test | 测试类中的方法用它修饰才能成为测试方法，才能启动执行 | 单元测试 |
| @ParameterizedTest | 参数化测试的注解（可以让单个测试运行多次，每次运行时仅参数不同） | 用了该注解，就不需要 @Test 注解了 |
| @ValueSource | 参数化测试的参数来源，赋予测试方法参数 | 与参数化测试注解配合使用 |
| @DisplayName | 指定测试类、测试方法显示的名称（默认为类名、方法名） | |
| @BeforeEach | 用来修饰一个实例方法，该方法会在每一个测试方法执行之前执行一次 | 初始化资源（准备工作） |
| @AfterEach | 用来修饰一个实例方法，该方法会在每一个测试方法执行之后执行一次 | 释放资源（清理工作） |
| @BeforeAll | 用来修饰一个静态方法，该方法会在所有测试方法之前只执行一次 | 初始化资源（准备工作） |
| @AfterAll | 用来修饰一个静态方法，该方法会在所有测试方法之后只执行一次 | 释放资源（清理工作） |

### 3. Java单元测试中使用日志log输出替代System.out

在 @Test 单元测试方法中使用日志对象（log）替代 System.out.println 打印信息。

\`\`\`java
@Test
public void testLog(){
    //System.out.println(LocalDateTime.now() + " : 开始计算...");
    log.debug("开始计算...");

    int sum = 0;
    int[] nums = {1, 5, 3, 2, 1, 4, 5, 4, 6, 7, 4, 34, 2, 23};
    for (int num : nums) {
        sum += num;
    }

    log.info("计算结果为： " + sum);
    //System.out.println("计算结果为： "+sum);
    //System.out.println(LocalDateTime.now() + "结束计算...");
    log.debug("结束计算...");
}
\`\`\`

说明：注释掉的 System.out.println 被 log.debug / log.info 取代，体现日志输出分级（debug/info）的使用方式。

### 4. Logback日志XML配置：控制台输出与级别

Logback 日志配置（XML）：

\`\`\`java
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <!-- 控制台输出 -->
  <appender name="STDOUT" class="ch.qos.logback.core.ConsoleAppender">
    <encoder class="ch.qos.logback.classic.encoder.PatternLayoutEncoder">
      <!-- 格式化输出：%d表示日期，%thread表示线程名，%-5level：级别从左显示5个字符宽度 %logger{50}：最长50个字符(超出.切割) -->
      <pattern>%d{yyyy-MM-dd HH:mm:ss.SSS} [%thread] %-5level %logger{50} - %msg%n</pattern>
    </encoder>
  </appender>
  <!-- 日志输出级别 -->
  <root level="debug">
    <appender-ref ref="STDOUT" />
  </root>
</configuration>
\`\`\`

### 5. ThreadLocal线程局部变量与常用方法

ThreadLocal 并不是一个Thread，而是Thread的局部变量。

ThreadLocal为每个线程提供单独一份存储空间，具有线程隔离的效果，只有在线程内才能获取到对应的值，线程外则不能访问。

ThreadLocal常用方法：

\`public void set(T value)\`：设置当前线程的线程局部变量的值

\`public T get()\`：返回当前线程所对应的线程局部变量的值

\`public void remove()\`：移除当前线程的线程局部变量

## Git与Maven（15 个）

### 1. Maven仓库的作用及依赖查找顺序

Maven 仓库相关问答：

Maven 中的仓库用来存储什么的？

Maven 的仓库是用来存储和管理 jar 包的。

Maven 中有哪几类仓库？查找依赖（jar）的顺序是什么样的？

本地仓库（1）

远程仓库（2）

中央仓库（3）

### 2. Maven坐标概念与坐标主要组成

Maven坐标（黑马程序员）

【什么是坐标？】

Maven 中的坐标是资源(jar)的唯一标识，通过该坐标可以唯一定位资源位置。

使用坐标来定义项目或引入项目中需要的依赖。

【Maven 坐标主要组成】

- groupId：定义当前Maven项目隶属组织名称（通常是域名反写，例如：com.itheima）
- artifactId：定义当前Maven项目名称（通常是模块名称，例如 order-service、goods-service）
- version：定义当前项目版本号

【pom.xml 项目坐标示例】

\`\`\`xml
<groupId>com.itheima</groupId>
<artifactId>maven-project01</artifactId>
<version>1.0-SNAPSHOT</version>
\`\`\`

【pom.xml 依赖坐标示例】

\`\`\`xml
<dependency>
  <groupId>cn.hutool</groupId>
  <artifactId>hutool-all</artifactId>
  <version>5.8.27</version>
</dependency>
\`\`\`

### 3. Maven依赖配置与引入坐标

依赖配置：依赖是指当前项目运行所需要的 jar 包，一个项目中可以引入多个依赖。配置步骤：

在 \`pom.xml\` 中编写 \`<dependencies>\` 标签

在 \`<dependencies>\` 标签中使用 \`<dependency>\` 引入坐标

定义坐标的 \`groupId\`、\`artifactId\`、\`version\`

点击刷新按钮，引入最新加入的坐标

示例：\`<dependency><groupId>org.springframework</groupId><artifactId>spring-context</artifactId><version>6.1.4</version></dependency>\`

### 4. Maven依赖范围scope的作用与取值表

依赖范围

依赖的jar包，默认情况下可以在任何地方使用。可以通过 \`<scope>...</scope>\` 设置其作用范围。

作用范围：

主程序范围有效（main文件夹范围内）

测试程序范围有效（test文件夹范围内）

是否参与打包运行（package指令范围内）

依赖配置示例（pom.xml）：

\`\`\`xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.9.3</version>
  <scope>test</scope>
</dependency>
\`\`\`

scope值 —— 主程序 —— 测试程序 —— 打包（运行） —— 范例

- \`compile\`（默认）：Y / Y / Y / log4j
- \`test\`：- / Y / - / junit
- \`provided\`：Y / Y / - / servlet-api
- \`runtime\`：- / Y / Y / jdbc驱动

### 5. Maven三套生命周期：clean/default/site

Maven生命周期（黑马课程）：Maven的生命周期就是为了对所有的maven项目构建过程进行抽象和统一。

Maven中有3套相互独立的生命周期：

- clean：清理工作。
- default：核心工作，如：编译、测试、打包、安装、部署等。
- site：生成报告、发布站点等。

### 6. Maven依赖配置：MySQL驱动、JUnit与Lombok

Maven \`pom.xml\` 依赖配置示例：

### 7. Git工作流程图与clone/add/commit等命令

2.5、Git 工作流程图：远程仓库(Remote) ⇄ 本地仓库(Repository) ⇄ 暂存区(Index) ⇄ 工作区(workspace)。

流程：1 抓取/克隆(fetch/clone) → 2 检出(checkout) → 3 添加(add) → 4 提交(commit) → 5 拉取 pull(fetch+merge) → 6 推送(push)。

命令如下：

- \`clone\`（克隆）：从远程仓库中克隆代码到本地仓库
- \`checkout\`（检出）：从本地仓库中检出一个仓库分支然后进行修订
- \`add\`（添加）：在提交前先将代码提交到暂存区
- \`commit\`（提交）：提交到本地仓库。本地仓库中保存修改的各个历史版本
- \`fetch\`（抓取）：从远程库，抓取到本地仓库，不进行任何的合并动作，一般操作比较少
- \`pull\`（拉取）：从远程库拉到本地库，自动进行合并(merge)，然后放到工作区，相当于 fetch+merge
- \`push\`（推送）：修改完成后，需要和团队成员共享代码时，将代码推送到远程仓库

### 8. Git 分支操作：查看、创建、切换、合并、删除

课件《3.4、分支》。几乎所有的版本控制系统都以某种形式支持分支。使用分支意味着你可以把你的工作从开发主线上分离开来进行重大的 Bug 修改、开发新的功能，以免影响开发主线。

3.4.1 查看本地分支

命令：\`git branch\`

3.4.2 创建本地分支

命令：\`git branch 分支名\`

3.4.4 *切换分支(checkout)

命令：\`git checkout 分支名\`

还可以直接切换到一个不存在的分支（创建并切换）：\`git checkout -b 分支名\`

3.4.6 *合并分支(merge)

一个分支上的提交可以合并到另一个分支

命令：\`git merge 分支名称\`

3.4.7 删除分支

不能删除当前分支，只能删除其他分支

\`git branch -d b1\` 删除分支时，需要做各种检查

\`git branch -D b1\` 不做任何检查，强制删除

3.4.8 解决冲突（截图截断）

### 9. 开发中分支使用原则与流程

3.4.9 开发中分支使用原则与流程

几乎所有版本控制系统都以某种形式支持分支。使用分支意味着你可以把你的工作从开发主线上分离开来进行重大的Bug修改、开发新的功能，以免影响开发主线。

在开发中，一般有如下分支使用原则与流程：

\`master\`（生产）分支：线上分支、主分支，中小规模项目作为线上运行的应用对应的分支。

\`develop\`（开发）分支：从master创建的分支，一般作为开发部门的主要开发分支；如果没有其他并行开发不同期上线要求，都可以在此版本进行开发，阶段开发完成后，需要合并到master分支，准备上线。

\`feature/xxxx\` 分支：从develop创建的分支，一般是同期并行开发、但不同期上线时创建的分支，分支上的研发任务完成后合并到develop分支。

\`hotfix/xxxx\` 分支：从master派生的分支，一般作为线上bug修复使用，修复完成后需要合并到master、test、develop分支。

还有一些其他分支，例如 \`test\` 分支（用于代码测试）、\`pre\` 分支（预上线分支）等等。

### 10. Git从远程仓库抓取与拉取（fetch/pull）

4.5.6、从远程仓库中抓取和拉取：

远程分支和本地的分支一样，我们可以进行 merge 操作，只是需要先把远端仓库里的更新都下载到本地，再进行操作。

抓取 命令：\`git fetch [remote name] [branch name]\`

抓取指令就是将仓库里的更新都抓取到本地，不会进行合并。

如果不指定远端名称和分支名，则抓取所有分支。

拉取 命令：\`git pull [remote name] [branch name]\`

拉取指令就是将远端仓库的修改拉到本地并自动进行合并，等同于 fetch+merge。

如果不指定远端名称和分支名，则抓取所有并更新当前分支。

### 11. Maven私服访问账密在settings.xml配置

Maven私服配置（黑马课程）：设置私服的访问用户名/密码（settings.xml中的servers中配置）：

\`\`\`xml
<server>
    <id>maven-releases</id>
    <username>admin</username>
    <password>admin</password>
</server>
<server>
    <id>maven-snapshots</id>
    <username>admin</username>
    <password>admin</password>
</server>
\`\`\`

分别为 releases 和 snapshots 仓库配置访问凭据，id 需与 pom/ distributionManagement 中仓库 id 对应。

### 12. Maven继承关系实现步骤与parent配置

Maven的继承关系实现步骤？

① 创建父工程，设置打包方式为pom。并继承 spring-boot-starter-parent

② 在子工程中配置继承关系

③ 在父工程中配置各个工程的共有依赖

【① 父工程配置】

\`\`\`xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.1.3</version>
  <relativePath/>
</parent>

<groupId>com.itheima</groupId>
<artifactId>tlias-parent</artifactId>
<version>1.0-SNAPSHOT</version>
<packaging>pom</packaging>
\`\`\`

【② 子工程配置继承】

\`\`\`xml
<parent>
  <groupId>com.itheima</groupId>
  <artifactId>tlias-parent</artifactId>
  <version>1.0-SNAPSHOT</version>
  <relativePath>../tlias-parent/pom.xml</relativePath>
</parent>
<!-- groupId 可省略 -->
<artifactId>tlias-pojo</artifactId>
<version>1.0-SNAPSHOT</version>
\`\`\`

【要点】

在子工程中配置了继承关系之后，坐标中的groupId是可以省略的，因为会自动继承父工程的。

relativePath 指定父工程的pom文件的相对位置（如果不指定，将从本地仓库/远程仓库查找）。

若父子工程都配置了同一个依赖的不同版本，以子工程的为准。

### 13. Maven继承与聚合的联系与区别

Maven 相关问题：

maven 中如何实现聚合关系？使用 \`<modules>...</modules>\`

maven 中继承与聚合的联系与区别？

联系：继承与聚合都属于设计型模块，打包方式都为 pom，常将两种关系制作到同一个 pom 文件中

区别：

继承用于简化依赖配置、统一管理依赖版本，是在子工程中配置继承关系

聚合用于快速构建项目，是在父工程（聚合工程）中配置聚合的模块

### 14. Maven私服pom配置发布仓库地址

IDEA的maven工程的pom文件中配置上传（发布）地址：

\`\`\`xml
<distributionManagement>
    <repository>
        <id>maven-releases</id>
        <url>http://192.168.150.101:8081/repository/maven-releases/</url>
    </repository>
    <snapshotRepository>
        <id>maven-snapshots</id>
        <url>http://192.168.150.101:8081/repository/maven-snapshots/</url>
    </snapshotRepository>
</distributionManagement>
\`\`\`

repository 对应 RELEASE 版本；snapshotRepository 对应 SNAPSHOT 版本。

### 15. Maven私服仓库组配置settings.xml

Maven私服配置：IDEA/本地工程连接Maven本地仓库，再通过url地址连接私服，私服管理 releases 和 snapshot 仓库。

设置私服依赖下载的仓库组地址（settings.xml中）：

\`\`\`java
<mirror>
    <id>maven-public</id>
    <mirrorOf>*</mirrorOf>
    <url>http://192.168.150.101:8081/repository/maven-public/</url>
</mirror>
\`\`\`

profile 中配置仓库（maven-public），并启用 releases 与 snapshots 下载：

\`\`\`java
<repository>
    <id>maven-public</id>
    <url>http://192.168.150.101:8081/repository/maven-public/</url>
    <releases><enabled>true</enabled></releases>
    <snapshots><enabled>true</enabled></snapshots>
</repository>
\`\`\``},{key:`kb-b`,title:`数据库与持久层详解（52 条）`,summary:`MySQL 语法与事务、JDBC、MyBatis / MyBatis-Plus 的映射与动态 SQL，以及 Redis 常用数据结构。`,cover:`数据库`,tagIds:[8],content:`这一类共 52 个知识点。MySQL 语法与事务、JDBC、MyBatis / MyBatis-Plus 的映射与动态 SQL，以及 Redis 常用数据结构。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## MySQL数据库与JDBC（26 个）

### 1. MySQL数值类型大小与取值范围表

MySQL数值类型表：

- tinyint：1字节，有符号(-128,127)，无符号(0,255)，小数数值
- smallint：2字节，(-32768,32767)，(0,65535)，大数值
- mediumint：3字节，(-8388608,8388607)，(0,16777215)，大数值
- int：4字节，(-2147483648,2147483647)，(0,4294967295)，大整数值
- bigint：8字节，(-2^63, 2^63-1)，(0, 2^64-1)，极大数值
- float：4字节，单精度浮点数值；float(5,2)表示5表示整个数字长度，2表示小数位个数
- double：8字节，双精度浮点数值；double(5,2)含义同上
- decimal：小数值（精度更高）；decimal(5,2)含义同上

### 2. SQL定义与四大分类（DDL/DML/DQL/DCL）

SQL（结构化查询语言）知识点：

定义：SQL 是一门操作关系型数据库的编程语言，定义操作所有关系型数据库的统一标准。

分类：

DDL（Data Definition Language，数据定义语言）：用来定义数据库对象（数据库、表、字段）。

DML（Data Manipulation Language，数据操作语言）：用来对数据库表中的数据进行增删改。

DQL（Data Query Language，数据查询语言）：用来查询数据库中表的记录。

DCL（Data Control Language，数据控制语言）：用来创建数据库用户、控制数据库的访问权限。

配图说明：客户端通过 SQL 语句与 DBMS 交互，DDL 用于建库建表，DML 用于操作表 1/表 2 等具体数据。

### 3. DDL数据库操作语法：创建查询切换删除数据库

DDL-数据库（操作语法）

\`\`\`sql
-- 查询所有数据库
show databases;

-- 查询当前数据库
select database();

-- 使用/切换数据库
use 数据库名;

-- 创建数据库
create database [if not exists] 数据库名 [default charset utf8mb4];

-- 删除数据库
drop database [if exists] 数据库名;
\`\`\`

### 4. DDL表结构创建：五种约束类型

DDL - 表结构 - 创建（约束）：

约束：约束是作用于表中字段上的规则，用于限制存储在表中的数据。

目的：保证数据库中数据的正确性、有效性和完整性。

约束类型表：

- 非空约束：限制该字段值不能为 null，关键字 \`not null\`
- 唯一约束：保证字段的所有数据都是唯一、不重复的，关键字 \`unique\`
- 主键约束：主键是一行数据的唯一标识，要求非空且唯一，关键字 \`primary key\`
- 默认约束：保存数据时，如果未指定该字段值，则采用默认值，关键字 \`default\`
- 外键约束：让两张表的数据建立连接，保证数据的一致性和完整性，关键字 \`foreign key\`
- （示例表字段：id 唯一标识、username、name、age、gender，gender 默认男）

### 5. MySQL字符串类型char与varchar

MySQL字符串类型及大小：

\`char\`：0-255 bytes，定长字符串

\`varchar\`：0-65535 bytes，变长字符串

\`tinyblob\`/\`tinytext\`：0-255 bytes，不超过255个字符的二进制数据/短文本字符串

\`blob\`/\`text\`：0-65 535 bytes，二进制形式的长文本数据/长文本数据

\`mediumblob\`/\`mediumtext\`：0-16 777 215 bytes，中等长度文本数据

\`longblob\`/\`longtext\`：0-4 294 967 295 bytes，二进制形式的极大文本数据/极大文本数据

对比示例：char(10)：固定占用10个字符空间，存储ABC占用10个空间，性能略高（浪费空间）；varchar(10)：最多占用10个字符空间，存储ABC只占用3个空间，节约磁盘空间。

常见用法示例：\`username varchar(50)\`、\`idcard char(18)\`、\`phone char(11)\`。

### 6. MySQL日期时间类型对比（date/time/datetime等）

MySQL 日期类型对比表：

| 类型 | 大小(byte) | 范围 | 格式 | 描述 |
|---|---|---|---|---|
| \`date\` | 3 | 1000-01-01 至 9999-12-31 | YYYY-MM-DD | 日期值 |
| \`time\` | 3 | -838:59:59 至 838:59:59 | HH:MM:SS | 时间值或持续时间 |
| \`year\` | 1 | 1901 至 2155 | YYYY | 年份值 |
| \`datetime\` | 8 | 1000-01-01 00:00:00 至 9999-12-31 23:59:59 | YYYY-MM-DD HH:MM:SS | 混合日期和时间值 |
| \`timestamp\` | 4 | 1970-01-01 00:00:01 至 2038-01-19 03:14:07 | YYYY-MM-DD HH:MM:SS | 混合日期和时间值，时间戳 |


示例字段定义：\`birthday date\`、\`operateTime datetime\`。

### 7. DDL 表结构的查询、修改、删除语法

黑马程序员课件《DDL-表结构-查询、修改、删除》。表结构的查询、修改、删除相关语法如下：

\`\`\`sql
show tables;                      -- 查询当前数据库的所有表

desc 表名;                        -- 查询表结构

show create table 表名;           -- 查询建表语句

alter table 表名 add 字段名 类型(长度) [comment 注释] [约束];   -- 添加字段
alter table 表名 modify 字段名 新数据类型(长度);                 -- 修改字段类型
alter table 表名 change 旧字段名 新字段名 类型(长度) [comment 注释] [约束]; -- 修改字段名与字段类型
alter table 表名 drop column 字段名;              -- 删除字段
alter table 表名 rename to 新表名;                -- 修改表名

drop table [if exists] 表名;                     -- 删除表
\`\`\`

注意：在删除表时，表中的全部数据也会被删除。

### 8. DML-insert 四种插入数据语法

DML-insert

\`\`\`sql
-- 指定字段添加数据
insert into 表名(字段名1, 字段名2) values (值1, 值2);

-- 全部字段添加数据
insert into 表名 values (值1, 值2, ...);

-- 批量添加数据（指定字段）
insert into 表名 (字段名1, 字段名2) values (值1, 值2), (值1, 值2);

-- 批量添加数据（全部字段）
insert into 表名 values (值1, 值2, ...), (值1, 值2, ...);
\`\`\`

### 9. DQL基本查询语法（多字段、别名、去重）

DQL—基本查询（SQL 语句）：

\`\`\`sql
-- 查询多个字段
select 字段1,字段2,字段3 from 表名;

-- 查询所有字段(通配符)
select * from 表名;

-- 为查询字段设置别名，as关键字可以省略
select 字段1 [as 别名1], 字段2 [as 别名2] from 表名;

-- 去除重复记录
select distinct 字段列表 from 表名;
\`\`\`

### 10. DQL条件查询where及比较/逻辑运算符

DQL-条件查询

【条件查询语法】

\`\`\`sql
select 字段列表 from 表名 where 条件列表;
\`\`\`

【比较运算符】

- \`>\`：大于
- \`>=\`：大于等于
- \`<\`：小于
- \`<=\`：小于等于
- \`=\`：等于
- \`<>\` 或 \`!=\`：不等于

\`between ... and ...\`：在某个范围之内（含最小、最大值）

- \`in(...)\`：在in之后的列表中的值，多选一
- \`like 占位符\`：模糊匹配（\`_\`匹配单个字符，\`%\`匹配任意个字符）
- \`is null\`：是null

【逻辑运算符】

- \`and\` 或 \`&&\`：并且（多个条件同时成立）
- \`or\` 或 \`||\`：或者（多个条件任意一个成立）
- \`not\` 或 \`!\`：非，不是

### 11. DQL分组查询：常用聚合函数

DQL - 分组查询：

聚合函数：将一列数据作为一个整体，进行纵向计算。

常用聚合函数：

- \`count\`：统计数量
- \`max\`：最大值
- \`min\`：最小值
- \`avg\`：平均值
- \`sum\`：求和
- （示例员工表字段：id、username、name、gender、salary）

### 12. SQL分组查询语法及where与having区别

DQL-分组查询（黑马MySQL课程）：

语法：\`select 字段列表 from 表名 [where 条件列表] group by 分组字段名 [having 分组后过滤条件];\`

where与having的区别：

- 执行时机不同：where是分组之前进行过滤，不满足where条件，不参与分组；而having是分组之后对结果进行过滤。
- 判断条件不同：where不能对聚合函数进行判断，而having可以。
- 注意：1. 分组之后，查询的字段一般为聚合函数和分组字段，查询其他字段无任何意义。2. 执行顺序：where > 聚合函数 > having。

### 13. DQL排序分页limit语法及说明

排序查询：

\`\`\`sql
select 字段 from 表名 [where 条件] [group by 分组字段 having 过滤条件] [order by 排序字段] limit 起始索引,查询记录数;
\`\`\`

说明：

起始索引从0开始。

分页查询是数据库的方言，不同的数据库有不同的实现，MySQL中是 LIMIT。

如果起始索引为0，起始索引可以省略，直接简写为 \`limit 10\`。

（配图：分页组件示例，共63条，每页10条）

### 14. JDBC概念与本质介绍

JDBC介绍

JDBC：(Java DataBase Connectivity)，就是使用Java语言操作关系型数据库的一套API。

架构：Java程序 → JDBC → 各数据库厂商实现（Mysql实现、Oracle实现、SqlServer实现，即驱动 jar 包）。

Maven依赖示例：\`<dependency><groupId>com.mysql</groupId><artifactId>mysql-connector-j</artifactId><version>8.0.33</version></dependency>\`

本质：

sun公司官方定义的一套操作所有关系型数据库的规范，即接口。

各个数据库厂商去实现这套接口，提供数据库驱动jar包。

我们可以使用这套接口（JDBC）编程，真正执行的代码是驱动jar包中的实现类。

### 15. JDBC查询数据与ResultSet结果集解析

JDBC-查询数据

- 需求：基于JDBC执行如下select语句，将查询结果封装到User对象中。
- SQL：\`select * from user where username = 'daqiao' and password = '123456'\`
- ResultSet（结果集对象）：\`ResultSet rs = statement.executeQuery()\`
- \`next()\`：将光标从当前位置向前移动一行，并判断当前行是否为有效行，返回值为boolean。
- true：有效行，当前行有数据
- false：无效行，当前行没有数据
- \`getXxx(...)\`：获取数据，可以根据列的编号获取，也可以根据列名获取（推荐）。

结果解析步骤示例：

\`\`\`
while (resultSet.next()) {
    int id = resultSet.getInt("id");
    //...省略
}
\`\`\`

对应表数据示例（id / username / password / name）：1 daqiao 1234567890 大乔；2 xiaoqiao 123456 小乔；3 diaochan 123456 貂蝉；4 lvbu 123456 吕布；5 zhaoyun 12345678 赵云

### 16. JDBC执行DML/DQL语句与ResultSet解析

JDBC 编程题问答：

JDBC 程序执行 DML 语句？DQL 语句？

DML 语句：\`int rowsAffected = statement.executeUpdate();\`

DQL 语句：\`ResultSet rs = statement.executeQuery();\`

DQL 语句执行完毕结果集 ResultSet 解析？

\`resultSet.next()\`：光标往下移动一行

\`resultSet.getXxx()\`：获取字段数据

### 17. JDBC入门程序：执行update语句的完整步骤

JDBC-入门程序

【需求】基于JDBC程序，执行update语句：\`update user set age = 25 where id = 1\`

【步骤】

准备工作：创建一个maven项目，引入依赖；并准备数据库表user。

代码实现：编写JDBC程序，操作数据库

【pom.xml 依赖】

\`\`\`xml
<dependency>
  <groupId>com.mysql</groupId>
  <artifactId>mysql-connector-j</artifactId>
  <version>8.0.33</version>
</dependency>
\`\`\`

【JDBC程序代码】

\`\`\`sql
//1. 注册驱动
Class.forName("com.mysql.cj.jdbc.Driver");
//2. 获取连接
String url = "jdbc:mysql://localhost:3306/web01";
String username = "root";
String password = "1234";
Connection connection = DriverManager.getConnection(url, username, password);
//3. 获取SQL语句执行对象
Statement statement = connection.createStatement();
//4. 执行SQL
int i = statement.executeUpdate("update user set age = 25 where id = 1");
//5. 释放资源
statement.close();
connection.close();
\`\`\`

### 18. 数据库连接池的作用与三大优势

数据库连接池（黑马JavaWeb课程）：

数据库连接池是个容器，负责分配、管理数据库连接(Connection)。

它允许应用程序重复使用一个现有的数据库连接，而不是再重新建立一个。

释放空闲时间超过最大空闲时间的连接，来避免因为没有释放连接而引起的数据库连接遗漏。

优势：1. 资源重用；2. 提升系统响应速度；3. 避免数据库连接遗漏。

图示：多个用户请求通过连接池复用连接访问数据库，替代每次请求直连数据库。

### 19. MySQL外键约束的两种添加语法

外键约束：可以在创建表时或表结构创建完成后，为字段添加外键约束。

创建表时指定：

\`\`\`sql
create table 表名(
    字段名 数据类型,
    ...
    [constraint] [外键名称] foreign key (外键字段名) references 主表 (字段名)
);
\`\`\`

建完表后添加外键：

\`\`\`
alter table 表名 add constraint 外键名称 foreign key (外键字段名) references 主表(字段名);
\`\`\`

### 20. 建表SQL示例：用户信息表

建表SQL示例（用户信息表）：

\`\`\`sql
create table tb_user_card(
    id int unsigned primary key auto_increment comment 'ID',
    nationality varchar(10) not null comment '民族',
    birthday date not null comment '生日',
    idcard char(18) not null comment '身份证号',
    issued varchar(20) not null comment '签发机关',
    expire_begin date not null comment '有效期-开始',
    expire_end date comment '有效期-结束',
    user_id int unsigned not null unique comment '用户ID',
    constraint fk_user_id foreign key (user_id) references tb_user(id)
) comment '用户信息表';

insert into tb_user_card values (1,'汉','1960-11-06','100000100000100001','朝阳区公安局','2000-06-10',null,1),
(2,'汉','1971-11-06','100000100000100002','静安区公安局','2005-06-10','2025-06-10',2),
(3,'汉','1963-11-06','100000100000100003','昌平区公安局','2006-06-10',null,3),
(4,'回','1980-11-06','100000100000100004','海淀区公安局','2008-06-10','2028-06-10',4);
\`\`\`

要点：外键约束 \`constraint fk_user_id foreign key (user_id) references tb_user(id)\`，user_id 加 not null unique。

### 21. 建表与插入数据示例（用户表/用户卡表）

SQL 建表与插入示例：

\`\`\`sql
create table tb_user(
  id int unsigned primary key auto_increment comment 'ID',
  name varchar(10) not null comment '姓名',
  gender tinyint unsigned not null comment '性别, 1 男 2 女',
  phone char(11) comment '手机号',
  degree varchar(10) comment '学历'
) comment '用户信息表';

insert into tb_user values (1,'白眉鹰王',1,'18812340001','初中'),
                           (2,'青翼蝠王',1,'18812340002','大专'),
                           (3,'金毛狮王',1,'18812340003','初中'),
                           (4,'紫衫龙王',2,'18812340004','硕士');

create table tb_user_card(
  id int unsigned primary key auto_increment comment 'ID',
  nationality varchar(10) not null comment '民族',
  birthday date not null comment '生日',
  ...
\`\`\`

### 22. SQL 内连接查询的两种语法

黑马程序员课件《内连接》。内连接查询的是两张表交集部分的数据（图中以 A ∩ B 文氏图示意）。具体语法为：

\`\`\`sql
-- 1.隐式内连接（常见）
select 字段列表 from 表1 , 表2 where 连接条件 ...;

-- 2.显式内连接
select 字段列表 from 表1 [inner] join 表2 on 连接条件 ...;
\`\`\`

### 23. MySQL外连接语法（左外连接与右外连接）

外连接（SQL 多表查询）：

外连接分为左外连接和右外连接。具体语法为：

\`\`\`sql
-- 1.左外连接（常见）
select 字段列表 from 表1 left [outer] join 表2 on 连接条件 ...;

-- 2.右外连接
select 字段列表 from 表1 right [outer] join 表2 on 连接条件 ...;
\`\`\`

配图为韦恩图，说明 A、B 两表及其交集（A∩B），外连接会保留一侧表的全部数据。

### 24. SQL子查询（嵌套查询）的形式、说明与分类

子查询

- 介绍：SQL语句中嵌套select语句，称为嵌套查询，又称子查询。
- 形式：\`select * from t1 where column1 = (select column1 from t2 ...);\`
- 说明：子查询外部的语句可以是 insert / update / delete / select 的任何一个，最常见的是 select。

【分类】

- 标量子查询：子查询返回的结果为单个值
- 列子查询：子查询返回的结果为一列
- 行子查询：子查询返回的结果为一行
- 表子查询：子查询返回的结果为多行多列

### 25. 事务概念、控制语句与使用场景

什么是事务？

事务是一组操作的集合，是一个不可分割的工作单位。这组操作要么全部成功，要么全部失败。

如何控制事务？

- 开启事务：\`start transaction\`/\`begin;\`
- 提交事务：\`commit;\`（全部成功）
- 回滚事务：\`rollback;\`（只要有一项失败）

场景？

银行转账；

下单扣减库存。

### 26. 事务的四大特性ACID

事务的四大特性（ACID）：

- 原子性 Atomicity：事务是不可分割的最小单元，要么全部成功，要么全部失败
- 一致性 Consistency：事务完成时，必须使所有的数据都保持一致状态
- 隔离性 Isolation：数据库系统提供的隔离机制，保证事务在不受外部并发操作影响的独立环境下运行
- 持久性 Durability：事务一旦提交或回滚，它对数据库中的数据的改变就是永久的

## MyBatis与MyBatis-Plus（24 个）

### 1. 使用MyBatis查询所有用户数据步骤

使用 MyBatis 查询所有用户数据。

准备工作：

创建 SpringBoot 工程、引入 MyBatis 相关依赖（新建模块时勾选 MyBatis Framework 与 MySQL Driver）

准备数据库表 user、实体类 User

配置 MyBatis（在 \`application.properties\` 中配置数据库连接信息）

编写 MyBatis 程序：编写 MyBatis 的持久层接口，定义 SQL（注解/XML）。

配置示例：\`spring.datasource.url=jdbc:mysql://localhost:3306/web\`、\`spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver\`、\`spring.datasource.username=root\`、\`spring.datasource.password=1234\`

Mapper 示例：\`@Mapper public interface UserMapper { @Select("select * from user") public List<User> findAll(); }\`

### 2. MyBatis查询用户与@Param注解

查询用户-select

需求：根据用户名和密码查询用户信息

SQL：\`select * from user where username = 'zhouyu' and password = '666888';\`

Mapper接口写法：

\`\`\`sql
@Select("select * from user where username=#{username} and password=#{password}")
public User findByUsernameAndPassword(@Param("username") String username, @Param("password") String password);
\`\`\`

@Param注解的作用是为接口的方法形参起名字的。

### 3. MyBatis XML 映射配置的默认规则

黑马程序员课件《XML 映射配置》。在 MyBatis 中，既可以通过注解配置 SQL 语句，也可以通过 XML 配置文件配置 SQL 语句。

默认规则：

XML 映射文件的名称与 Mapper 接口名称一致，并且将 XML 映射文件和 Mapper 接口放置在相同包下（同包同名）。

XML 映射文件的 namespace 属性为 Mapper 接口全限定名一致。

XML 映射文件中 sql 语句的 id 与 Mapper 接口中的方法名一致，并保持返回类型一致。

项目结构：mybatis-demo / src/main/java/com/itheima 下有 mapper（UserMapper 接口）与 pojo 包，MybatisDemoApplication 启动类；resources/com.itheima.mapper 下有 UserMapper.xml，另有 application.properties。

Mapper 接口：

\`\`\`java
@Mapper
public interface UserMapper {
    public List<User> findAll();
}
\`\`\`

XML 映射文件：

\`\`\`sql
<mapper namespace="com.itheima.mapper.UserMapper">
    <select id="findAll" resultType="com.itheima.pojo.User">
        select id, username, password, name, age from user
    </select>
</mapper>
\`\`\`

### 4. MyBatis数据封装：结果映射三种方式

数据封装（MyBatis 结果映射）：

手动结果映射：通过 \`@Results\` 及 \`@Result\` 进行手动结果映射。示例：\`@Results({@Result(column = "create_time", property = "createTime"), @Result(column = "update_time", property = "updateTime")})\` 配合 \`@Select("select id, name, create_time, update_time from dept order by update_time desc") public List<Dept> findAll();\`

起别名：在 SQL 语句中，对不一样的列名起别名，别名和实体类属性名一样。示例：\`@Select("select id, name, create_time createTime, update_time updateTime from dept ...")\`

开启驼峰命名：如果字段名与属性名符合驼峰命名规则，mybatis 会自动通过驼峰命名规则映射。配置：\`mybatis: configuration: map-underscore-to-camel-case: true\`

### 5. PageHelper分页查询实现步骤与注意事项

PageHelper分页查询代码（Java）：

方法注释：@param page 页码，@param pageSize 每页记录数；注意事项：1. 定义的SQL语句结尾不能加分号；2. PageHelper仅仅能对紧跟在其后的第一个查询语句进行分页处理。

实现代码：

\`\`\`java
@Override
public PageResult<Emp> page(Integer page, Integer pageSize) {
    //1. 设置分页参数(PageHelper)
    PageHelper.startPage(page, pageSize);
    //2. 执行查询
    List<Emp> empList = empMapper.list();
    //3. 解析查询结果，并封装
    Page<Emp> p = (Page<Emp>) empList;
    return new PageResult<Emp>(p.getTotal(), p.getResult());
}
\`\`\`

### 6. PageHelper分页插件使用步骤

PageHelper 分页插件使用步骤：

引入 PageHelper 的依赖（\`pom.xml\`）：\`<dependency><groupId>com.github.pagehelper</groupId><artifactId>pagehelper-spring-boot-starter</artifactId><version>1.4.7</version></dependency>\`

定义 Mapper 接口的查询方法（无需考虑分页），如 \`@Select("select e.* from emp e ...") public List<Emp> list();\`

在 Service 方法中实现分页查询：

\`\`\`java
public PageResult<Emp> page(Integer page, Integer pageSize) {
    //1. 设置分页参数
    PageHelper.startPage(page, pageSize);
    //2. 调用Mapper接口方法
    List<Emp> empList = empMapper.list();
    //3. 解析并封装结果
    return new PageResult<Emp>(...);
}
\`\`\`

类关系：\`Page<E>\` 继承 \`ArrayList<E>\` 并实现 \`Closeable\`，\`List<E>\` 与 \`ArrayList<E>\`、\`Page<E>\` 为泛型关系。

### 7. MyBatis foreach批量保存员工经历

新增员工-批量保存工作经历（List<EmpExpr>），动态SQL：\`<foreach>\`

\`\`\`sql
insert into emp_expr(...) values (?,?,?,?,?),(?,?,?,?,?),(?,?,?,?,?)
\`\`\`

EmpExprMapper.java：

\`\`\`java
public void insertBatch(List<EmpExpr> exprList);
\`\`\`

EmpExprMapper.xml：

\`\`\`sql
<insert id="insertBatch">
    insert into emp_expr (emp_id, begin, end, company, job) values
    <foreach collection="exprList" item="expr" separator=",">
        (#{expr.empId}, #{expr.begin}, #{expr.end}, #{expr.company}, #{expr.job})
    </foreach>
</insert>
\`\`\`

### 8. 获取主键与foreach动态SQL标签

在插入数据之后，如何获取到主键值？

\`@Options(useGeneratedKeys = true, keyProperty = "id")\`

\`<foreach>\` 动态SQL标签的作用？其中属性的含义？

作用：遍历集合/数组

属性：

- \`collection\`：集合名称
- \`item\`：集合遍历出来的元素/项
- \`separator\`：每一次遍历使用的分隔符（可选）
- \`open\`：遍历开始前拼接的片段（可选）
- \`close\`：遍历结束后拼接的片段（可选）

### 9. MyBatis resultMap查询回显与一对多封装

查询回显（黑马课程，MyBatis resultMap）：

EmpController：\`@GetMapping("/{id}")\` 中 \`Emp emp = empService.getInfo(id); return Result.success(emp);\`

EmpMapper：根据ID查询员工的详细信息，SQL联表查询：

\`select e.*, ee.id ee_id, ee.company ee_company, ee.job ee_job, ee.begin ee_begin, ee.end ee_end, ee.empid ee_empid from emp e left join emp_expr ee on e.id = ee.emp_id where e.id = #{id}\`

自定义结果集ResultMap：\`<resultMap id="empResultMap" type="com.itheima.pojo.Emp">\` 中逐个映射 column→property（id、username、password、name、gender、image、entry_date、dept_id、create_time、update_time），并用 \`<collection property="exprList" ofType="com.itheima.pojo.EmpExpr">\` 封装 exprList（一对多：ee_id、ee_company、ee_job、ee_begin、ee_end、ee_empid）。

### 10. 动态SQL优化修改员工的update语句

修改员工-程序优化（动态SQL）：

原始写法：UPDATE emp SET 全部固定字段 WHERE id=#{id}，缺点：不灵活、扩展性差。

优化写法：用 \`<if>\` 动态判断字段是否为空，只更新非空字段：

\`\`\`sql
<update id="updateById">
    update emp
    <set>
        <if test="username != null and username != ''">username=#{username},</if>
        <if test="password != null and password != ''">password=#{password},</if>
        <if test="name != null and name != ''">name=#{name},</if>
        <if test="gender != null">gender=#{gender},</if>
        <if test="phone != null and phone != ''">phone=#{phone},</if>
        <if test="job != null">job=#{job},</if>
        <if test="salary != null">salary=#{salary},</if>
        <if test="image != null and image != ''">image=#{image},</if>
        <if test="entryDate != null">entry_date=#{entryDate},</if>
        <if test="deptId != null">dept_id=#{deptId},</if>
        <if test="updateTime != null">update_time=#{updateTime}</if>
    </set>
    where id=#{id}
</update>
\`\`\`

### 11. MyBatis-Plus条件构造器Wrapper用法

条件构造器的用法（MyBatis-Plus）：

QueryWrapper和LambdaQueryWrapper通常用来构建select、delete、update的where条件部分

UpdateWrapper和LambdaUpdateWrapper通常只有在set语句比较特殊才使用

尽量使用LambdaQueryWrapper和LambdaUpdateWrapper，避免硬编码

### 12. MyBatis-Plus 常见注解与 IdType 主键策略

课件《常见注解》。MyBatisPlus 中比较常用的几个注解如下：

- \`@TableName\`：用来指定表名
- \`@TableId\`：用来指定表中的主键字段信息
- \`@TableField\`：用来指定表中的普通字段信息

示例：

\`\`\`java
@TableName("tb_user")
public class User {
    @TableId(value="id", type= IdType.AUTO)
    private Long id;
    @TableField("username")
    private String name;
    @TableField("is_married")
    private Boolean isMarried;
    @TableField("\`order\`")
    private Integer order;

    private String address;
}
\`\`\`

IdType 枚举：

AUTO：数据库自增

INPUT：通过 set 方法自行输入

ASSIGN_ID：分配 ID，接口 IdentifierGenerator 的方法 nextId 来生成 id，默认实现类为 DefaultIdentifierGenerator 雪花算法

使用 @TableField 的常见场景：

成员变量名与数据库字段名不一致

成员变量名以 is 开头，且是布尔值

成员变量名与数据库关键字冲突

成员变量不是数据库字段

数据库表 tb_user（注释：用户表）：

| 列 | 类型 | 注释 | 默认 |
| # | 名称 | 数据类型 | 注释 | 默认 |
| 1 | id | BIGINT | 用户id | AUTO_INCREMENT |
| 2 | username | VARCHAR | 用户名 | 无默认值 |
| 3 | is_married | BIT | 密码 | 0 |
| 4 | order | TINYINT | 序号 | NULL |

### 13. MybatisPlus表信息获取方式与常用注解

MybatisPlus是如何获取实现CRUD的数据库表信息的？

默认以类名驼峰转下划线作为表名

默认把名为id的字段作为主键

默认把变量名驼峰转下划线作为表的字段名

MybatisPlus的常用注解有哪些？

- \`@TableName\`：指定表名称及全局配置
- \`@TableId\`：指定id字段及相关配置
- \`@TableField\`：指定普通字段及相关配置

IdType的常见类型有哪些？

AUTO、ASSIGN_ID、INPUT

使用@TableField的常见场景是？

成员变量名与数据库字段名不一致

成员变量名以is开头，且是布尔值

成员变量名与数据库关键字冲突

成员变量不是数据库字段

### 14. MyBatisPlus常见配置项（yml）说明

常见配置（黑马程序员）。

MyBatisPlus 的配置项继承了 MyBatis 原生配置和一些自己特有的配置。例如：

\`\`\`
mybatis-plus:
  type-aliases-package: com.itheima.mp.domain.po # 别名扫描包
  mapper-locations: "classpath*:/mapper/**/*.xml" # Mapper.xml文件地址，默认值
  configuration:
    map-underscore-to-camel-case: true # 是否开启下划线和驼峰的映射
    cache-enabled: false # 是否开启二级缓存
  global-config:
    db-config:
      id-type: assign_id # id为雪花算法生成
      update-strategy: not_null # 更新策略：只更新非空字段
\`\`\`

### 15. 逻辑删除原理及对应SQL语句

逻辑删除（黑马课程）：逻辑删除就是基于代码逻辑模拟删除效果，但并不会真正删除数据。思路如下：

在表中添加一个字段标记数据是否被删除

当删除数据时把标记置为1

查询时只查询标记为0的数据

例如逻辑删除字段为deleted：

删除操作：\`UPDATE user SET deleted = 1 WHERE id = 1 AND deleted = 0\`

查询操作：\`SELECT * FROM user WHERE deleted = 0\`

### 16. MyBatisPlus自定义SQL结合Wrapper

自定义SQL：可以利用MyBatisPlus的Wrapper构建复杂的Where条件，然后自己定义SQL语句中剩下的部分。

① 基于Wrapper构建where条件：

\`\`\`xml
List<Long> ids = List.of(1L, 2L, 4L);
int amount = 200;
// 1.构建条件
LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<User>().in(User::getId, ids);
// 2.自定义SQL方法调用
userMapper.updateBalanceByIds(wrapper, amount);
\`\`\`

② 在mapper方法参数中用@Param注解声明wrapper变量名称，必须是 \`ew\`：

\`\`\`java
void updateBalanceByIds(@Param("ew") LambdaQueryWrapper<User> wrapper, @Param("amount") int amount);
\`\`\`

③ 自定义SQL，并使用Wrapper条件：

\`\`\`sql
<update id="updateBalanceByIds">
    UPDATE tb_user SET balance = balance - #{amount} \${ew.customSqlSegment}
</update>
\`\`\`

### 17. MyBatis-Plus 的 Service 接口使用流程

课件《MP 的 Service 接口使用流程是怎样的？》（MyBatis-Plus）。

自定义 Service 接口继承 IService 接口：

\`\`\`java
public interface IUserService
        extends IService<User> {}
\`\`\`

自定义 Service 实现类，实现自定义接口并继承 ServiceImpl 类：

\`\`\`java
public class UserServiceImpl
        extends ServiceImpl<UserMapper, User>
        implements IUserService {
}
\`\`\`

### 18. MyBatisPlus业务层扣减余额代码实现

UserServiceImpl 业务层代码（基于MyBatisPlus的ServiceImpl）：

\`\`\`sql
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements IUserService {
    @Override
    public void deductBalance(Long id, Integer money) {
        // 1. 查询用户
        User user = getById(id);
        // 2. 校验用户状态
        if (user == null || user.getStatus() == 2) {
            throw new RuntimeException("用户状态异常！");
        }
        // 3. 校验余额是否充足
        if (user.getBalance() < money) {
            throw new RuntimeException("用户余额不足！");
        }
        // 4. 扣减余额 update tb_user set balance = balance - ?
        baseMapper.deductBalance(id, money);
    }
}
\`\`\`

### 19. IService批量新增性能对比与优化方案

IService 批量新增：

需求：批量插入 10 万条用户数据，并作出对比：

普通 for 循环插入

IService 的批量插入

开启 \`rewriteBatchedStatements=true\` 参数

黑板总结—批处理方案：

普通 for 循环逐条插入速度极差，不推荐。

MP（MyBatisPlus）的批量新增，基于预编译的批处理，性能不错。

配置 jdbc 参数，开 \`rewriteBatchedStatements\`，性能最好。

### 20. MyBatis-Plus标签新增：校验标签名称是否已存在

Java 后端代码片段（MyBatis-Plus），方法 createTag(Tag tag) 用于新增标签，先校验标签名称是否已存在。

\`\`\`java
@Override
public Result createTag(Tag tag) {
    LambdaQueryWrapper<Tag> wrapper = new LambdaQueryWrapper<>();
    wrapper.eq(Tag::getName, tag.getName());
    if (count(wrapper) > 0) {
        return Result.error("标签名称已存在");
    }
    Tag existTag = lambdaQuery()
            .eq(Tag::getName, tag.getName())
            .one();
    if (existTag != null) {
        return Result.error("标签名称已存在");
    }
    save(tag);
    return Result.success("创建成功", tag);
}
\`\`\`

要点：使用 LambdaQueryWrapper 与 lambdaQuery() 根据名称查询，若已存在则返回错误提示；否则调用 save(tag) 保存并返回成功。

### 21. MyBatis-Plus静态工具Db常用方法

MyBatis-Plus 静态工具 Db（用于处理多表关联等场景），主要静态方法：

保存：\`save(T)\`、\`saveBatch(Collection<T>)\`、\`saveBatch(Collection<T>, int)\`、\`saveOrUpdate(T)\`、\`saveOrUpdate(T, AbstractWrapper<T,?,?>)\`、\`saveOrUpdateBatch(Collection<T>)\`、\`saveOrUpdateBatch(Collection<T>, int)\`

删除：\`removeById(Serializable)\`、\`removeById(T)\`、\`remove(AbstractWrapper<T,?,?>)\`、\`removeByIds(Collection<? extends Serializable>)\`、\`removeByIds(Collection<? extends Serializable>, Class<T>)\`

修改：\`updateById(T)\`、\`update(T, AbstractWrapper<T,?,?>)\`、\`updateBatchById(Collection<T>)\`、\`updateBatchById(Collection<T>, int)\`

查询：\`getById(Serializable)\`、\`getOne(AbstractWrapper<T,?,?>)\`、\`getOne(AbstractWrapper<T,?,?>, boolean)\`、\`list()\`、\`listByMap(Map<String,Object>)\`、\`listByIds(Collection<? extends Serializable>)\`、\`list(AbstractWrapper<T,?,?>)\`、\`list(Class<T>)\`

统计：\`count()\`、\`count(Class<T>)\`、\`count(AbstractWrapper<T,?,?>)\`

分页：\`pageMaps(E, Class<T>)\`、\`pageMaps(E, AbstractWrapper<T,?,?>)\`、\`page(IPage<T>, Class<T>)\`、\`page(IPage<T>, AbstractWrapper<T,?,?>)\`

链式：\`lambdaQuery(Class<T>)\` 返回 \`LambdaQueryChainWrapper<T>\`、\`lambdaUpdate(Class<T>)\` 返回 \`LambdaUpdateChainWrapper<T>\`

### 22. MyBatisPlus逻辑删除配置与缺点

逻辑删除：MybatisPlus提供了逻辑删除功能，无需改变方法调用的方式，而是在底层帮我们自动修改CRUD的语句。要在application.yml文件中配置逻辑删除的字段名称和值：

\`\`\`
mybatis-plus:
  global-config:
    db-config:
      logic-delete-field: flag # 全局逻辑删除的实体字段名，字段类型可以是boolean、integer
      logic-delete-value: 1 # 逻辑已删除值(默认为 1)
      logic-not-delete-value: 0 # 逻辑未删除值(默认为 0)
\`\`\`

注意：逻辑删除本身也有自己的问题，比如：

会导致数据库表垃圾数据越来越多，影响查询效率

SQL中全部需要对逻辑删除字段做判断，影响查询效率

因此，不太推荐采用逻辑删除功能，如果数据不能删除，可以采用把数据迁移到其它表的办法。

### 23. MP枚举类型与数据库字段转换

总结：如何实现PO类中的枚举类型变量与数据库字段的转换？

① 给枚举中的与数据库对应value值添加 \`@EnumValue\` 注解；序列化展示用 \`@JsonValue\` 注解：

\`\`\`java
@EnumValue
private final int value;

@JsonValue
private final String desc;
\`\`\`

② 在配置文件中配置统一的枚举处理器，实现类型转换：

\`\`\`
mybatis-plus:
  configuration:
    default-enum-type-handler: com.baomidou.mybatisplus.core.handlers.MybatisEnumTypeHandler
\`\`\`

### 24. MyBatis-Plus JSON字段映射TypeHandler配置

JSON处理器（MyBatis-Plus 处理数据库 json 类型字段）：

数据库 user 表中有一个 json 类型的字段 \`info\`（详细信息），例如存储：

\`\`\`
{
  "age": 20,
  "intro": "佛系青年",
  "gender": "male"
}
\`\`\`

实体类写法：

\`\`\`java
@Data
@TableName(value="user", autoResultMap = true)
public class User {
    private Long id;
    private String username;
    @TableField(typeHandler = JacksonTypeHandler.class)
    private UserInfo info;
}
@Data
public class UserInfo {
    private Integer age;
    private String intro;
    private String gender;
}
\`\`\`

要点：\`@TableName\` 需设置 \`autoResultMap = true\`，json 字段用 \`@TableField(typeHandler = JacksonTypeHandler.class)\` 映射为实体对象。

## Docker与Redis（2 个）

### 1. Redis 各种数据类型的特点及与 Java 类比

课件《各种数据类型的特点》。Redis 中以 key 映射到 value，value 支持多种数据类型：

- 字符串(string)：普通字符串，Redis 中最简单的数据类型
- 哈希(hash)：也叫散列，类似于 Java 中的 HashMap 结构（由 field/value 键值对组成）
- 列表(list)：按照插入顺序排序，可以有重复元素，类似于 Java 中的 LinkedList
- 集合(set)：无序集合，没有重复元素，类似于 Java 中的 HashSet

有序集合(sorted set / zset)：集合中每个元素关联一个分数（score），根据分数升序排序，没有重复元素

### 2. Spring Data Redis使用方式与RedisTemplate配置

Spring Data Redis使用方式

操作步骤：

① 导入Spring Data Redis的maven坐标

② 配置Redis数据源

③ 编写配置类，创建RedisTemplate对象

④ 通过RedisTemplate对象操作Redis

配置类代码示例：

\`\`\`java
@Configuration
@Slf4j
public class RedisConfiguration {

    @Bean
    public RedisTemplate redisTemplate(RedisConnectionFactory redisConnectionFactory){
        log.info("开始创建redis模板类...");
        RedisTemplate redisTemplate = new RedisTemplate();
        // 设置Key的序列化器，默认为JdkSerializationRedisSerializer
        redisTemplate.setKeySerializer(new StringRedisSerializer());
        redisTemplate.setConnectionFactory(redisConnectionFactory);
        return redisTemplate;
    }
}
\`\`\``},{key:`kb-c`,title:`Spring 与 Web 开发详解（50 条）`,summary:`IOC/DI、AOP、事务、自动配置、文件上传，以及 HTTP、会话跟踪与 JWT。`,cover:`Spring Web`,tagIds:[8],content:`这一类共 50 个知识点：Spring Boot 的 39 条已单独成篇，下面展开 JavaWeb、HTTP 与 JWT 相关的 11 条。IOC/DI、AOP、事务、自动配置、文件上传，以及 HTTP、会话跟踪与 JWT。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## Spring Boot 核心（39 个）

这 39 个知识点已经单独整理成《Spring Boot 核心知识点整理（39 条）》，按三层架构、IOC/DI、事务、AOP、自动配置等主题合并成一篇，正文更完整，这里不再重复展开。

## JavaWeb基础与HTTP、JWT（11 个）

### 1. HTTP协议请求数据格式与请求头字段说明

HTTP 协议—请求数据格式（黑马程序员）。

示例请求报文：

\`\`\`
POST /brand HTTP/1.1
Accept: application/json, text/plain, */*
Accept-Encoding: gzip, deflate, br
Accept-Language: zh-CN,zh;q=0.9
Content-Length: 161
Content-Type: application/json;charset=UTF-8
Cookie: Idea-8296eb32=841b16f0-0cfe-495a-9cc9-d5aaa71501a6; JSESSIONID=0FDE4E430876B09C5C955F061207386F
Host: localhost:8080
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/...

{"status":1,"brandName":"黑马","companyName":"黑马程序员","id":"","description":"黑马程序员"}
\`\`\`

请求头字段说明表：

Host：请求的主机名

User-Agent：浏览器版本，例如 Chrome 浏览器的标识类似 Mozilla/5.0 ... Chrome/79，IE 浏览器的标识类似 Mozilla/5.0 (Windows NT ...) like Gecko

- Accept：表示浏览器能接收的资源类型，如 text/*、image/* 或者 */* 表示所有
- Accept-Language：表示浏览器偏好的语言，服务器可以据此返回不同语言的网页
- Accept-Encoding：表示浏览器可以支持的压缩类型，例如 gzip、deflate 等
- Content-Type：请求主体的数据类型
- Content-Length：请求主体的大小（单位：字节）

### 2. HTTP协议响应数据格式：状态码与响应头

HTTP协议-响应数据格式

【响应状态码（status code）】

- 1xx：响应中-临时状态码，表示请求已经接收，告诉客户端应该继续请求或者如果它已经完成则忽略它。
- 2xx：成功-表示请求已经被成功接收，处理已完成。
- 3xx：重定向-重定向到其它地方；让客户端再发起一次请求以完成整个处理。
- 4xx：客户端错误-处理发生错误，责任在客户端。如：请求了不存在的资源、客户端未被授权、禁止访问等。
- 5xx：服务器错误-处理发生错误，责任在服务端。如：程序抛出异常等。

【响应头】

- Content-Type：表示该响应内容的类型，例如 text/html, application/json。
- Content-Length：表示该响应内容的长度（字节数）。
- Content-Encoding：表示该响应压缩算法，例如 gzip。
- Cache-Control：指示客户端应如何缓存，例如 max-age=300 表示可以最多缓存300秒。
- Set-Cookie：告诉浏览器为当前页面所在的域设置cookie。

### 3. HTTP常见状态码及含义说明

HTTP 状态码：

- \`200 OK\`：客户端请求成功，即处理成功，这是我们最想看到的状态码
- \`302 Found\`：指示所请求的资源已移动到由 Location 响应头给定的 URL，浏览器会自动重新访问
- \`304 Not Modified\`：告诉客户端，你请求的资源至上次取得后，服务端并未更改，你直接用你本地缓存
- \`400 Bad Request\`：客户端请求有语法错误，不能被服务器所理解
- \`403 Forbidden\`：服务器收到请求，但是拒绝提供服务，比如：没有权限访问相关资源
- \`404 Not Found\`：请求资源不存在，一般是 URL 输入有误，或者网站资源被删除了

\`405 Method Not Allowed\`：请求方式有误，比如应该用 GET 请求方式的资源，用了 POST

\`428 Precondition Required\`：服务器要求有条件的请求，告诉客户端要想访问该资源，必须携带特定的请求头

\`429 Too Many Requests\`：指示用户在给定时间内发送了太多请求（“限速”），配合 Retry-After（多长时间后可以重试）

\`431 Request Header Fields Too Large\`：请求头太大，服务器不愿意处理请求，因为它的头部字段太大

\`500 Internal Server Error\`：服务器发生不可预期的错误。服务器出异常了，赶紧看日志去吧

\`503 Service Unavailable\`：服务器尚未准备好处理请求，服务器刚刚启动，还未初始化好

### 4. RESTful风格与传统URL请求方式对比

Restful

REST（REpresentational State Transfer），表述性状态转换，它是一种软件架构风格。

【传统风格url】

\`http://localhost:8080/user/getById?id=1\` → GET → 查询id为1的用户

\`http://localhost:8080/user/saveUser\` → POST → 新增用户

\`http://localhost:8080/user/updateUser\` → POST → 修改用户

\`http://localhost:8080/user/deleteUser?id=1\` → GET → 删除id为1的用户

（特点：不规范、难维护）

【REST风格url】

\`http://localhost:8080/users/1\` → GET → 查询id为1的用户

\`http://localhost:8080/users/1\` → DELETE → 删除id为1的用户

\`http://localhost:8080/users\` → POST → 新增用户

\`http://localhost:8080/users\` → PUT → 修改用户

核心：用同一个资源路径(URL)，通过不同的请求方式(GET/POST/PUT/DELETE)表达不同操作。

### 5. 会话跟踪Cookie方案优缺点

会话跟踪方案对比——方案一（Cookie）：

流程：浏览器发送请求（Cookie: name=value），服务端响应（Set-Cookie: name=value），经过统一拦截到达 Login/Emp/Dept/Report 等模块。

优点：HTTP协议中支持的技术。

缺点：

移动端APP无法使用Cookie

不安全，用户可以自己禁用Cookie

Cookie不能跨域

示例：浏览器访问 http://192.168.150.200:90/login.html，再请求 http://192.168.150.100:8080/login 时 Cookie 无法携带（跨域）。

跨域分三个维度：协议、IP/域名、端口。

### 6. 会话跟踪三种方案对比：Cookie/Session/令牌

会话跟踪方案对比（黑马课程）：

方案一(Cookie)（传统方案）：浏览器请求携带 \`Cookie:name=value\`，服务端响应 \`Set-Cookie:name=value\`。优点：HTTP 协议中支持的技术。缺点：移动端 APP 无法使用 Cookie；不安全，用户可以自己禁用 Cookie；Cookie 不能跨域。

方案二(Session)（传统方案）：请求携带 \`Cookie:JSESSIONID=1\`，服务端响应 \`Set-Cookie:JSESSIONID=1\`，Session 存在服务端。优点：存储在服务端，安全。缺点：服务器集群环境下无法直接使用 Session；Cookie 的缺点。

方案三(令牌)（主流方案）：请求/响应中携带令牌。优点：支持 PC 端、移动端；解决集群环境下的认证问题；减轻服务器端存储压力。缺点：需要自己实现。

### 7. JWT 令牌介绍：组成与 Base64 编码

黑马程序员课件《JWT 令牌-介绍》。

全称：JSON Web Token（https://jwt.io/）

定义了一种简洁的、自包含的格式，用于在通信双方以 json 数据格式安全地传输信息。

组成：

- 第一部分：Header（头），记录令牌类型、签名算法等。例如：\`{"alg":"HS256","type":"JWT"}\`
- 第二部分：Payload（有效载荷），携带一些自定义信息、默认信息等。例如：\`{"id":"1","username":"Tom"}\`
- 第三部分：Signature（签名），防止 Token 被篡改、确保安全性。将 header、payload 融入，并加入指定秘钥，通过指定签名算法计算而来。

令牌结构示意：\`{"alg":"HS256","type":"JWT"}\` + \`{"name":"Tom","iat":1516239022}\` 经编码后得到 \`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...\`，第三段为数字签名（header.payload, secret）。

Base64：是一种基于 64 个可打印字符（A-Z a-z 0-9 + /）来表示二进制数据的编码方式。

### 8. JavaWeb过滤器Filter的概念与作用

过滤器（Filter）

概念：Filter过滤器，是JavaWeb三大组件（Servlet、Filter、Listener）之一。

过滤器可以把对资源的请求拦截下来，从而实现一些特殊的功能。

过滤器一般完成一些通用的操作，比如：登录校验、统一编码处理、敏感字符处理等。

示意图：浏览器 ——请求——> Filter ——> Login / Emp / Dept / Report（后端资源），再 ——响应——> 浏览器。

### 9. HttpClient介绍、依赖与核心API

介绍（HttpClient）：

HttpClient 是 Apache Jakarta Common 下的子项目，可以用来提供高效的、最新的、功能丰富的支持 HTTP 协议的客户端编程工具包，并且它支持 HTTP 协议最新的版本和建议。

Maven 依赖：

\`\`\`xml
<dependency>
    <groupId>org.apache.httpcomponents</groupId>
    <artifactId>httpclient</artifactId>
    <version>4.5.13</version>
</dependency>
\`\`\`

核心 API：

HttpClient

HttpClients

CloseableHttpClient

HttpGet

HttpPost

发送请求步骤：

创建 HttpClient 对象

创建 Http 请求对象

调用 HttpClient 的 execute 方法发送请求

### 10. JWT令牌组成三部分介绍

JWT令牌-介绍

全称：JSON Web Token（https://jwt.io/）

定义了一种简洁的、自包含的格式，用于在通信双方以json数据格式安全的传输信息。

组成：

- 第一部分：Header(头)，记录令牌类型、签名算法等。例如：{"alg":"HS256","type":"JWT"}
- 第二部分：Payload(有效载荷)，携带一些自定义信息、默认信息等。例如：{"id":"1","username":"Tom"}
- 第三部分：Signature(签名)，防止Token被篡改、确保安全性。将header、payload融入，并加入指定密钥，通过指定签名算法计算而来。

示例：eyJhbGciOiJIUzI1NiIsInR5cCI6... . JTDCTJiybmFtZSUyMiUzQSUy... . SfIKxwRJSMeKKF2QT4fwpMeJf...

Base64：是一种基于64个可打印字符（A-Z a-z 0-9 + /）来表示二进制数据的编码方式。

### 11. JWT令牌组成、生成校验与注意事项

JWT 令牌由哪几个部分组成，每个部分都存储什么内容？

header（头），记录令牌类型、签名算法

payload（载荷），携带一些自定义的信息

signature（签名），防止被篡改，保证安全性

JWT 令牌生成及校验？

\`Jwts.builder()...\`

\`Jwts.parser()...\`

JWT 令牌解析（校验）时什么情况会报错？

JWT 令牌被篡改 或 过期失效了

注意事项

JWT 校验时使用的签名密钥，必须和生成 JWT 令牌时使用的秘钥是配套的`},{key:`kb-d`,title:`前端开发详解（19 条）`,summary:`JavaScript 语法与事件、Vue3 指令与组合式 API、Axios 请求与 npm 工程化。`,cover:`前端`,tagIds:[8],content:`这一类共 19 个知识点。JavaScript 语法与事件、Vue3 指令与组合式 API、Axios 请求与 npm 工程化。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## 前端开发JavaScript与Vue3（19 个）

### 1. JS引入方式：内部脚本与外部脚本

JS 引入方式：

内部脚本：将 JS 代码定义在 HTML 页面中。JavaScript 代码必须位于 \`<script><\/script>\` 标签之间；在 HTML 文档中，可以在任意地方，放置任意数量的 \`<script>\`；一般会把脚本置于 \`<body>\` 元素的底部，可改善显示速度。示例：\`<body><!-- 页面内容 --><script>alert('Hello World');<\/script></body>\`

外部脚本：将 JS 代码定义在外部 JS 文件中，然后引入到 HTML 页面中。示例：\`demo.js\` 内容为 \`alert('Hello World');\`，引入方式为 \`<script src="js/demo.js"><\/script>\`

### 2. JS变量与常量的声明规则（let/const）

变量&常量（黑马程序员JS课程）：

JS中用 \`let\` 关键字声明变量（弱类型语言，变量可以存放不同类型的值）。

变量名规则：只能由字母、数字、下划线(_)、美元符($)组成，且数字不能开头；变量名严格区分大小写（name 和 Name 是不同变量）；不能使用关键字（如 let、var、if、for 等）。

示例：\`let a = 20; a = "Hello"; alert(a);\`

JS中用 \`const\` 关键字声明常量；一旦声明，常量的值就不能改变（不可以重新赋值）。

示例：\`const PI = 3.14; PI = 3.5; // 报错\` \`console.log(PI);\`

### 3. JavaScript变量声明与输出语句

变量/常量：

- 特点：JS是弱类型语言，变量可以存放不同类型的值
- 声明：\`let\` 声明变量；\`const\` 声明常量，一旦声明，常量的值不能改变
- 注意：早期的JS中，声明变量还可以使用 \`var\`，但是并不严谨（不推荐）

输出语句：

- \`window.alert()\`：弹出警告框（使用频次较高）
- \`console.log()\`：写入浏览器控制台（使用频次较高）
- \`document.write()\`：向HTML的body内输出内容

### 4. JavaScript基本数据类型介绍

JavaScript的数据类型分为：基本数据类型和引用数据类型（对象）。

基本数据类型：

- \`number\`：数字（整数、小数、NaN(Not a Number)）
- \`boolean\`：布尔。true, false
- \`null\`：对象为空。JavaScript是大小写敏感的，因此null、Null、NULL是完全不同的
- \`undefined\`：当声明的变量未初始化时，该变量的默认值是 undefined
- \`string\`：字符串，单引号、双引号、反引号皆可，推荐使用单引号

### 5. JavaScript 中定义对象的格式与示例

黑马程序员课件《定义对象》。

定义格式：

\`\`\`js
let 对象名 = {
  属性名1: 属性值1,
  属性名2: 属性值2,
  属性名3: 属性值3,
  方法名: function (形参列表) {}
}
\`\`\`

示例（对象字面量方式）：

\`\`\`js
let user = {
  name: 'Tom',
  age: 20,
  gender: '男',
  sing: function () {
    alert(this.name + '唱着最炫的民族风')
  }
}
\`\`\`

简化写法：方法可省略 \`function\` 关键字，直接写成 \`sing() { ... }\`，即 ES6 对象方法的简写形式。方法内部通过 \`this.name\` 访问对象自身的属性。

### 6. JSON格式特点与JSON.parse/stringify方法

JSON格式特点？

json格式的文本所有的key必须使用双引号引起来。

JSON对象的两个方法？

\`JSON.parse\`：将json字符串转为js对象

\`JSON.stringify\`：将js对象转为json字符串

### 7. JS常见事件类型汇总（鼠标/键盘/焦点/表单）

截图用四个圆形图示列出 JavaScript 常见事件类型及触发时机：

- 鼠标事件：\`click\`（鼠标点击）、\`mouseenter\`（鼠标移入）、\`mouseleave\`（鼠标移出）。
- 键盘事件：\`keydown\`（键盘按下触发）、\`keyup\`（键盘抬起触发）。
- 焦点事件：\`focus\`（获得焦点触发）、\`blur\`（失去焦点触发）。
- 表单事件：\`input\`（用户输入时触发）、\`submit\`（表单提交时触发）。

### 8. Vue3快速入门：数据驱动视图与插值表达式

案例：Vue快速入门（黑马程序员）

【准备】

引入Vue模块（官方提供）

创建Vue程序的应用实例，控制视图的元素

准备元素(div)，被Vue控制

【数据驱动视图】

准备数据

通过插值表达式渲染页面

【代码 01.Vue快速入门.html】

\`\`\`xml
<div id="app">
  <h1>{{message}}</h1>
</div>
<script type="module">
import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js';
createApp({
  data() {
    return {
      message: "Hello Vue"
    }
  }
}).mount("#app");
<\/script>
\`\`\`

运行后页面显示 Hello Vue（访问地址 127.0.0.1:5500/01.Vue快速入门.html）。

### 9. Vue常用指令一览表

Vue 常用指令：指令是 HTML 标签上带有 v- 前缀的特殊属性，不同的指令具有不同的含义，可以实现不同的功能。语法形如 \`<p v-xxx="...">...</p>\`。常用指令表：

\`v-for\`：列表渲染，遍历容器的元素或者对象的属性

\`v-bind\`：为 HTML 标签绑定属性值，如设置 href、css 样式等

\`v-if/v-else-if/v-else\`：条件性的渲染某元素，判定为 true 时渲染，否则不渲染

- \`v-show\`：根据条件展示某元素，区别在于切换的是 display 属性的值
- \`v-model\`：在表单元素上创建双向数据绑定
- \`v-on\`：为 HTML 标签绑定事件

### 10. Vue的v-for列表渲染指令用法与key

v-for（Vue 列表渲染）：

- 作用：列表渲染，遍历容器的元素或者对象的属性。
- 语法：\`<tr v-for="(item,index) in items" :key="item.id"> {{item}}</tr>\`
- 参数说明：items 为遍历的数组；item 为遍历出来的元素；index 为索引/下标，从0开始，可以省略，省略index语法：\`v-for="item in items"\`。
- key：作用是给元素添加唯一标识，便于vue进行列表项的正确排序复用，提升渲染性能；推荐使用id作为key（唯一），不推荐使用index作为key（会变化，不对应）。
- 注意：遍历的数组必须在data中定义；要想让哪个标签循环展示多次，就在哪个标签上使用 v-for 指令。

### 11. Vue指令v-bind动态绑定属性

v-bind：

- 作用：动态为HTML标签绑定属性值，如设置href、src、style样式等。
- 语法：\`v-bind:属性名="属性值"\`，如 \`<img v-bind:src="item.image" width="30px">\`
- 简化：\`:属性名="属性值"\`，如 \`<img :src="item.image" width="30px">\`

### 12. Vue的v-if与v-show区别

v-if & v-show

作用：这两类指令，都是用来控制元素的显示与隐藏的

v-if：

- 语法：\`v-if="表达式"\`，表达式值为 true，显示；false，隐藏
- 原理：基于条件判断，来控制创建或移除元素节点（条件渲染）
- 场景：要么显示，要么不显示，不频繁切换的场景
- 其它：可以配合 v-else-if / v-else 进行链式调用条件判断

v-show：

- 语法：\`v-show="表达式"\`，表达式值为 true，显示；false，隐藏
- 原理：基于CSS样式display来控制显示与隐藏
- 场景：频繁切换显示隐藏的场景

示例代码：\`<span v-if="gender == 1">男生</span>\` \`<span v-else-if="gender == 2">女生</span>\` \`<span v-else>未知</span>\`

注意：v-else-if必须出现在v-if之后，可以出现多个；v-else 必须出现在v-if/v-else-if之后。

### 13. Axios介绍与发送请求的基本步骤

Axios（黑马课程笔记）：

介绍：Axios 对原生的 Ajax 进行了封装，简化书写，快速开发。

官网：https://www.axios-http.cn/

步骤：

引入 Axios 的 js 文件（参照官网）：\`<script src="https://unpkg.com/axios/dist/axios.min.js"><\/script>\`

使用 Axios 发送请求，并获取响应结果：

\`\`\`
axios({
  method: 'GET',
  url: 'https://web-server.itheima.net/emps/list'
}).then((result) => {
  console.log(result.data);
}).catch((err) => {
  alert(err);
});
\`\`\`

参数说明：\`method\` 请求方式 GET/POST；\`url\` 请求路径；\`data\` 请求数据(POST)；\`params\` 发送请求时携带的 url 参数，如 \`...?key=val\`。

### 14. async 与 await 将异步转为同步（axios 请求）

黑马程序员课件《async & await》。

可以通过 async、await 让异步变为同步操作。async 就是用来声明一个异步方法，await 是用来等待异步任务执行。

示例（Vue methods 中发起 axios 请求）：

\`\`\`js
methods: {
  async search(){
    // 根据用户输入的搜索条件，基于axios发送异步请求(https://web-server.itheima.net/emps/list)到服务端...
    let result = await axios.get('https://web-server.itheima.net/emps/list?name=xxx&gender=xxx&job=xxx');
    this.employees = result.data.data;
  }
}
\`\`\`

优点：可读性强、便于维护。

注意：\`await\` 关键字只在 async 函数内有效，await 关键字取代 then 函数，等待获取到请求成功的结果值。

### 15. Vue生命周期八个阶段与钩子函数对照

Vue生命周期

生命周期的八个阶段：每触发一个生命周期事件，会自动执行一个生命周期方法（钩子）。

状态 —— 阶段周期

- \`beforeCreate\`：创建前
- \`created\`：创建后
- \`beforeMount\`：载入前
- \`mounted\`：挂载完成
- \`beforeUpdate\`：数据更新前
- \`updated\`：数据更新后
- \`beforeUnmount\`：组件销毁前
- \`unmounted\`：组件销毁后

### 16. HTML 结构与 CSS 样式：简单家乡主题页面

教学视频截图（UP主标注：简单家乡页制作、毕业设计）。

左侧 HTML 结构：

\`\`\`java
<meta charset="utf-8">
<title>我的家乡</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>
  <!-- 导航菜单 -->
  <div class="header">
    <!-- logo -->
    <div class="logo">
      <img src="img/logo.png" alt="">
    </div>
    <!-- 菜单 -->
    <div class="menu">
      <a href="">首页</a>
      <a href="">家乡介绍</a>
      <a href="">景点推荐</a>
      <a href="">特色美食</a>
      <a href="">传统文化</a>
      <a href="">留言板</a>
    </div>
  </div>
\`\`\`

右侧 CSS 样式：

\`\`\`
.header{
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 90%;
    margin: 28px auto;
    padding: 10px 20px;
    box-sizing: border-box;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.6);
}
.logo img{
    height: 50px;
}
.menu a{
    margin-left: 80px;
    text-decoration: none;
}
\`\`\`

### 17. localStorage存储登录令牌及API方法

登录令牌存储（黑马前端课程）：

问题：目前执行登录操作，登录成功之后，并没有将令牌信息起来，在后续的每次操作中，也就拿不到登录时的令牌信息了。

方案：需要在登录成功后，将令牌等信息存储起来，在后续的请求中，再将令牌取出来，携带到服务端。

localStorage是浏览器提供的本地存储机制（5MB）。

存储形式为key-value形式，键和值都是字符串类型。

API方法：\`localStorage.setItem(key, value)\`、\`localStorage.getItem(key)\`、\`localStorage.removeItem(key)\`、\`localStorage.clear()\`。

应用场景：/login/index.vue 登录成功后存入localStorage，/dept/index.vue 等页面请求时取出携带。

### 18. 使用npm create vue创建工程化Vue项目

Vue 项目—创建（黑马程序员）。

创建工程化 Vue 项目，执行命令：\`npm create vue@3.3.4\`

交互式选项说明（默认值）：

- Project name：项目名称，默认值 vue-project
- Add TypeScript?：是否加入 TypeScript 组件？默认 No
- Add JSX Support?：是否加入 JSX 支持？默认 No

Add Vue Router for Single Page Application development?：是否为单页应用程序开发添加 Vue Router 管理组件？默认 No

Add Pinia for state management?：是否添加 Pinia 组件进行状态管理？默认 No

Add Vitest for Unit Testing?：是否添加 Vitest 进行单元测试？默认 No

Add Cypress for both Unit and End-to-End testing?：是否添加端到端测试？默认 No

Add ESLint for code quality?：是否添加 ESLint 进行代码质量检查？默认 No

创建完成后执行命令：

\`\`\`bash
cd vue-project
npm install
npm run dev
\`\`\`

提示：执行上述指令，将会安装并执行 create-vue，它是 Vue 官方的项目脚手架工具。

### 19. Vue3组合式API：setup、ref与onMounted

组合式API

【代码：组合式API写法】

\`\`\`js
<script setup>
import { onMounted, ref } from 'vue';

const count = ref(0);   //声明响应式变量

function increment(){   //声明函数
  count.value++;
}

onMounted(()=>{         //声明钩子函数
  console.log('Vue Mounted ...');
})
<\/script>
<template>
  <button @click="increment">count:{{ count }}</button>
</template>
\`\`\`

【要点说明】

- setup：是一个标识，告诉Vue需要进行一些处理，让我们可以更简洁的使用组合式API。
- ref()：接收一个内部值，返回一个响应式的ref对象，此对象只有一个指向内部值的属性 value。
- onMounted()：在组合式API中的钩子方法，注册一个回调函数，在组件挂载完成后执行。

【注意】在Vue中的组合式API使用时，是没有this对象的，this对象是undefined。`},{key:`kb-e`,title:`微服务与分布式详解（39 条）`,summary:`服务拆分、注册与发现、OpenFeign、Gateway、Sentinel 限流熔断与分布式事务。`,cover:`微服务`,tagIds:[8],content:`这一类共 39 个知识点。服务拆分、注册与发现、OpenFeign、Gateway、Sentinel 限流熔断与分布式事务。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## 微服务与SpringCloud（39 个）

### 1. SpringCloud微服务组件全家桶概览

SpringCloud（黑马微服务课程）：SpringCloud是目前国内使用最广泛的微服务框架。官网地址：https://spring.io/projects/spring-cloud。SpringCloud集成了各种微服务功能组件，并基于SpringBoot实现了这些组件的自动装配，从而提供了良好的开箱即用体验：

- 服务注册发现：Eureka、Nacos、Consul
- 服务远程调用：OpenFeign、Dubbo
- 服务链路监控：Zipkin、Sleuth
- 统一配置管理：SpringCloudConfig、Nacos
- 统一网关路由：SpringCloudGateway、Zuul
- 流控、降级、保护：Hystix、Sentinel

### 2. 单体架构的定义、优缺点与适用场景

单体架构

单体架构：将业务的所有功能集中在一个项目中开发，打成一个包部署。

【优点】

架构简单

部署成本低

【缺点】

团队协作成本高

系统发布效率低

系统可用性差

【总结】

单体架构适合开发功能相对简单，规模较小的项目。

（示意图：黑马商城中集中了商品管理、用户管理、交易管理、购物车管理等模块，打包为一个jar部署到单台服务器。）

### 3. 微服务架构概念与三大特点

微服务：微服务架构是服务化思想指导下的一套最佳实践架构方案。服务化，就是把单体架构中的功能模块拆分为多个独立项目。

特点：

粒度小

团队自治

服务自治

（示意图：商品服务、用户服务、交易服务、购物车服务等多个独立服务，各自对应独立的 Java 进程、服务器与数据库）

### 4. RestTemplate发起Http远程调用

远程调用

Spring给我们提供了一个RestTemplate工具，可以方便的实现Http请求的发送。使用步骤如下：

① 注入RestTemplate到Spring容器：

\`\`\`java
@Bean
public RestTemplate restTemplate(){
    return new RestTemplate();
}
\`\`\`

② 发起远程调用：

\`\`\`java
public <T> ResponseEntity<T> exchange(
    String url,              // 请求路径，如 "http://localhost:8081/items?id={id}"
    HttpMethod method,       // 请求方式，如 HttpMethod.GET
    @Nullable HttpEntity<?> requestEntity, // 请求实体，可以为空
    Class<T> responseType,   // 返回值类型
    Map<String, ?> uriVariables // 请求参数
)
\`\`\`

### 5. 使用 RestTemplate 远程调用商品服务查询接口

代码截图（Spring Cloud 微服务远程调用，IDEA）。

\`\`\`xml
// 2. 查询商品
// List<ItemDTO> items = itemService.queryItemByIds(itemIds);
// 2.1. 利用RestTemplate发起http请求，得到http的响应
ResponseEntity<List<ItemDTO>> response = restTemplate.exchange(
    "http://localhost:8081/items?ids={ids}",
    HttpMethod.GET,
    null,
    new ParameterizedTypeReference<List<ItemDTO>>() {
    },
    Map.of("ids", CollUtil.join(itemIds, ","))
);
// 2.2. 解析响应
if(!response.getStatusCode().is2xxSuccessful()){
    // 查询失败，直接结束
    return;
}
List<ItemDTO> items = response.getBody();
if (CollUtils.isEmpty(items)) {
    return;
}
\`\`\`

要点：使用 \`restTemplate.exchange()\` 发起 GET 请求；用 \`ParameterizedTypeReference\` 保留泛型信息；通过 \`Map.of\` 传路径参数；用 \`is2xxSuccessful()\` 判断请求是否成功。

### 6. 微服务拆分时机、拆分方式与远程调用

什么时候拆分微服务？

初创型公司或项目尽量采用单体项目，快速试错。随着项目发展到达一定规模再做拆分。

如何拆分微服务？

目标：高内聚、低耦合。

方式：纵向拆分、横向拆分。

拆分后碰到的第一个问题是什么，如何解决？

拆分后，某些数据在不同服务，无法直接调用本地方法查询数据。

利用 \`RestTemplate\` 发送Http请求，实现远程调用。

### 7. 注册中心原理（服务注册、订阅、负载均衡）

注册中心原理（微服务架构）：

注册中心中保存各服务的实例地址，例如：

item-service：localhost:8081、localhost:8082

cart-service：localhost:8080

交互流程：

1）服务提供者（item-service：8081、8082）向注册中心注册服务信息。

2）服务调用者（cart-service：8080）向注册中心订阅 item-service 的信息。

3）调用者拿到实例列表后做负载均衡（例如选中 localhost:8082）。

4）调用者发起远程调用，调用 localhost:8082 的 item-service。

注册中心还会在服务信息变更时向订阅者推送变更，并通过心跳续约感知服务健康状态。

### 8. 服务治理中的三个角色与注册中心工作原理

服务治理中的三个角色分别是什么？

- 服务提供者：暴露服务接口，供其它服务调用
- 服务消费者：调用其它服务提供的接口
- 注册中心：记录并监控微服务各实例状态，推送服务变更信息

消费者如何知道提供者的地址？

服务提供者会在启动时注册自己信息到注册中心，消费者可以从注册中心订阅和拉取服务信息

消费者如何得知服务状态变更？

服务提供者通过心跳机制向注册中心报告自己的健康状态，当心跳异常时注册中心会将异常服务剔除，并通知订阅了该服务的消费者

当提供者有多个实例时，消费者该选择哪一个？

消费者可以通过负载均衡算法，从多个实例中选择一个

### 9. Nacos服务注册：引入依赖与配置地址

服务注册（Nacos）步骤：

① 引入 nacos discovery 依赖：

\`\`\`xml
<!--nacos 服务注册发现-->
<dependency>
    <groupId>com.alibaba.cloud</groupId>
    <artifactId>spring-cloud-starter-alibaba-nacos-discovery</artifactId>
</dependency>
\`\`\`

② 配置 Nacos 地址：

\`\`\`
spring:
  application:
    name: item-service # 服务名称
  cloud:
    nacos:
      server-addr: 192.168.150.101:8848 # nacos地址
\`\`\`

### 10. OpenFeign日志级别配置：局部与全局

日志（OpenFeign配置，黑马微服务课程）：

要自定义日志级别需要声明一个类型为Logger.Level的Bean，在其中定义日志级别：

\`\`\`java
public class DefaultFeignConfig {
    @Bean
    public Logger.Level feignLogLevel(){
        return Logger.Level.FULL;
    }
}
\`\`\`

但此时这个Bean并未生效，要想配置某个FeignClient的日志，可以在@FeignClient注解中声明：\`@FeignClient(value = "item-service", configuration = DefaultFeignConfig.class)\`

如果想要全局配置，让所有FeignClient都按照这个日志配置，则需要在@EnableFeignClients注解中声明：\`@EnableFeignClients(defaultConfiguration = DefaultFeignConfig.class)\`

### 11. Nacos服务发现三步实现流程

服务发现：消费者需要连接nacos以拉取和订阅服务，因此服务发现的前两步与服务注册一样，后面再加上服务调用即可：

① 引入nacos discovery依赖

② 配置nacos地址

③ 服务发现（代码）：

\`\`\`java
private final DiscoveryClient discoveryClient;

private void handleCartItems(List<CartVO> vos) {
    // 1.根据服务名称，拉取服务的实例列表
    List<ServiceInstance> instances = discoveryClient.getInstances("item-service");
    // 2.负载均衡，挑选一个实例
    ServiceInstance instance = instances.get(RandomUtil.randomInt(instances.size()));
    // 3.获取实例的IP和端口
    URI uri = instance.getUri();
    // ... 略
}
\`\`\`

### 12. 网关路由过滤器RouteFilter

路由过滤器

网关中提供了33种路由过滤器，每种过滤器都有独特的作用。

常见过滤器：

AddRequestHeader：给当前请求添加一个请求头，示例：AddRequestHeader=headerName,headerValue

RemoveRequestHeader：移除请求中的一个请求头，示例：RemoveRequestHeader=headerName

AddResponseHeader：给响应结果中添加一个响应头，示例：AddResponseHeader=headerName,headerValue

RemoveResponseHeader：从响应结果中移除有一个响应头，示例：RemoveResponseHeader=headerName

RewritePath：请求路径重写，示例：RewritePath=/red/?(?<segment>.*), /$\\{segment}

StripPrefix：去除请求路径中的N段前缀，示例：StripPrefix=1，则路径/a/b转发时只保留/b

### 13. OpenFeign快速入门：依赖与EnableFeignClients

快速入门（OpenFeign 已被 SpringCloud 自动装配，实现起来非常简单）：

① 引入依赖，包括 OpenFeign 和负载均衡组件 SpringCloudLoadBalancer：

\`\`\`xml
<!--OpenFeign-->
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <artifactId>spring-cloud-starter-openfeign</artifactId>
</dependency>
<!--负载均衡-->
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <artifactId>spring-cloud-starter-loadbalancer</artifactId>
</dependency>
\`\`\`

② 通过 \`@EnableFeignClients\` 注解，启用 OpenFeign 功能：

\`\`\`java
@EnableFeignClients
@SpringBootApplication
public class CartApplication { // ... 略 }
\`\`\`

### 14. OpenFeign 快速入门：声明 FeignClient 实现远程调用

课件《快速入门》（Spring Cloud OpenFeign）。OpenFeign 已经被 Spring Cloud 自动装配，实现起来非常简单。

从注册中心可发现 item-service：localhost:8081、localhost:8083。

③ 编写 FeignClient：

\`\`\`java
@FeignClient(value = "item-service")
public interface ItemClient {

    @GetMapping("/items")
    List<ItemDTO> queryItemByIds(@RequestParam("ids") Collection<Long> ids);
}
\`\`\`

（对应请求：Get http://localhost:8081/items?ids=1,2,3）

④ 使用 FeignClient，实现远程调用：

\`\`\`xml
List<ItemDTO> items = itemClient.queryItemByIds(List.of(1,2,3));
\`\`\`

### 15. OpenFeign底层HTTP客户端与连接池选择

连接池

OpenFeign对Http请求做了优雅的伪装，不过其底层发起http请求，依赖于其它的框架。这些框架可以自己选择，包括以下三种：

\`HttpURLConnection\`：默认实现，不支持连接池

\`Apache HttpClient\`：支持连接池

\`OKHttp\`：支持连接池

具体源码可以参考 \`FeignBlockingLoadBalancerClient\` 类中的 \`delegate\` 成员变量。

### 16. OpenFeign整合OKHttp连接池的步骤

连接池—OpenFeign 整合 OKHttp 的步骤如下：

① 引入依赖：

\`\`\`xml
<!--ok-http-->
<dependency>
    <groupId>io.github.openfeign</groupId>
    <artifactId>feign-okhttp</artifactId>
</dependency>
\`\`\`

② 开启连接池功能：

\`\`\`
feign:
  okhttp:
    enabled: true # 开启OKHttp连接池支持
\`\`\`

### 17. Feign最佳实践：@EnableFeignClients扫描包配置

最佳实践

当定义的FeignClient不在SpringBootApplication的扫描包范围时，这些FeignClient无法使用。有两种方式解决：

【方式一：指定FeignClient所在包】

\`\`\`
@EnableFeignClients(basePackages = "com.hmall.api.clients")
\`\`\`

【方式二：指定FeignClient字节码】

\`\`\`java
@EnableFeignClients(clients = {UserClient.class})
\`\`\`

### 18. OpenFeign日志级别：NONE/BASIC/HEADERS/FULL

OpenFeign 日志：OpenFeign 只会在 FeignClient 所在包的日志级别为 DEBUG 时，才会输出日志。其日志级别有 4 级：

- NONE：不记录任何日志信息，这是默认值
- BASIC：仅记录请求的方法、URL 以及响应状态码和执行时间
- HEADERS：在 BASIC 的基础上，额外记录了请求和响应的头信息
- FULL：记录所有请求和响应的明细，包括头信息、请求体、元数据

由于 Feign 默认的日志级别就是 NONE，所以默认我们看不到请求日志。

### 19. Feign的Fallback降级处理配置步骤

Fallback（Feign降级处理，黑马微服务课程）：

步骤二：将刚刚定义的UserClientFallbackFactory注册为一个Bean：

\`\`\`java
@Bean
public UserClientFallbackFactory userClientFallback(){
    return new UserClientFallbackFactory();
}
\`\`\`

步骤三：在UserClient接口中使用UserClientFallbackFactory：

\`\`\`java
@FeignClient(value = "userservice", fallbackFactory = UserClientFallbackFactory.class)
public interface UserClient {
    @GetMapping("/user/{id}")
    User findById(@PathVariable("id") Long id);
}
\`\`\`

### 20. SpringCloud Gateway网关快速入门

网关快速入门（SpringCloud Gateway）：

步骤：1. 创建新模块；2. 引入网关依赖；3. 编写启动类；4. 配置路由规则。

架构：前端(http://127.0.0.1:8080/items/list) → 网关 → 微服务（向Nacos注册中心8848注册/拉取服务）。

路由规则配置：

\`\`\`
spring:
  cloud:
    gateway:
      routes:
        - id: item # 路由规则id，自定义，唯一
          uri: lb://item-service # 路由目标微服务，lb代表负载均衡
          predicates: # 路由断言，判断请求是否符合规则，符合则路由到目标
            - Path=/items/** # 以请求路径做判断，以/items开头则符合
        - id: xx
          uri: lb://xx-service
          predicates:
            - Path=/xx/**
\`\`\`

### 21. Nacos服务发现DiscoveryClient用法

服务发现

消费者需要连接nacos以拉取和订阅服务，因此服务发现的前两步与服务注册是一样的，后面再加上服务调用即可：

① 引入nacos discovery依赖

② 配置nacos地址

③ 服务发现

\`\`\`java
private final DiscoveryClient discoveryClient;

private void handleCartItems(List<CartVO> vos) {
    // 1.根据服务名称，拉取服务的实例列表
    List<ServiceInstance> instances = discoveryClient.getInstances("item-service");
    // 2.负载均衡，挑选一个实例
    ServiceInstance instance = instances.get(RandomUtil.randomInt(instances.size()));
    // 3.获取实例的IP和端口
    URI uri = instance.getUri();
    // ... 略
}
\`\`\`

### 22. Gateway网关请求处理流程与过滤器链

网关请求处理流程（Spring Cloud Gateway）：

客户端 ⇄ 网关（HandlerMapping → WebHandler → 过滤器链 → 微服务）。

路由映射器：HandlerMapping 的默认实现是 RoutePredicateHandlerMapping。HandlerMapping 根据请求找到匹配的路由并存入上下文，然后把请求交给 WebHandler 处理。

请求处理器：默认实现是 FilteringWebHandler，顾名思义是一个过滤器处理器。它会加载网关中配置的多个过滤器，按 @Order 合并排序，形成过滤器链，然后依次执行这些过滤器。

过滤器：过滤器内部可以包含两部分逻辑，分别是 pre 和 post，分别会在请求由微服务之前和之后执行。当所有 Filter 的 pre 逻辑依次顺序执行过后，请求才会被路由到微服务；微服务返回结果后，倒序执行 Filter 的 post 逻辑。

Netty 路由过滤器：负责将请求转发到微服务，当微服务返回结果后存入上下文。

### 23. 网关登录校验：JWT 校验与用户信息透传

课件《网关登录校验》（Spring Cloud Gateway 微服务）。

待解决问题：

如何在网关转发之前做登录校验？

网关如何将用户信息传递给微服务？

如何在微服务之间传递用户信息？

流程（图）：客户端请求 \`http://localhost:8080/items\` → 网关（内部「过滤器(pre)」进行 JWT 校验，校验后将用户信息保存到请求头）→ 由网关进行请求路由与负载均衡，转发到各微服务：

user-service：登录授权

cart-service、trade-service：保存用户到请求头，服务之间继续透传用户信息

### 24. SpringCloud网关自定义过滤器GatewayFilter与GlobalFilter

自定义过滤器

网关过滤器有两种，分别是：

\`GatewayFilter\`：路由过滤器，作用于任意指定的路由；默认不生效，要配置到路由后生效。

\`GlobalFilter\`：全局过滤器，作用范围是所有路由；声明后自动生效。

两种过滤器的过滤方法签名完全一致：

\`\`\`java
public interface GatewayFilter extends ShortcutConfigurable {
    String NAME_KEY = "name";
    String VALUE_KEY = "value";
    Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain);
}

public interface GlobalFilter {
    /**
     * Process the Web request and (optionally) delegate to the next
     * WebFilter through the given GatewayFilterChain.
     * @param exchange the current server exchange
     * @param chain provides a way to delegate to the next filter
     * @return Mono<Void> to indicate when request processing is complete
     */
    Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain);
}
\`\`\`

### 25. OpenFeign传递用户：RequestInterceptor拦截器

OpenFeign 传递用户：

OpenFeign 中提供了一个拦截器接口，所有由 OpenFeign 发起的请求都会先调用拦截器处理请求：

\`\`\`java
public interface RequestInterceptor {
    /**
     * Called for every request. Add data using methods on the supplied {@link RequestTemplate}.
     */
    void apply(RequestTemplate template);
}
\`\`\`

其中的 RequestTemplate 类中提供了一些方法可以让我们修改请求头：

\`appendHeader(String, Iterable<String>): RequestTemplate\`

\`header(String, Iterable<String>): RequestTemplate\`

\`header(String, String...): RequestTemplate\`

\`headers(): Map<String, Collection<String>>\`

\`headers(Map<String, Collection<String>>): RequestTemplate\`

\`removeHeader(String): RequestTemplate\`

\`headers: Map<String, HeaderTemplate>\`

### 26. 微服务登录解决方案：网关、拦截器与Feign传递用户

微服务登录解决方案（架构图）

请求链路：客户端 → 网关 → 微服务 →（通过OpenFeign）→ 其他微服务

【网关】

使用 GlobalFilter（全局过滤器）

过滤器功能：登录校验、保存用户到请求头

【微服务】

使用 HandlerInterceptor（拦截器）

功能：获取用户、保存到 ThreadLocal；内部含多个业务(业务A等)

【OpenFeign】

使用 RequestInterceptor（拦截器）

功能：保存用户到请求头，从而在微服务之间传递当前登录用户信息

核心思想：在网关统一校验登录态并写入请求头，微服务侧用拦截器读取并存入ThreadLocal，服务间调用时通过Feign拦截器再把用户信息放入请求头向下游传递。

### 27. Nacos配置管理：解决配置分散与重启问题

配置管理（Nacos 注册中心、配置管理服务）：

存在的问题：

微服务重复配置过多，维护成本高

业务配置经常变动，每次修改都要重启服务

网关路由配置写死，如果变更要重启网关

解决方案：使用 Nacos 作为注册中心、配置管理服务。微服务向 Nacos 注册发现、读取配置；Nacos 向微服务/网关推送配置变更；网关与微服务经配置中心统一管理配置。

（示意图：网关与多个微服务通过注册、读取获取配置，Nacos 推送配置变更）

### 28. 网关动态路由：监听Nacos配置变更

动态路由-监听Nacos配置（黑马微服务课程）：监听Nacos配置变更可以参考官方文档：https://nacos.io/zh-cn/docs/sdk.html

\`\`\`java
private final NacosConfigManager nacosConfigManager;

public void initRouteConfigListener() throws NacosException {
    // 1.注册监听器并首次拉取配置
    String configInfo = nacosConfigManager.getConfigService()
        .getConfigAndSignListener(dataId, group, 5000, new Listener() {
            @Override
            public Executor getExecutor() {
                return null;
            }
            @Override
            public void receiveConfigInfo(String configInfo) {
                // TODO 监听到配置变更，更新一次配置
            }
        });
    // TODO 2.首次启动时，更新一次配置
}
\`\`\`

### 29. 微服务雪崩问题原因与解决思路

雪崩问题产生的原因是什么？

微服务相互调用，服务提供者出现故障或阻塞。

服务调用者没有做好异常处理，导致自身故障。

调用链中的所有服务级联失败，导致整个集群故障。

解决问题的思路有哪些？

尽量避免服务出现故障或阻塞：保证代码的健壮性；保证网络畅通；能应对较高的并发请求。

服务调用者做好远程调用异常的后备方案，避免故障扩散。

### 30. 服务保护方案线程隔离概念

服务保护方案 - 线程隔离

线程隔离：也叫做舱壁模式，模拟船舱隔板的防水原理。通过限定每个业务能使用的线程数量而将故障业务隔离，避免故障扩散。

图示：服务A中业务1（线程:10）调用服务B，业务2（线程:4）调用服务C；当服务C故障时，业务2的线程被占满，但业务1仍可正常访问服务B，实现故障隔离。

### 31. 服务保护方案之服务熔断与fallback机制

服务保护方案 - 服务熔断：

服务熔断：由断路器统计请求的异常比例或慢调用比例，如果超出阈值则会熔断该业务，则拦截该接口的请求。熔断期间，所有请求快速失败，全都走 fallback 逻辑。

附图：服务 A 中的业务（如业务1线程:10）调用服务 B、服务 C；当服务 C 响应超时（1000ms）触发熔断，请求转入「服务C的 fallback」快速返回。

### 32. 解决微服务雪崩问题的常见方案

课件《解决雪崩问题的常见方案有哪些？》（Spring Cloud / 微服务容错）。

- 请求限流：限制流量在服务可以处理的范围，避免因突发流量而故障
- 线程隔离：控制业务可用的线程数量，将故障隔离在一定范围
- 服务熔断：将异常比例过高的接口断开，拒绝所有请求，直接走 fallback
- 失败处理：定义 fallback 逻辑，让业务失败时不再抛出异常，而是返回默认数据或友好提示

### 33. 服务保护技术Sentinel与Hystrix对比

服务保护技术对比（Sentinel vs Hystrix）：

| 维度 | Sentinel | Hystrix |
| 线程隔离 | 信号量隔离 | 线程池隔离/信号量隔离 |
| 熔断策略 | 基于慢调用比例或异常比例 | 基于异常比率 |
| 限流 | 基于QPS，支持流量整形 | 有限的支持 |
| Fallback | 支持 | 支持 |
| 控制台 | 开箱即用，可配置规则、查看秒级监控、机器发现等 | 不完善 |
| 配置方式 | 基于控制台，重启后失效 | 基于注解或配置文件，永久生效 |

### 34. Sentinel簇点链路：以请求方式和路径区分资源

簇点链路（Sentinel）：

Restful 风格的 API 请求路径一般都相同，这会导致簇点资源名称重复。因此我们要修改配置，把请求方式+请求路径作为簇点资源名称：

\`\`\`
spring:
  cloud:
    sentinel:
      transport:
        dashboard: localhost:8090
      http-method-specify: true # 开启请求方式前缀
\`\`\`

通过开启 \`http-method-specify: true\`，将请求方式作为资源名前缀，避免同路径不同方法（GET/POST 等）的资源名冲突。

### 35. Feign Fallback：Sentinel整合与两种降级配置方式

Fallback

将FeignClient作为Sentinel的簇点资源：

\`\`\`
feign:
  sentinel:
    enabled: true
\`\`\`

开启后，Feign 调用会被 Sentinel 统计与保护（示意图：购物车服务中业务1线程:10、查询购物车线程:3，调用商品服务500ms，触发“查询商品 fallback”）。

FeignClient的Fallback有两种配置方式：

方式一：FallbackClass，无法对远程调用的异常做处理

方式二：FallbackFactory，可以对远程调用的异常做处理，通常都会选择这种

要点：通过 feign.sentinel.enabled=true 整合 Sentinel 实现 Feign 的熔断降级，推荐使用 FallbackFactory 以便获取并处理远程调用异常。

### 36. OpenFeign Fallback：服务降级实现

Fallback（OpenFeign 服务降级）：

步骤一：自定义类，实现 FallbackFactory，编写对某个 FeignClient 的 fallback 逻辑：

\`\`\`java
@Slf4j
public class UserClientFallbackFactory implements FallbackFactory<UserClient> {
    @Override
    public UserClient create(Throwable throwable) {
        // 创建UserClient接口实现类，实现其中的方法，编写失败降级的处理逻辑
        return new UserClient() {
            @Override
            public User findById(Long id) {
                // 记录异常信息，可以返回空或抛出异常
                log.error("查询用户失败", throwable);
                return null;
            }
        };
    }
}
\`\`\`

### 37. 服务熔断与断路器三种状态

服务熔断：熔断降级是解决雪崩问题的重要手段。思路是由断路器统计服务调用的异常比例、慢请求比例，如果超出阈值则会熔断该服务，即拦截访问该服务的一切请求；而当服务恢复时，断路器会放行访问该服务的请求。

断路器三种状态（状态机图）：

- Closed（关闭）：请求正常通过，success 时保持；达到失败阈值 → Open
- Open（打开）：快速失败，拦截一切请求；熔断时间结束 → Half-Open
- Half-Open（半开）：尝试放行一次请求；success → 关闭断路器（回到Closed）；fail → 打开断路器（回到Open）

### 38. 分布式事务产生场景说明

分布式事务

下单业务，前端请求首先进入订单服务，创建订单并写入数据库。然后订单服务调用购物车服务和库存服务：

购物车服务负责清理购物车信息

库存服务负责扣减商品库存

流程图：前端 → 订单服务（1.创建订单→DB）→ 购物车服务（2.清理购物车→DB）+ 库存服务（3.扣减商品库存→DB）。

要点：一个业务跨越多个服务、多个数据库，任一环节失败都会导致数据不一致，从而产生分布式事务问题。

### 39. 分布式事务概念：全局事务与分支事务

分布式事务：

在分布式系统中，如果一个业务需要多个服务合作完成，而且每一个服务都有事务，多个事务必须同时成功或失败，这样的事务就是分布式事务。其中的每个服务的事务就是一个分支事务。整个业务称为全局事务。

附图示例：下单业务——订单服务（√1.创建订单）→ 购物车服务（√2.清理购物车）→ 库存服务（×3.扣减商品库存失败），三个服务各自操作独立 DB，需要整体同时成功或失败。`},{key:`kb-f`,title:`部署与运维详解（45 条）`,summary:`Linux 常用命令、Nginx 反向代理、环境安装与 jar 部署，以及 Docker 镜像、容器与网络。`,cover:`部署运维`,tagIds:[8],content:`这一类共 45 个知识点。Linux 常用命令、Nginx 反向代理、环境安装与 jar 部署，以及 Docker 镜像、容器与网络。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## Linux与项目部署（33 个）

### 1. Nginx反向代理配置实现前后端联调

前后端联调测试（黑马课程）：通过Nginx反向代理解决跨域并转发请求。

Nginx/conf/nginx.conf 配置：

\`\`\`
server {
    listen 90;
    location ^~ /api/ {
        rewrite ^/api/(.*)$ /$1 break;
        proxy_pass http://localhost:8080;
    }
}
\`\`\`

请求流程：http://localhost:90/api/depts → Nginx → http://localhost:8080/depts → Tomcat(8080)。

说明：1. location：用于定义匹配路径匹配的规则。2. \`^~ /api/\`：表示精确匹配，即只匹配以/api/开头的路径。3. rewrite：该指令用于重匹配到的路径。4. proxy_pass：该指令用于代理转发，它将匹配到的请求转发给位于后端的指令服务器。

### 2. 前端项目打包部署及nginx常用命令

前端项目的打包部署：

打包：运行 \`build\` ---> \`dist\`

部署：将 dist 目录下的打包好的文件 ---> \`nginx/html\` 目录中

nginx 命令：

- 启动：\`nginx.exe\`
- 重载：\`nginx.exe -s reload\`
- 停止：\`nginx.exe -s stop\`

### 3. Linux命令格式与使用技巧

Linux命令初识：

命令格式：\`command [-options] [parameter]\`

说明：

- command：命令名
- [-options]：选项，可用来对命令进行控制，也可以省略（可选）
- [parameter]：参数，可以是零个、一个或多个（可选）

使用技巧：

Tab键自动补全

连续两次Tab键，给出操作提示

使用上下箭头快速调出曾经使用过的命令

使用clear命令或Ctrl+l快捷键实现清屏

### 4. Linux的ls命令用法选项

ls

作用：显示指定目录下的内容

语法：\`ls [-al] [dir]\`

选项：

- \`-a\`：显示所有文件及目录（. 开头的隐藏文件也会列出）
- \`-l\`：除文件名称外，同时将文件类型（d表示目录，-表示文件）、权限、拥有者、文件大小等信息详细列出
- 提示：由于我们使用ls命令时经常需要加入-l选项，所以Linux为 \`ls -l\` 命令提供了一种简写方式，即 \`ll\`

### 5. Linux cd命令切换工作目录用法详解

cd 命令：

- 作用：用于切换当前工作目录，即进入指定目录
- 语法：\`cd [dirName]\`
- 说明：\`.\` 表示目前所在的目录；\`..\` 表示目前目录位置的上级目录；\`~\` 表示用户的 home 目录

举例：

\`cd ..\` 切换到当前目录的上级目录

\`cd ~\` 切换到用户的 home 目录

\`cd /usr/local\` 切换到 /usr/local 目录

\`cd -\` 切换到上一次所在目录

### 6. Linux cat 命令：显示文件全部内容

课件《cat》。

- 作用：用于显示文件的所有内容
- 语法：\`cat [-n] fileName\`
- 说明：\`-n\` 由 1 开始对所有输出的行数编号
- 举例：\`cat /etc/profile\` —— 查看 /etc 目录下的 profile 文件内容

### 7. Linux more命令用法与操作说明

more

作用：以分页的形式显示文件内容

语法：\`more fileName\`

操作说明：

- 回车键：向下滚动一行
- 空格键：向下滚动一屏
- \`b\`：返回上一屏
- \`q\` 或 \`Ctrl+C\`：退出more
- 举例：\`more /etc/profile\` —— 以分页方式显示/etc目录下的profile文件内容

### 8. Linux head命令查看文件开头内容

head 命令：

- 作用：查看文件开头的内容
- 语法：\`head [-n] fileName\`
- 说明：\`-n\` 输出文件开头的 n 行内容

举例：

\`head 1.log\`：默认显示 1.log 文件开头的 10 行内容

\`head -20 1.log\`：显示 1.log 文件开头的 20 行内容

### 9. Linux tail命令：查看文件末尾内容

tail

作用：查看文件末尾的内容

语法：\`tail [-nf] fileName\`

说明：

\`-n\`：输出文件末尾的n行内容

\`-f\`：动态读取文件末尾内容并显示，通常用于日志文件的内容输出

举例：

- \`tail 1.log\`：默认显示1.log文件末尾10行的内容
- \`tail -20 1.log\`：显示1.log文件末尾20行的内容
- \`tail -f 1.log\`：动态读取1.log文件末尾内容并显示（实时刷新）

### 10. nginx负载均衡六种策略

- 后端环境搭建 - 前后端联调：nginx 负载均衡策略
- 轮询：默认方式
- weight：权重方式，默认为 1，权重越高，被分配的客户端请求就越多
- ip_hash：依据 ip 分配方式，这样每个访客可以固定访问一个后端服务
- least_conn：依据最少连接方式，把请求优先分配给连接数少的后端服务
- url_hash：依据 url 分配方式，这样相同的 url 会被分配到同一个后端服务
- fair：依据响应时间方式，响应时间短的服务将会被优先分配

### 11. Vue前端项目打包部署到Nginx步骤

前端项目的打包部署：

打包：运行 \`build\` ---> \`dist\`

部署：将 dist 目录下打包好的文件 ---> \`nginx/html\` 目录中

nginx 命令：

- 启动：\`nginx.exe\`
- 重载：\`nginx.exe -s reload\`
- 停止：\`nginx.exe -s stop\`

### 12. 前后端项目部署步骤：后端服务器+前端Vercel

部署步骤

【第一部分：部署后端 + 数据库】

需要一台有公网 IP 的服务器（阿里云/腾讯云/VPS），或使用免费平台 Render。

后端需要修改的配置 — 在 application.yml 中：

\`spring.datasource.url\`：改成云数据库地址（或用服务器本地 MySQL）

\`spring.datasource.password\`：改成实际密码

\`file.upload-dir\`：改成 Linux 路径如 /home/app/uploads，Windows 上才用 D:/uploads

部署命令：

\`\`\`bash
cd backend
mvn clean package -DskipTests
java -jar target/*.jar --spring.profiles.active=prod
\`\`\`

部署成功后，后端会运行在 \`http://你的服务器IP:8080\`。

【第二部分：部署前端到 Vercel（免费）】

把代码推到 GitHub：

\`\`\`
git add .
git commit -m "feat: 支持生产环境部署"
git push
\`\`\`

打开 vercel.com，用 GitHub 登录 → Add New Project → 选择你的仓库

关键步骤 — 配置构建参数：

Root Directory: frontend

Framework: Vite

Build Command: npm run build（自动识别）

Environment Variables — 添加：

\`VITE_API_BASE_URL = https://你的后端公网地址\`（比如 https://api.xxx.com 或 http://123.45.67.89:8080）

### 13. 部署前端到Vercel：构建参数与环境变量

部署前端到 Vercel（免费）：

把代码推到 GitHub：\`git add .\` / \`git commit -m "feat: 支持生产环境部署"\` / \`git push\`

打开 vercel.com，用 GitHub 登录 → Add New Project → 选择你的仓库

关键步骤 — 配置构建参数：

Root Directory: \`frontend\`

Framework: \`Vite\`

Build Command: \`npm run build\`（自动识别）

Environment Variables — 添加：\`VITE_API_BASE_URL = https://你的后端公网地址\`（比如 https://api.xxx.com 或 http://123.45.67.89:8080）

点击 Deploy，几分钟后你会得到一个类似 \`https://xxx.vercel.app\` 的链接

把链接分享给别人：部署完成后，别人只需要在浏览器打开 Vercel 生成的链接（如 https://my-blog.vercel.app），即可访问你的博客，无需安装任何软件。

代码改动汇总：\`.env.development\` 新建——本地开发配置（baseURL 为空，走 Vite 代理）；\`.env.production\` 新建——生产配置，部署前需填入后端公网地址；\`.env.example\` 新建——配置模板，给其他人参考；\`src/utils/request.js\` 修改——baseURL 改为从 \`import.meta.env.VITE_API_BASE_URL\` 读取。核心逻辑：同一个前端代码，本地跑时自动走 Vite 代理，部署到 Vercel 时自动指向公网后端，无需反复改代码。

### 14. JDK 21各平台下载地址列表

JDK 21.0.11 官方下载页面（Linux平台）：

Linux Arm 64 Compressed Archive：187.87 MB，https://download.oracle.com/java/21/archive/jdk-21.0.11_linux-aarch64_bin.tar.gz (sha256)

Linux Arm 64 RPM Package：187.59 MB，jdk-21.0.11_linux-aarch64_bin.rpm (sha256) (OL 9 GPG Key)

Linux x64 Compressed Archive：189.66 MB，jdk-21.0.11_linux-x64_bin.tar.gz (sha256)

Linux x64 Debian Package：161.43 MB，jdk-21.0.11_linux-x64_bin.deb (sha256)

Linux x64 RPM Package：189.35 MB，jdk-21.0.11_linux-x64_bin.rpm (sha256) (OL 9 GPG Key)

### 15. Linux目录结构及各目录作用

Linux目录结构

- bin：存放二进制可执行文件
- boot：存放系统引导时使用的各种文件
- dev：存放设备文件
- etc：存放系统配置文件
- home：存放系统用户的文件
- lib：存放程序运行所需的共享库和内核模块
- opt：额外安装的可选应用程序包所放置的位置
- root：超级用户目录
- sbin：存放二进制可执行文件，只有root用户才能访问
- tmp：存放临时文件
- usr：存放系统应用程序
- var：存放运行时需要改变数据的文件，例如日志文件

（目录树示意：根目录 / 下有 /bin、/usr、/sbin、/etc、/tmp、/lib、/var、/home、/opt 等，其中 /etc 下有 bin、local、src、rc.d，rc.d 下含 rc3.d、rc5.d、init.d。）

### 16. Linux中绝对路径与相对路径的区别

Linux 系统中的路径 \`/itheima\` 与 \`itheima\` 有区别吗？

有

\`/itheima\` 是绝对路径，是指根目录 \`/\` 下的 itheima 目录

\`itheima\` 是相对路径，是指当前目录下的 itheima 目录

### 17. Linux防火墙systemctl与firewall-cmd命令

防火墙操作（黑马Linux课程）：

- 查看防火墙状态：\`systemctl status firewalld\`、\`firewall-cmd --state\`
- 关闭防火墙：\`systemctl stop firewalld\`
- 开启防火墙：\`systemctl start firewalld\`
- 永久关闭防火墙：\`systemctl disable firewalld\`
- 开放指定端口：\`firewall-cmd --zone=public --add-port=8080/tcp --permanent\`
- 关闭指定端口：\`firewall-cmd --zone=public --remove-port=8080/tcp --permanent\`
- 立即生效：\`firewall-cmd --reload\`
- 查看开放的端口：\`firewall-cmd --zone=public --list-ports\`

注意：1. systemctl是管理Linux中服务的命令，可以对服务进行启动、停止、重启、查看状态等操作；2. firewall-cmd是Linux中专门用于控制防火墙的命令；3. 为了保证系统安全，生产服务器的防火墙不建议关闭。

### 18. Linux /usr目录结构（图形化查看）

Linux系统 \`/usr\` 目录内容截图（图形化文件管理器）：包含 bin、etc、games、include、lib、lib64、libexec、local、sbin、share、src、tmp 等文件夹，均为 root/root 用户组，权限多为 drwxr-xr-x（tmp 为 drwxrwxrwx）。属于Linux目录结构认知类截图，无文字讲解。

### 19. Linux安装MySQL步骤命令

安装MySQL（Linux）

准备工作：卸载Linux系统中自带的mysql/mariadb安装包，否则MySQL将安装失败

\`rpm -qa | grep mariadb\`

\`rpm -e --nodeps mariadb-libs-5.5.60-1.el7_5.x86_64\`

下载并上传mysql安装包：mysql-8.0.30-linux-glibc2.12-x86_64.tar.xz

解压安装包到当前目录，并将解压后的文件夹移动到 /usr/local 目录下，改名为 mysql

\`tar -xvf mysql-8.0.30-linux-glibc2.12-x86_64.tar.xz\`

配置环境变量（编辑/etc/profile，追加内容）：

\`export MYSQL_HOME=/usr/local/mysql\`

\`export PATH=$MYSQL_HOME/bin:$PATH\`

注册MySQL为系统服务：

\`cp /usr/local/mysql/support-files/mysql.server /etc/init.d/mysql\`

\`chkconfig --add mysql\`

### 20. Linux下安装MySQL初始化与配置步骤

安装 MySQL（Linux 环境）：

初始化数据库：

\`\`\`
groupadd mysql
useradd -r -g mysql -s /bin/false mysql
mysqld --initialize --user=mysql --basedir=/usr/local/mysql --datadir=/usr/local/mysql/data
\`\`\`

初始化完毕后，日志中会输出 mysql 的 root 用户的临时密码，记得复制记录下来。

启动服务登录 MySQL：

\`\`\`bash
systemctl start mysql
mysql -uroot -pxxxxx
\`\`\`

配置 MySQL 的 root 用户的密码，授权远程访问：

\`\`\`
ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY '1234';
CREATE USER 'root'@'%' IDENTIFIED BY '1234';
GRANT ALL PRIVILEGES ON *.* TO 'root'@'%';
FLUSH PRIVILEGES;
\`\`\`

### 21. MySQL Community Server 8.0.46 下载选项

Oracle 官网 MySQL Community Server 下载页面截图。

标题：MySQL Community Server 8.0.46

Select Version：8.0.46

Select Operating System：Linux - Generic

Select OS Version：All

提示：Generic Linux Minimal tarballs excludes debug binaries, and regular binaries are stripped

可下载包（均为 8.0.46，Linux - Generic glibc 2.28 压缩 TAR 包）：

(x86, 32-bit) Compressed TAR Archive：760.3M，文件名 mysql-8.0.46-linux-glibc2.28-i686.tar.xz

(x86, 64-bit) Compressed TAR Archive：851.2M，文件名 mysql-8.0.46-linux-glibc2.28-x86_64.tar.xz

(ARM, 64-bit) Compressed TAR Archive：839.3M，文件名 mysql-8.0.46-linux-glibc2.28-aarch64.tar.xz

(x86, 32-bit) Compressed TAR Archive Test Suite：425.1M，文件名 mysql-test-8.0.46-linux-glibc2.28-i686.tar.xz

（Linux 通用二进制包，可通过 tar 解压安装，无需源码编译）

### 22. MySQL 8.0.46 Linux版下载包清单

MySQL官网下载页面（Linux - Generic (glibc 2.17) 系列，版本均为 8.0.46），列出常见压缩包与体积：

(x86, 32-bit) Compressed TAR Archive：764.2M

(x86, 64-bit) Compressed TAR Archive：831.7M

(x86, 64-bit) Compressed TAR Archive Minimal Install：58.8M

(x86, 32-bit) Test Suite：424.9M

(x86, 64-bit) Test Suite：427.0M

(x86, 64-bit) Minimal Install Test Suite：385.7M

(x86, 32-bit) TAR：1251.9M

(x86, 64-bit) TAR：1323.6M

(x86, 64-bit) TAR Minimal Install：452.5M

每项附有 MD5 与 Signature。属于软件下载页面截图，非知识点讲解。

### 23. MySQL初始化命令行与启动日志

Linux 终端截图：执行 MySQL 初始化命令并查看日志。

命令：\`mysqld --initialize --user=mysql --basedir=/usr/local/mysql --datadir=/usr/local/mysql/data\`

启动日志关键信息：

\`\`\`
[System] [MY-013169] [Server] /usr/local/mysql/bin/mysqld (mysqld 8.0.46) initializing of server in progress as process 89619
[System] [MY-013576] [InnoDB] InnoDB initialization has started.
[System] [MY-013577] [InnoDB] InnoDB initialization has ended.
[Note] [MY-010454] [Server] A temporary password is generated for root@localhost: glYig.oQrIht
\`\`\`

说明：MySQL 8.0.46 初始化时会生成 root 用户的临时密码（本例为 \`glYig.oQrIht\`），首次登录需使用该临时密码。

### 24. 使用netstat查看3306端口监听状态

Linux 终端命令与输出（CentOS 7）：

\`\`\`
netstat -tunlp | grep 3306
\`\`\`

输出：

\`\`\`
(Not all processes could be identified, non-owned process info
will not be shown, you would have to be root to see it all.)
tcp6   0   0 :::3306    :::*    LISTEN
tcp6   0   0 :::33060   :::*    LISTEN
\`\`\`

知识点：使用 \`netstat -tunlp | grep 3306\` 可过滤查看3306端口（MySQL默认端口）的监听情况；输出显示 tcp6 的 3306 与 33060 端口处于 LISTEN 状态，说明 MySQL 服务已启动。非 root 用户运行时部分进程信息无法显示。

### 25. CentOS中mysql命令未找到的报错

Linux 终端报错截图：

\`\`\`
[centos7@localhost ~]$ mysql -uroot -p
bash: mysql: command not found...
[centos7@localhost ~]$
\`\`\`

在 CentOS7 上执行 \`mysql -uroot -p\` 时提示 \`bash: mysql: command not found\`，说明系统未安装 MySQL 客户端（或未将 mysql 命令加入环境变量）。属于 Linux 环境配置与命令排查类知识点。

### 26. 查询mysql.user中的用户与host

MySQL命令行截图：

\`\`\`sql
select user,host from mysql.user;
\`\`\`

查询结果4行：mysql.infoschema/localhost、mysql.session/localhost、mysql.sys/localhost、root/localhost。属于MySQL用户管理相关操作截图。

### 27. XShell远程连接配置（IP/端口/密码认证）

远程连接工具（XShell 类）的会话配置截图：主机名为 192.168.100.128，主机 IP 192.168.100.128，端口 22；认证方法选择「密码」，用户名 centos，输入密码。为连接 Linux 虚拟机的常规 SSH 配置，无代码类知识点。

### 28. Linux 查看网络接口信息命令输出解析

CentOS 服务器终端截图，执行查看网络接口命令（类似 \`ip a\` / \`ifconfig\`）的输出，主机名为 centos7，右侧标注了命令名（M...、Lin...、VN...、Ce...、连...等目录/提示）。

输出内容解析：

\`lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000\`：回环接口

\`link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00\`

\`inet 127.0.0.1/8 scope host lo\`（valid_lft forever）

\`inet6 ::1/128 scope host\`

\`ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000\`：物理网卡（UP 表示已启用）

\`link/ether 00:0c:29:23:b6:9a brd ff:ff:ff:ff:ff:ff\`

\`inet 192.168.100.130/24 brd 192.168.100.255 scope global noprefixroute dynamic ens33\`（valid_lft 1547sec）

\`inet6 fe80::3905:99c5:649f:6176/64 scope link noprefixroute\`

\`virbr0: <BROADCAST,MULTICAST> mtu 1500 qdisc noqueue state DOWN group default qlen 1000\`：虚拟网桥（DOWN）

\`link/ether 52:54:00:56:4f:1b brd ff:ff:ff:ff:ff:ff\`

\`virbr0-nic: <BROADCAST,MULTICAST> mtu 1500 qdisc pfifo_fast master virbr0 state DOWN group default qlen 1000\`

\`link/ether 52:54:00:56:4f:1b brd ff:ff:ff:ff:ff:ff\`

常识点：lo 为本地回环地址 127.0.0.1，ens33 为主机网卡（IPv4 192.168.100.130），virbr0 为 KVM/虚拟化生成的虚拟网桥且处于 DOWN 状态。

### 29. SSH首次连接主机密钥未注册的安全警告

安全警告弹窗（SSH/远程连接客户端）：

- 提示内容：主机 192.168.100.130 密钥未注册过。是否接受该密钥？
- 主机密钥指纹：\`SHA256:UU7CiyjwaS6BJ7st2Rs74weuiUPrmrt/TONGRblso3o\`
- 按钮：只接受本次 / 接受并保存 / 取消
- 说明：首次连接某主机时，客户端无法校验其主机密钥，会提示用户确认指纹；选择“接受并保存”后该密钥会写入 known_hosts，后续连接不再提示。

### 30. Nginx源码编译make报错及原因

Linux 终端报错截图：在 nginx-1.28.3 目录下执行 \`make\` 失败。

\`\`\`
[root@192 nginx-1.28.3]# make
make: *** 没有规则可以创建“default”需要的目标“build”。 停止。
[root@192 nginx-1.28.3]# make
make: *** 没有规则可以创建“default”需要的目标“build”。 停止。
\`\`\`

含义：make 找不到构建目标 build，通常说明未先执行 \`./configure\` 生成 Makefile，或 configure 未成功执行，导致缺少编译所需的构建规则。

### 31. Nginx的启动、停止与重新加载命令

nginx 启动、停止、重新加载操作？

- 启动：\`sbin/nginx\`
- 停止：\`sbin/nginx -s quit\`
- 重新加载：\`sbin/nginx -s reload\`
- 知识点：在 nginx 安装目录的 sbin 目录下，通过 \`nginx\` 启动，使用 \`-s quit\` 停止服务，使用 \`-s reload\` 平滑重新加载配置。

### 32. 后端项目部署：打包运行jar与nohup后台运行

后端项目部署：

执行 maven 的父工程中的 package 生命周期，对项目进行打包【打包之前，先连接上服务器数据库，先测试通过】。

在 linux 服务器的 /usr/local 目录下，创建一个目录 tlias-app，将 jar 包上传到服务器的 \`/usr/local/tlias-app\` 目录中。

然后在命令行执行命令，运行 jar 包：\`java -jar xxxxxx.jar\`

上述执行运行 jar 包之后，会占用前台窗口，窗口关闭服务也就停了。可以使用 nohup 指令，后台运行服务，执行指令：

\`\`\`
nohup java -jar xxxxxx.jar &> tlias.log &
\`\`\`

Linux 中的特殊符号：

\`|\`：管道符。将前面命令的输出，作为后面命令的输入。如：\`ps -ef | grep java\`

\`>\` 与 \`>>\`：重定向符号。将前面的文本内容，输出到后面的文件中（\`>\`：覆盖重定向，\`>>\`：追加重定向）。如：\`echo 'Hello Linux' > 1.log\`

### 33. VMware虚拟网络编辑器NAT配置

VMware Virtual Network Editor（虚拟网络编辑器）截图：

网卡列表：VMnet1（Host-only，Host Connection: Connected，DHCP Enabled，子网 192.168.153.0）；VMnet8（NAT，Connected，DHCP Enabled，子网 192.168.100.0）

VMnet Information 选中 NAT（shared host's IP address with VMs），勾选"Connect a host virtual adapter to this network"（VMware Network Adapter VMnet8）与"Use local DHCP service to distribute IP address to VMs"

Subnet IP: 192.168.100.0，Subnet mask: 255.255.255.0

修改网络配置需要管理员权限（Change Settings）。属于环境配置类截图。

## Docker与Redis（12 个）

### 3. Docker 镜像与容器的概念及架构关系

黑马程序员课件《镜像和容器》。

当我们利用 Docker 安装应用时，Docker 会自动搜索并下载应用镜像（image）。镜像不仅包含应用本身，还包含应用运行所需要的环境、配置、系统函数库。Docker 会在运行镜像时创建一个隔离环境，称为容器（container）。

镜像仓库：存储和管理镜像的平台，Docker 官方维护了一个公共仓库：Docker Hub。

架构关系（图）：Client 通过 \`docker run\` 请求 Docker Server（docker daemon 守护进程）；daemon 从镜像仓库（Docker Hub，含 MySQL、NGINX 等）拉取镜像；Server 内部由 images（镜像）创建出 Container（容器，如运行中的 MySQL 容器）。

### 4. docker run 部署MySQL命令逐项解读

命令解读：

\`\`\`bash
docker run -d \\
  --name mysql \\
  -p 3306:3306 \\
  -e TZ=Asia/Shanghai \\
  -e MYSQL_ROOT_PASSWORD=123 \\
  mysql
\`\`\`

- \`docker run\`：创建并运行一个容器；\`-d\` 是让容器在后台运行
- \`--name mysql\`：给容器起个名字，必须唯一
- \`-p 3306:3306\`：设置端口映射
- \`-e KEY=VALUE\`：是设置环境变量
- \`mysql\`：指定运行的镜像的名字

（客户端通过 \`jdbc:mysql://192.168.150.101:3306\` 连接容器映射出的 3306 端口）

### 5. Docker镜像命名规范（repository与tag）

镜像命名规范（Docker）：

镜像名称一般分两部分组成：\`[repository]:[tag]\`。

其中 repository 就是镜像名。

tag 是镜像的版本。

在没有指定 tag 时，默认是 latest，代表最新版本的镜像。

示例：\`mysql:5.7\`，其中 mysql 是 Repository（仓库名），5.7 是 Tag（版本标签）。

### 6. Docker镜像加速daemon.json配置方法

Docker配置镜像加速（命令行笔记）：

\`\`\`bash
# 删除旧配置
rm -f /etc/docker/daemon.json
# 复制内容
tee /etc/docker/daemon.json <<-'EOF'
{
  "registry-mirrors": [
    "http://hub-mirror.c.163.com",
    "https://mirrors.tuna.tsinghua.edu.cn",
    "http://mirrors.sohu.com",
    "https://ustc-edu-cn.mirror.aliyuncs.com",
    "https://ccr.ccs.tencentyun.com",
    "https://docker.m.daocloud.io",
    "https://docker.awsl9527.cn"
  ]
}
EOF
# 重新加载配置
systemctl daemon-reload
\`\`\`

### 7. Docker运行MySQL容器命令解读

命令解读（Docker）

\`\`\`bash
docker run -d \\
  --name mysql \\
  -p 3307:3306 \\
  -e TZ=Asia/Shanghai \\
  -e MYSQL_ROOT_PASSWORD=123 \\
  mysql:8
\`\`\`

- \`docker run\`：创建并运行一个容器，-d 是让容器在后台运行
- \`--name mysql\`：给容器起个名字，必须唯一
- \`-p 3307:3306\`：设置端口映射（宿主机3307 → 容器3306）
- \`-e KEY=VALUE\`：是设置环境变量
- \`mysql:8\`：指定运行的镜像的名字、版本

外部可通过 \`jdbc:mysql://192.168.100.128:3307\` 连接容器内mysql(3306)。

### 8. Docker网络管理常用命令一览

Docker网络（黑马课程）：加入自定义网络的容器才可以通过容器名互相访问，Docker的网络操作命令如下：

\`docker network create\`：创建一个网络

\`docker network ls\`：查看所有网络

\`docker network rm\`：删除指定网络

\`docker network prune\`：清除未使用的网络

\`docker network connect\`：使指定容器连接加入某网络

\`docker network disconnect\`：使指定容器连接离开某网络

\`docker network inspect\`：查看网络详细信息

### 9. Docker镜像、容器、镜像仓库概念

Docker基础概念：

什么是镜像？将应用所需的运行环境、配置文件、系统函数库等与应用一起打包得到的就是镜像。

什么是容器？为每个镜像的应用进程创建的隔离运行环境就是容器。

什么是镜像仓库？存储和管理镜像的平台就是镜像仓库；DockerHub是目前最大的镜像仓库，其中包含各种常见的应用镜像。

### 10. Docker 常见命令与镜像/容器操作关系图

黑马程序员课件《常见命令》。Docker 最常见的命令就是操作镜像、容器的命令，详见官方文档：https://docs.docker.com/

命令关系图：

DOCKERFILE 文件：通过 \`docker build\` 构建成本地镜像

本地镜像：

\`docker pull\` 从镜像仓库拉取镜像

\`docker push\` 推送本地镜像到镜像仓库

\`docker save\` / \`docker load\` 用于镜像的保存与导入（与本地 tar 文件之间）

\`docker images\` 查看本地镜像

\`docker rmi\` 删除本地镜像

容器：

\`docker run\` 由本地镜像创建并启动容器（运行中）

\`docker stop\` 停止容器（变为已停止）、\`docker start\` 再次启动

\`docker logs\` 查看容器日志

\`docker exec\` 进入容器执行命令

\`docker ps\` 查看运行中的容器

\`docker rm\` 删除容器

### 11. Docker数据卷常用操作命令

数据卷-操作命令

| 命令 | 说明 |
| \`docker volume create\` | 创建数据卷 |
| \`docker volume ls\` | 查看所有数据卷 |
| \`docker volume rm\` | 删除指定数据卷 |
| \`docker volume inspect\` | 查看某个数据卷的详情 |
| \`docker volume prune\` | 清除所有未使用的数据卷 |

### 12. Docker数据卷挂载：本地目录挂载命令与注意点

本地目录挂载（Docker，黑马程序员）：

命令：

\`\`\`bash
docker run -d --name 容器名 -p 宿主机端口:容器端口 -v 宿主机目录或文件:容器内目录或文件 镜像名
\`\`\`

注意：

本地目录必须以 \`/\` 或 \`./\` 开头，如果直接以名称开头，会被识别为数据卷而非本地目录。

\`-v mysql:/var/lib/mysql\` 会被识别为一个数据卷，数据卷叫 mysql。

\`-v ./mysql:/var/lib/mysql\` 会被识别为当前目录下的 mysql 目录。

### 13. Dockerfile构建镜像：docker build命令与参数

Dockerfile

编写好了Dockerfile之后，可以利用下面命令来构建镜像：

\`\`\`bash
docker build -t myImage:1.0 .
\`\`\`

\`-t\`：是给镜像起名，格式依然是 repository:tag 的格式，不指定tag时，默认为 latest

\`.\`：是指定Dockerfile所在目录，如果就在当前目录，则指定为 "."

### 14. Docker网络：bridge方式与docker0虚拟网桥

Docker 网络：默认情况下，所有容器都是以 bridge 方式连接到 Docker 的一个虚拟网桥上。

（示意图：宿主机内，mysql 容器 172.17.0.2、第二个容器 172.17.0.3、java应用 容器 172.17.0.4，各自通过 eth0 网卡连接到 docker0 虚拟网桥 \`172.17.0.1/16\`，网桥上对应 vethX/vethY/vethZ 虚拟网卡）`},{key:`kb-g`,title:`项目实战与 UI 详解（25 条）`,summary:`软件测试基础、健康类小程序 / App 的页面原型，以及少量 pandas 与算法示例。`,cover:`项目实战`,tagIds:[8],content:`这一类共 25 个知识点。软件测试基础、健康类小程序 / App 的页面原型，以及少量 pandas 与算法示例。

下面按原始文档顺序展开，每条先给结论与关键代码，再补充容易踩坑的细节。

## 项目UI与其他（25 个）

### 1. C++贪心/前缀和代码示例（排序后累加求和）

C++ 代码截图，体现贪心算法的思想：

\`\`\`
#include <bits/stdc++.h>
using namespace std;
int main(){
    int a[510] = {0};
    int r,n,s = 0;
    cin >> n >> r;
    for (int i=1; i<=n; i++){
        cin >> a[i];
    }
    sort(a+1, a+n+1);
    for (int i=1; i<=n; i++){
        if (i>=r+1){
            a[i] = a[i] + a[i-r];
        }
        s = s + a[i];
    }
    cout << s;
}
\`\`\`

思路：读入 n 个数与间隔 r，先排序，再对下标大于 r 的元素执行 \`a[i] += a[i-r]\`（类似带间隔的前缀和/贪心累积），最后累加输出 s。

### 2. 软件测试的四个阶段划分

- 测试：是一种用来促进鉴定软件的正确性、完整性、安全性和质量的过程。
- 阶段划分：单元测试、集成测试、系统测试、验收测试。
- 单元测试：对软件的基本组成单位进行测试，最小测试单位；目的：检验软件基本组成单位的正确性；测试人员：开发人员
- 集成测试：将已分别通过测试的单元，按设计要求组合成系统或子系统，再进行的测试；目的：检查单元之间的协作是否正确；测试人员：开发人员
- 系统测试：对已经集成好的软件系统进行彻底的测试；目的：验证软件系统的正确性、性能是否满足指定的要求；测试人员：测试人员
- 验收测试：交付测试，是针对用户需求、业务流程进行的正式的测试；目的：验证软件系统是否满足验收标准；测试人员：客户/需求方

### 3. 软件测试概念与测试方法分类

测试

- 测试：是一种用来促进鉴定软件的正确性、完整性、安全性和质量的过程。
- 阶段划分：单元测试、集成测试、系统测试、验收测试。
- 测试方法：白盒测试、黑盒测试 及 灰盒测试。
- 白盒：清楚软件内部结构、代码逻辑；用于验证代码、逻辑正确性。
- 黑盒：不清楚软件内部结构、代码逻辑；用于验证软件的功能、兼容性等方面。
- 灰盒：结合了白盒测试和黑盒测试的特点，既关注软件的内部结构又考虑外部表现（功能）。

### 4. 用药提醒小程序“快速帮助”医院列表页

一张移动端小程序界面截图（“快速帮助”页面，可能是用户项目参考或界面设计素材）：顶部有“医院/救护车/紧急联系”三个功能入口；筛选栏含综合、位置距离、医院等级、专科医院；列表展示附近医院：北京街社区卫生服务中心（步行276米·3分钟，卫生院）、六榕街社区卫生服务中心（步行311米·4分钟）、广州市越秀区中医医院（步行414米·5分钟，综合医院）、越秀区中西医结合医院（步行641米·8分钟）、光塔街社区卫生服务中心等，每项带“电话”和“路线”按钮。无编程知识点，属于项目UI截图。

### 5. 用药提醒小程序“添加药物”弹窗界面

一张移动端小程序界面截图（“智能用药提醒”应用的“添加药物”弹窗，项目UI截图）：表单字段包括：药物名称（必填，可从药物库选择）、用量（如：100mg、1片）、服用频率、服用时间（08:00）、服用时机（饭前服用/饭后服用单选）、持续天数（7）、提前提醒（5）、注意事项（可选）；底部有取消/确定按钮。无编程知识点，属于项目界面截图。

### 6. AI健康咨询小程序界面截图

手机截图（0:43），显示一个微信小程序「AI健康咨询」页面。健康顾问机器人发送欢迎语："您好！我是健康顾问，了解您的情况后我会给出建议。请描述您的症状或健康问题，我会尽力为您提供参考建议。提醒：本服务仅供参考，如有严重症状请及时就医。"页面底部有"本服务仅供健康参考，紧急情况请及时就医"提示和常见健康问题快捷入口（头痛应该怎么办？感冒了吃什么药？如何预防高血…）。属于应用界面展示截图，非编程知识点。

### 7. 健康类小程序社区页面原型（附近文章流）

一个医疗健康类小程序的 UI 原型截图（移动端页面）：顶部导航为「关注 / 发现 / 附近」三个 Tab，当前选中「附近」，页面以双列瀑布流卡片展示健康资讯文章，如「广州发现2例猴痘病例」「广州全市电影院等密闭娱乐场所暂停营业」「广州进入登革热高峰期」等，每张卡片包含封面图、标题、来源（网易健康）、日期和点赞数；底部 TabBar 包含：用药、健康、首页、社区、我的。属于项目 UI 原型/设计稿，无代码知识点。

### 8. 新闻截图：广州密闭娱乐场所暂停营业

这是一张手机新闻截图（网易/健康频道，非编程内容）。

标题：广州全市电影院等密闭娱乐场所暂停营业

来源：中国新闻网，2021-06-09 08:09

正文摘要：中新社广州 6 月 8 日电（记者 程景伟）8 日起，出于本轮新冠肺炎疫情防控需要，广州全市的电影院、剧院、歌舞娱乐场所（KTV）、上网服务场所等密闭娱乐场所暂停营业。记者当天走访获悉，位于广州北京路商圈的华影青宫电影城、飞扬影城、CGV 影城等多家影院均已停业，没有影片安排。

广州市文化广电旅游局最新发布的通知提出，该市中高风险地区及实施封闭、封控管理区域内的各类公共文化旅游场所全部停业。据悉，目前广州荔湾区白鹤洞街、中南街等两地为高风险地区，南沙区珠江街道嘉安花园等多地为中风险地区。

（内容与编程学习无关，如实记录）

### 9. App页面截图：家庭成员列表界面

截图为一款健康/医疗类App的“家庭成员”页面UI：顶部为搜索框（搜索昵称或手机号）与绿色“搜索”按钮；下方“我的家庭成员”卡片显示 1 人，成员为“张三（儿子，男）”。无编程知识点，非学习资料截图。

### 10. 智能用药提醒App首页界面结构

手机 App 界面截图：「智能用药提醒」首页（标语：科学用药，健康生活）。页面结构包括：

顶部绿色渐变 Banner，标题「智能用药提醒」。

- 数据统计卡片：今日已服 0、本周已服 0、药物总数 0、依从率 0%。
- 搜索框：搜索药物名称或备注。
- 三个功能入口按钮：扫码添加、手动添加、药物库。
- 空状态区域：暂无药物提醒，提示「点击上方按钮添加您的第一个药物提醒」。

属于移动端 UI/前端页面设计类截图。

### 11. 手机App“修改个人信息”页面UI截图

一张手机App截图，页面标题为“修改个人信息”（非编程知识内容）。

页面元素：

头像（圆形头像图片），下方提示“点击头像上传（必填）”

- 昵称：若谷
- 性别：男
- 出生年月：2006-07-01（19岁）
- 备注信息 *：无（输入框右下角计数 1/200）

底部蓝色“保存”按钮

属于移动端个人信息编辑页的界面设计参考。

### 12. 健康信息管理App界面：BMI计算与指标

手机 App「健康信息管理」界面截图：记录您的健康数据，关注身体状况。包含：

BMI 计算：身高 178 cm、体重 63 kg，BMI 结果 19.9（正常）。范围说明：偏瘦小于 18.5；正常 18.5-23.9；超重 24-27.9；肥胖 ≥28。

其他健康指标（选填）：血压 110 / 舒张压 mmHg、心率 120 次/分、血糖 5 mmol/L。

属于健康管理类 App 的 UI 界面截图，非编程知识点。

### 13. 小程序快速帮助页与紧急电话

小程序「快速帮助」页面截图：顶部有医院、救护车、紧急联系三个入口；列表展示附近医疗机构（北京街社区卫生服务中心、六格街社区卫生服务中心、广州市越秀区中医医院），含步行距离/时间，每个条目提供电话、路线按钮。底部弹出常用紧急电话：120 医疗急救、110 报警、119 火警、122 交通事故、取消。属于小程序UI/功能演示类截图。

### 14. 日程安排小程序日历界面截图

手机截图（17:22），显示一个微信小程序「日程安排」页面：2026年5月的月历视图（含农历与节气标记），选中5月26日；下方显示"今日日程（2项）"，包括步数卡片（7337 今日步数，需加油）和日程列表：07:00 每日锻炼（晨练30分钟，保持身体健康，待完成）、10:00 喝水提醒（记得喝水，保持身体水分，待完成）。属于应用界面展示截图，非编程知识点。

### 15. 健康类小程序睡眠分析页面原型

医疗健康类小程序的「睡眠分析」页面 UI 原型：顶部为返回按钮与标题，日期显示 5月26日（农历五月廿六）；提供「日 / 周 / 月 / 年」切换 Tab，当前为「日」，日期为 2026/5/26；中部展示睡眠得分 78，附文案「比80%的用户睡得香」；底部卡片显示总睡眠时长 7小时42分钟，并分类统计：深睡眠 2小时48分钟、浅睡眠 4小时12分钟、快速眼动 0小时21分钟、清醒 0小时21分钟。属于项目 UI 原型/设计稿。

### 16. App页面截图：个人中心“我的”页面

截图为一款健康类App的“我的”页面UI：用户信息（若谷，男·26岁）；备注信息（头孢过敏）；功能入口依次为 健康信息、健康历史、用药管理、快速帮助、紧急联系人、家庭成员、健康评估、设置；底部导航为 用药、健康、首页、社区、我的。无编程知识点，非学习资料截图。

### 17. 家庭成员管理页面UI（添加与列表）

手机 App 界面截图：「家庭成员」页面。页面结构包括：

添加家庭成员表单：提示「输入对方账号用户名或手机号，再填写你们的关系」；输入框「请输入对方用户名或手机号」「请输入关系，如父亲/母亲/配偶」；按钮「添加家庭成员」。

成员列表：

李爸爸（父亲·男，出生日期：1972-05-18），操作：查看 / 删除。

李妈妈（儿子·女，出生日期：1975-08-09），操作：查看 / 删除。

属于移动端 UI/前端页面设计类截图。

### 18. 手机App健康管理首页UI截图

一张手机App健康管理类首页截图（非编程知识内容）。

页面元素：

顶部问候语“下午好！good afternoon!”

用药提醒卡片：布洛芬 200mg，08:00 每日提醒，标签“明日提醒”、按钮“药品+”

健康指标（更新于 15:30）：

心率 71 BPM（最低60 BPM，最高87 BPM）

高压 109 mmHg、低压 81 mmHg

血糖（餐前空腹）5.9 mmol/L

AI健康助手（智能问诊）

健康体检：下次体检日期 6月22日（暂不可预约）

底部导航栏：用药、健康、首页、社区、我的

属于移动端健康管理App的界面设计参考。

### 19. 智能用药提醒App界面：用药管理

手机 App「智能用药提醒」界面截图：科学用药，健康生活。包含：

- 统计：今日已服 0、本周已服 0、药物总数 1、依从率 0%
- 搜索框：搜索药物名称或备注
- 操作按钮：扫码添加、手动添加、药物库
- 批量操作：全部启用、全部禁用、同步日程
- 药物卡片：布洛芬（启用中）200mg，每日1次 08:00，饭后服用，持续7天，右侧开关已开启
- 底部导航：编辑、历史、[打卡]药打印、已服用。

属于健康管理类 App 的 UI 界面截图，非编程知识点。

### 20. 小程序智能用药提醒界面演示

小程序「智能用药提醒」页面截图：主题标语「科学用药,健康生活」；统计栏显示今日已服0、本周已服0、药物总数1、依从率0%；有搜索药物名称或备注的搜索框；弹窗「常用药物库」列出常用药物：维生素C（保健，推荐用量100mg）、阿莫西林（抗生素，推荐用量500mg）、感冒灵（感冒，推荐用量1片）。属于小程序UI/功能演示类截图。

### 21. 快速帮助医院列表小程序截图

手机截图（16:52），显示一个微信小程序「快速帮助」页面：顶部三个功能入口（医院、救护车、紧急联系），下方为附近医院列表，可按综合/位置距离/医院等级/专科医院筛选，列表含北京市街社区卫生服务中心（步行276米·3分钟）、六榕街社区卫生服务中心、广州市越秀区中医医院等，每项带电话和路线按钮。属于应用界面展示截图，非编程知识点。

### 22. 健康类小程序快速帮助页面原型（紧急电话）

医疗健康类小程序的「快速帮助」页面 UI 原型：顶部三个功能入口——医院、救护车、紧急联系（当前选中）；下方「紧急联系人」卡片（点击电话按钮可直接拨打），示例联系人「孙（父亲）11122223333」；再下方「官方紧急号码」列表：120 医疗急救（全国统一急救电话）、110 报警（紧急求助与治安报警）、119 火警（火灾与抢险救援）、122 交通事故（道路交通事故报警），每项均带拨打电话按钮。属于项目 UI 原型/设计稿。

### 23. 「AI 健康咨询」聊天记录：头痛用药建议

这是一张手机端「AI 健康咨询」聊天界面截图（非编程内容）。

健康顾问：您好！我是健康顾问，了解您的情况后我会给出建议。请描述您的症状或健康问题，我会尽力为您提供参考建议。⚠️ 提醒：本服务仅供参考，如有严重症状请及时就医。

用户（我）：头痛应该怎么办？（2026-05-29 16:56）

健康顾问：根据您备注的「头孢过敏」信息，结合头痛问题，我为您提供以下建议：

- **优先排查过敏关联**：头孢过敏可能引发全身性反应，若头痛伴随皮疹、呼吸困难或面部肿胀，请立即就医。
- **谨慎用药**：避免自行服用含头孢或青霉素的止痛药（如某些复方感冒药），可短期用布洛芬等非抗生素类止（痛药）。
- 底部提示：本服务仅供健康参考，紧急情况请及时就医。

（内容与编程学习无关，如实记录）

### 24. App页面截图：添加家庭成员界面

截图为一款健康类App的“家庭成员”添加页面UI：上方“添加家庭成员”表单（输入对方账号用户名或手机号、输入关系如父亲/母亲/配偶、绿色“添加家庭成员”按钮）；下方“成员列表”包含李爸爸（父亲·男，出生日期 1972-05-18）与李妈妈（女，出生日期 1975-08-09），每条含“查看/删除”按钮。无编程知识点，非学习资料截图。

### 25. pandas读取Excel分组合并透视分析

pandas数据分析代码：

\`\`\`
import pandas as pd

def func1():
    df1 = pd.read_excel('./data/附件1.xlsx')
    df2 = pd.read_excel('./data/销售单.xlsx')

    group_by = df2.groupby('单品编码')['销量(千克)'].agg('mean')
    print(group_by)
    group_by.to_excel('group_by_res.xlsx')

    merge_res = pd.merge(df1, group_by, on='单品编码', how='left')
    print(merge_res)

    total_res = merge_res.pivot_table(index='单品名称', columns='分类名称', values='销量(千克)')
    print(total_res)

if __name__ == '__main__':
    func1()
\`\`\`

流程：读取Excel → groupby分组聚合求销量均值 → 导出Excel → merge左连接合并 → pivot_table透视表（单品名称为行、分类名称为列）。`}],$i=`blog-frontend-db-v1`,ea=13,ta=[`knowledge-base`,`knowledge-detail`],na=e=>`2026-11-19 ${String(20-e).padStart(2,`0`)}:00:00`,ra=e=>JSON.parse(JSON.stringify(e)),ia=e=>String(e).padStart(2,`0`),aa={1:[`Vue3 博客`,`#38bdf8`,`#a78bfa`],2:[`Spring Boot`,`#0ea5e9`,`#2563eb`],3:[`Redis 缓存`,`#f43f5e`,`#f59e0b`],4:[`Obsidian`,`#8b5cf6`,`#ec4899`],5:[`时间管理`,`#14b8a6`,`#0ea5e9`]};function X(){let e=new Date;return`${e.getFullYear()}-${ia(e.getMonth()+1)}-${ia(e.getDate())} ${ia(e.getHours())}:${ia(e.getMinutes())}:${ia(e.getSeconds())}`}function oa(e){let t=aa[e];return t?Yi(...t):``}function sa(){let e=[{id:1,username:`admin`,nickname:`博主`,email:`admin@example.com`,avatar:``,role:`ADMIN`,createTime:`2025-01-01 08:00:00`},{id:2,username:`ruogu`,nickname:`若谷`,email:`ruogu@example.com`,avatar:``,role:`USER`,createTime:`2025-03-12 10:20:00`}],t=[{id:1,name:`技术笔记`,description:`前端、后端与工具链的学习笔记`,createTime:`2025-02-01 09:00:00`},{id:4,name:`生活随笔`,description:`一些不那么技术化的记录`,createTime:`2025-02-01 09:15:00`}],n=[{id:1,name:`Vue3`,createTime:`2025-02-02 09:00:00`},{id:2,name:`Vite`,createTime:`2025-02-02 09:00:00`},{id:3,name:`JavaScript`,createTime:`2025-02-02 09:00:00`},{id:4,name:`Spring Boot`,createTime:`2025-02-02 09:00:00`},{id:5,name:`Redis`,createTime:`2025-02-02 09:00:00`},{id:6,name:`效率`,createTime:`2025-02-02 09:00:00`},{id:7,name:`随笔`,createTime:`2025-02-02 09:00:00`},{id:8,name:`知识点总结`,createTime:`2025-02-02 09:00:00`}],r=[{id:1,title:`用 Vue3 搭一个真正好用的博客前台`,summary:`从路由、状态管理到阅读体验，记录一次博客前台的完整改造过程。`,coverImage:oa(1),content:[`## 为什么要重写前台`,``,`旧页面的交互比较零散：搜索、分页、评论各自维护状态，改一处容易牵一发动全身。这次把前台收拢成 **Vue3 + Pinia + Element Plus** 的一套结构。`,``,`### 目录划分`,``,"- `api/`：只负责请求，页面不直接碰请求库","- `store/`：跨页面共享的分类与标签","- `views/`：页面级组件，布局交给 `layouts/`",``,`### 一个小的体验优化`,``,`文章卡片加了阅读进度条和返回顶部，代码不多，但读长文时舒服很多。`,``,"```js",`const progress = computed(() => {`,`  const total = document.documentElement.scrollHeight - window.innerHeight`,`  return total > 0 ? Math.min((window.scrollY / total) * 100, 100) : 0`,`})`,"```",``,`> 细节决定一个博客是不是“自己愿意天天打开”的样子。`].join(`
`),categoryId:1,userId:1,status:1,viewCount:128,createTime:`2026-11-18 10:30:00`,updateTime:`2026-11-19 15:20:00`,tagIds:[1,2,3]},{id:2,title:`Spring Boot 3 里我最常用的几个工程实践`,summary:`统一响应、参数校验、AOP 日志，这些小约定能省掉大量重复代码。`,coverImage:oa(2),content:[`## 约定比技巧更重要`,``,`项目一大，最怕的是每个人写法都不一样。我的做法是把下面几件事做成团队约定：`,``,"1. 所有接口统一返回 `code / message / data`",`2. DTO 负责入参校验，Entity 不直接暴露给前端`,`3. 操作日志用注解 + AOP，别散落在业务代码里`,``,`### 统一响应结构`,``,"```java",`public class Result {`,`    private Integer code;`,`    private String message;`,`    private Object data;`,`}`,"```",``,`简单，但前后端联调效率提升非常明显。`].join(`
`),categoryId:1,userId:1,status:1,viewCount:86,createTime:`2026-11-12 14:10:00`,updateTime:`2026-11-12 14:10:00`,tagIds:[4]},{id:3,title:`Redis 缓存设计的几个坑，我踩过一遍`,summary:`缓存穿透、击穿、雪崩，以及一个最容易忽略的过期时间问题。`,coverImage:oa(3),content:[`## 三个老问题`,``,`**穿透**：查询一个根本不存在的数据，请求每次都打到数据库。`,``,`**击穿**：热点 key 突然过期，瞬间大量请求同时回源。`,``,`**雪崩**：大批 key 在同一时刻过期，数据库压力陡增。`,``,`### 我的处理顺序`,``,`- 先加空值缓存和布隆过滤器`,`- 热点数据加锁重建，或者逻辑过期`,`- 过期时间加随机抖动，避免扎堆`,``,`> 缓存不是银弹。先确认热点在哪，再决定要不要加缓存。`].join(`
`),categoryId:1,userId:2,status:1,viewCount:203,createTime:`2026-11-05 09:45:00`,updateTime:`2026-11-06 11:00:00`,tagIds:[5]},{id:4,title:`把 Obsidian 变成第二大脑：我的插件组合`,summary:`Templater、Dataview、QuickAdd 和 Git 插件，是如何配合工作的。`,coverImage:oa(4),content:[`## 笔记库的结构`,``,"我把 vault 分成 `inbox / notes / projects / archive` 四个目录，所有新内容先落在 inbox。",``,`### 四个主力插件`,``,`| 插件 | 作用 |`,`| --- | --- |`,`| Templater | 新建笔记时自动填元数据 |`,`| Dataview | 按标签生成动态索引 |`,`| QuickAdd | 一键记录灵感 |`,`| Obsidian Git | 定时提交，留个历史 |`,``,`工具够用就好，别把整理工具本身变成新的负担。`].join(`
`),categoryId:1,userId:2,status:1,viewCount:67,createTime:`2026-10-28 20:15:00`,updateTime:`2026-10-28 20:15:00`,tagIds:[6]},{id:5,title:`写给自己的时间管理小抄`,summary:`不追求把每一天塞满，只希望重要的事能稳定推进。`,coverImage:oa(5),content:[`## 三条够用的原则`,``,`1. 每天只挑一件“最重要的事”`,`2. 把大任务拆成 25 分钟能开始的小动作`,`3. 晚上花五分钟写明天第一步做什么`,``,`剩下的，交给节奏而不是意志力。`].join(`
`),categoryId:4,userId:1,status:1,viewCount:42,createTime:`2026-10-16 21:05:00`,updateTime:`2026-10-16 21:05:00`,tagIds:[7]},{id:6,title:`Draft：一篇还没想好的文章`,summary:`这是草稿，只会出现在管理后台。`,coverImage:``,content:`先记个标题，内容以后再补。`,categoryId:1,userId:1,status:0,viewCount:0,createTime:`2026-11-25 16:40:00`,updateTime:`2026-11-25 16:40:00`,tagIds:[3]}];return Zi.forEach((e,t)=>{let n=100+t,i=`2026-11-${String(20+t).padStart(2,`0`)} 09:00:00`;r.push({id:n,title:e.title,summary:e.summary,coverImage:Y({id:n,title:e.title}),content:e.content,categoryId:1,userId:1,status:1,viewCount:0,createTime:i,updateTime:i,tagIds:e.tagIds,source:`springboot-doc`})}),Qi.forEach((e,t)=>{let n=200+t,i=na(t);r.push({id:n,title:e.title,summary:e.summary,coverImage:Y({id:n,title:e.cover||e.title}),content:e.content,categoryId:1,userId:1,status:1,viewCount:0,createTime:i,updateTime:i,tagIds:e.tagIds,kbKey:e.key,source:`knowledge-detail`})}),{version:ea,users:e,categories:t,tags:n,articles:r,comments:[{id:1,articleId:1,userId:2,content:`目录划分这段很实用，我也准备把 api 层单独收拢一下。`,parentId:null,createTime:`2026-11-19 09:12:00`},{id:2,articleId:1,userId:1,content:`阅读进度条确实是小成本大收益，感谢反馈！`,parentId:1,createTime:`2026-11-19 09:30:00`},{id:3,articleId:3,userId:1,content:`“先确认热点在哪”这句值得贴在工位上。`,parentId:null,createTime:`2026-11-07 13:20:00`}]}}function ca(){try{let e=localStorage.getItem($i);if(e){let t=JSON.parse(e);if([`users`,`categories`,`tags`,`articles`,`comments`].forEach(e=>{Array.isArray(t[e])||(t[e]=[])}),Number(t.version)<ea){t.articles.forEach(e=>{let t=oa(e.id);t&&String(e.coverImage||``).startsWith(`data:image/svg+xml`)?e.coverImage=t:Xi(e.coverImage)||(e.coverImage=t||Y(e))});let e=t.categories.find(e=>Number(e.id)===1)||t.categories.find(e=>e.name===`技术笔记`);e||(e={id:Z(t.categories),name:`技术笔记`,description:`前端、后端与工具链的学习笔记`,createTime:X()},t.categories.push(e)),e.name=`技术笔记`;let n=t.articles.find(e=>e.title===`写给自己的时间管理小抄`||Number(e.id)===5);t.articles.forEach(t=>{t!==n&&(t.categoryId=e.id)});let r=t.categories.find(e=>e.name===`生活随笔`);r||(r={id:Z(t.categories),name:`生活随笔`,description:`一些不那么技术化的记录`,createTime:X()},t.categories.push(r)),n&&(n.categoryId=r.id),t.categories=t.categories.filter(e=>![`前端开发`,`Java 后端`,`效率工具`].includes(e.name)||t.articles.some(t=>Number(t.categoryId)===Number(e.id)));let i=t.tags.find(e=>e.name===`Spring Boot`);i||(i={id:Z(t.tags),name:`Spring Boot`,createTime:X()},t.tags.push(i));let a=Zi[0];if(a){let e=t.articles.filter(e=>e.source===`springboot-doc`||e.source===`springboot-doc-merged`).sort((e,t)=>Number(e.id)-Number(t.id)),n=[`一`,`二`,`三`,`四`,`五`,`六`,`七`,`八`],r;r=e.length===0?[a.content]:e.length===1?[String(e[0].content||``).replace(/^# .*\n+/,``)]:e.map((e,t)=>`## ${n[t]||t+1}、${e.title}\n\n${String(e.content||``).replace(/^## (\d+\.)/gm,`### $1`)}`);let o=r.join(`

`),s=e[0];t.articles=t.articles.filter(e=>e.source!==`springboot-doc`&&e.source!==`springboot-doc-merged`);let c=s?Number(s.id):Z(t.articles);t.articles.push({id:c,title:a.title,summary:a.summary,coverImage:s&&Xi(s.coverImage)?s.coverImage:Y({id:c,title:a.title}),content:o,categoryId:s?s.categoryId:1,userId:s?s.userId:1,status:s?s.status:1,viewCount:s?s.viewCount:0,createTime:s?s.createTime:X(),updateTime:X(),tagIds:[i.id],source:`springboot-doc`})}let o=[`IOC/DI`,`AOP`,`事务管理`,`自动配置`];t.tags=t.tags.filter(e=>o.includes(e.name)?t.articles.some(t=>(t.tagIds||[]).map(Number).includes(Number(e.id))):!0),t.articles.forEach(e=>{if(e.source!==`springboot-doc`)return;let t=`# ${e.title}`;String(e.content||``).startsWith(t)&&(e.content=String(e.content).slice(t.length).replace(/^\s+/,``))}),t.articles.forEach(e=>{if(e.source!==`springboot-doc`)return;let t=`# ${e.title}`.trim();e.content=String(e.content||``).split(`
`).filter(e=>{let n=e.trim();return n!==t&&!n.startsWith(`> 来源：《04-SpringBoot核心.docx》`)}).join(`
`).replace(/^\s+/,``)});let s=t.tags.find(e=>e.name===`知识点总结`);s||(s={id:Z(t.tags),name:`知识点总结`,createTime:X()},t.tags.push(s));let c=new Map;t.articles.forEach(e=>{ta.includes(e.source)&&e.kbKey&&c.set(e.kbKey,e)});let l=new Set(Qi.map(e=>e.key));t.articles=t.articles.filter(e=>!ta.includes(e.source)||l.has(e.kbKey)),Qi.forEach((e,n)=>{let r=c.get(e.key);if(r){r.title=e.title,r.summary=e.summary,r.content=e.content,r.tagIds=[s.id],r.coverImage=Y({id:r.id,title:e.cover||e.title}),r.createTime=na(n),r.updateTime=X();return}let i=Z(t.articles);t.articles.push({id:i,title:e.title,summary:e.summary,coverImage:Y({id:i,title:e.cover||e.title}),content:e.content,categoryId:1,userId:1,status:1,viewCount:0,createTime:na(n),updateTime:X(),tagIds:[s.id],kbKey:e.key,source:`knowledge-detail`})}),t.version=ea;try{localStorage.setItem($i,JSON.stringify(t))}catch(e){console.warn(`[localDb] 迁移本地数据失败`,e)}}return t}}catch(e){console.warn(`[localDb] 读取本地数据失败，将重建演示数据`,e)}let e=sa();try{localStorage.setItem($i,JSON.stringify(e))}catch(e){console.warn(`[localDb] 初始化演示数据失败`,e)}return e}function la(e){try{return localStorage.setItem($i,JSON.stringify(e)),!0}catch(e){return console.warn(`[localDb] 保存失败，可能是本地存储空间不足`,e),!1}}function Z(e){return e.reduce((e,t)=>Math.max(e,Number(t.id)||0),0)+1}function ua(e,t,{withContent:n=!0}={}){let r=t.users.find(t=>t.id===e.userId),i=t.categories.find(t=>t.id===e.categoryId);return{...ra(e),content:n?e.content:null,categoryName:i?i.name:``,nickname:r?r.nickname:``,username:r?r.username:``,tags:(e.tagIds||[]).map(e=>t.tags.find(t=>t.id===Number(e))).filter(Boolean).map(ra),commentCount:t.comments.filter(t=>t.articleId===e.id).length}}function da(e,t){return ra(t===`categories`?e.categories:e.tags).map(n=>({...n,articleCount:e.articles.filter(e=>e.status===1?t===`categories`?e.categoryId===n.id:(e.tagIds||[]).map(Number).includes(n.id):!1).length}))}var fa=(e=null,t=`success`)=>({data:{code:200,message:t,data:e}}),Q=(e,t=500)=>({data:{code:t,message:e,data:null}}),pa=()=>new Promise(e=>setTimeout(e,60)),$=e=>Number(e),ma=e=>JSON.parse(JSON.stringify(e));function ha(e,t={}){let n=Math.max(1,$(t.page)||1),r=Math.max(1,$(t.size)||10),i=(n-1)*r;return{rows:e.slice(i,i+r),total:e.length,page:n,size:r}}function ga(e){return[...e].sort((e,t)=>String(t.createTime).localeCompare(String(e.createTime)))}function _a(e,t,n){if(e===`/api/articles`){let e=(t.keyword||``).trim().toLowerCase(),r=n.articles.filter(e=>e.status===1);t.categoryId&&(r=r.filter(e=>$(e.categoryId)===$(t.categoryId))),t.tagId&&(r=r.filter(e=>(e.tagIds||[]).map($).includes($(t.tagId)))),e&&(r=r.filter(t=>(t.title||``).toLowerCase().includes(e)||(t.summary||``).toLowerCase().includes(e)));let i=ha(ga(r),t);return fa({...i,rows:i.rows.map(e=>ua(e,n,{withContent:!1}))})}let r=e.match(/^\/api\/articles\/(\d+)$/);if(r){let e=$(r[1]),t=n.articles.find(t=>$(t.id)===e&&t.status===1);return t?(t.viewCount=$(t.viewCount)+1,la(n)?fa(ua(t,n)):Q(`本地存储空间不足，保存阅读量失败`)):Q(`文章不存在`)}if(r=e.match(/^\/api\/articles\/(\d+)\/comments$/),r){let e=$(r[1]);return fa(n.comments.filter(t=>$(t.articleId)===e).sort((e,t)=>String(t.createTime).localeCompare(String(e.createTime))).map(e=>{let t=n.users.find(t=>t.id===e.userId);return{...ma(e),nickname:t?t.nickname:`游客`,username:t?t.username:`guest`}}))}return e===`/api/categories`?fa(da(n,`categories`)):e===`/api/tags`?fa(da(n,`tags`)):Q(`未实现的本地接口: GET ${e}`,404)}function va(e,t,n){let r=e.match(/^\/api\/articles\/(\d+)\/comments$/);if(r){let e=n.articles.find(e=>$(e.id)===$(r[1]));if(!e)return Q(`文章不存在`);if(!t.content||!t.content.trim())return Q(`评论内容不能为空`);let i={id:Z(n.comments),articleId:$(e.id),userId:0,content:t.content.trim(),parentId:t.parentId?$(t.parentId):null,createTime:X()};return n.comments.push(i),la(n)?fa(i,`评论成功`):Q(`本地存储空间不足，评论保存失败`)}return Q(`未实现的本地接口: POST ${e}`,404)}async function ya(e,t,n={}){let r=ca(),i;return i=e===`get`?_a(t,n.params||{},r):e===`post`?va(t,n.data||{},r):Q(`不支持的请求方法: ${e}`,405),await pa(),i}var ba={get:(e,t)=>ya(`get`,e,t),post:(e,t,n)=>ya(`post`,e,t,n)};function xa(e){return ba.get(`/api/articles`,{params:e})}function Sa(e){return ba.get(`/api/articles/${e}`)}var Ca={class:`py-14 md:py-20`,id:`articles`},wa={class:`flex items-end justify-between gap-4 mb-6 md:mb-10`},Ta={class:`text-2xl md:text-3xl font-bold dark:text-white`},Ea={class:`text-xs md:text-sm text-gray-500 dark:text-gray-400 shrink-0`},Da={key:0,class:`text-sm text-gray-500 dark:text-gray-400`},Oa={key:1,class:`text-sm text-red-500`},ka={class:`w-full md:w-48 h-32 shrink-0 overflow-hidden rounded-2xl bg-slate-200/60 dark:bg-gray-700/60`},Aa=[`src`,`alt`],ja={key:1,class:`w-full h-full flex items-center justify-center text-2xl font-bold text-white/70 bg-gradient-to-br from-blue-500 to-violet-500`},Ma={class:`flex-1 min-w-0`},Na={class:`flex items-center gap-2 mb-2`},Pa={key:0,class:`text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300`},Fa={class:`text-xs text-gray-400`},Ia={class:`text-lg md:text-xl font-bold dark:text-white mb-2 line-clamp-2`},La={class:`text-gray-500 dark:text-gray-400 line-clamp-2 text-sm`},Ra={key:0,class:`mt-10 md:mt-12 text-center`},za={__name:`ArticleSection`,props:{limit:{type:Number,default:0},heading:{type:String,default:`我的文章`}},setup(e){let t=e,n=h([]),r=h(!0),i=h(``),a=w(()=>t.limit>0?n.value.slice(0,t.limit):n.value),o=w(()=>t.limit>0&&n.value.length>t.limit);function s(e){return e?e.replace(`T`,` `).substring(0,10):``}return ye(async()=>{try{let e=await xa({page:1,size:100});e.data.code===200?n.value=e.data.data.rows:i.value=e.data.message}catch(e){i.value=e instanceof Error?e.message:`未知错误`}finally{r.value=!1}}),(t,c)=>{let l=ee(`router-link`);return v(),k(`section`,Ca,[A(`div`,wa,[A(`h2`,Ta,E(e.heading),1),A(`span`,Ea,E(n.value.length)+` 篇 · 知识点持续更新 `,1)]),r.value?(v(),k(`div`,Da,`正在加载文章...`)):i.value?(v(),k(`div`,Oa,`文章加载失败：`+E(i.value),1)):(v(),k(j,{key:2},[D(Tt,{name:`article-list`,tag:`div`,class:`grid grid-cols-1 gap-4 md:gap-6`},{default:O(()=>[(v(!0),k(j,null,_e(a.value,e=>(v(),M(l,{key:e.id,to:`/article/${e.id}`,class:`flex flex-col md:flex-row gap-4 md:gap-6 p-4 md:p-6 bg-white/40 dark:bg-gray-800/40 backdrop-blur-md rounded-2xl md:rounded-[2.5rem] border border-white/20 hover:bg-white/60 dark:hover:bg-gray-700/50 transition-all group`},{default:O(()=>[A(`div`,ka,[e.coverImage?(v(),k(`img`,{key:0,src:e.coverImage,alt:e.title,class:`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105`},null,8,Aa)):(v(),k(`div`,ja,E(e.title.slice(0,1)),1))]),A(`div`,Ma,[A(`div`,Na,[e.categoryName?(v(),k(`span`,Pa,E(e.categoryName),1)):re(``,!0),A(`span`,Fa,E(s(e.createTime)),1)]),A(`h3`,Ia,E(e.title),1),A(`p`,La,E(e.summary||`暂无摘要`),1),c[0]||(c[0]=A(`p`,{class:`mt-4 text-blue-500 font-medium text-sm md:text-base`},`阅读全文 →`,-1))])]),_:2},1032,[`to`]))),128))]),_:1}),o.value?(v(),k(`div`,Ra,[D(l,{to:`/articles`,class:`inline-block px-8 md:px-12 py-3 md:py-4 rounded-full bg-white dark:bg-black text-black dark:text-white font-bold shadow-lg hover:scale-105 transition-transform border border-gray-200 dark:border-gray-700`},{default:O(()=>[ie(` 查看全部 `+E(n.value.length)+` 篇 → `,1)]),_:1})])):re(``,!0)],64))])}}},Ba={class:`relative`},Va={__name:`HomePage`,setup(e){return(e,t)=>(v(),k(`div`,Ba,[D(xi),D(Wi),D(za,{limit:3})]))}},Ha=`modulepreload`,Ua=function(e){return`/jianYiBoKe/`+e},Wa={},Ga=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute(`nonce`));function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=Ua(t,n),t in Wa)return;Wa[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:Ha,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ka=Fr({history:rr(`/jianYiBoKe/`),routes:[{path:`/`,name:`home`,component:Va},{path:`/about`,name:`about`,component:()=>Ga(()=>import(`./AboutPage-zphoP5nS.js`),__vite__mapDeps([0,1]))},{path:`/articles`,name:`articles`,component:()=>Ga(()=>import(`./ArticlesPage-BIhCiLyh.js`),__vite__mapDeps([2,1]))},{path:`/article/:id`,name:`article`,component:()=>Ga(()=>import(`./ArticlePage-RW5GRDPd.js`),__vite__mapDeps([3,1]))},{path:`/:pathMatch(.*)*`,redirect:`/`}],scrollBehavior(e,t,n){return n||(e.hash?{el:e.hash,top:84,behavior:`smooth`}:{top:0,behavior:`smooth`})}}),qa=()=>Ga(()=>import(`./AboutPage-zphoP5nS.js`),__vite__mapDeps([0,1])),Ja=()=>{var e,t,n,r;if((e=R.site)!=null&&e.title&&(document.title=R.site.title),(t=R.site)!=null&&t.icon){let e=document.querySelector(`link[rel='icon']`);e||(e=document.createElement(`link`),e.setAttribute(`rel`,`icon`),document.head.appendChild(e));let t=R.site.icon;e.setAttribute(`href`,t),e.setAttribute(`type`,t.endsWith(`.svg`)?`image/svg+xml`:`image/png`)}document.documentElement.classList.toggle(`special-light-palette`,!!((n=R.site)!=null&&n.useSpecialLightPalette)),document.documentElement.classList.toggle(`special-dark-palette`,!!((r=R.site)!=null&&r.useSpecialDarkPalette))},Ya=()=>{let e=`/jianYiBoKe/heart.js`;if(document.querySelector(`script[src='${e}']`))return;let t=document.createElement(`script`);t.src=e,t.defer=!0,document.body.appendChild(t)};localStorage.removeItem(`token`),localStorage.removeItem(`user`),Ja();var Xa=Lt(fi);Xa.use(Ka),Xa.mount(`#app`),Ya(),`requestIdleCallback`in window?window.requestIdleCallback(()=>qa()):window.setTimeout(()=>qa(),500);export{Me as a,R as i,Sa as n,qe as o,Lr as r,za as t};