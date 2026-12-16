var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e(((e,t,n)=>{(function(n,r){typeof e==`object`&&t!==void 0?t.exports=r():typeof define==`function`&&define.amd?define(r):(n=typeof globalThis<`u`?globalThis:n||self,n.Data=r())})(n,(function(){let e=new Map;return{set(t,n,r){e.has(t)||e.set(t,new Map);let i=e.get(t);!i.has(n)&&i.size!==0?console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(i.keys())[0]}.`):i.set(n,r)},get(t,n){return e.has(t)&&e.get(t).get(n)||null},remove(t,n){if(!e.has(t))return;let r=e.get(t);r.delete(n),r.size===0&&e.delete(t)}}}))})),n=e(((e,t,n)=>{(function(n,r){typeof e==`object`&&t!==void 0?r(e):typeof define==`function`&&define.amd?define([`exports`],r):(n=typeof globalThis<`u`?globalThis:n||self,r(n.Index={}))})(n,(function(e){let t=`transitionend`,n=e=>(e&&window.CSS&&window.CSS.escape&&(e=e.replace(/#([^\s"#']+)/g,(e,t)=>`#${CSS.escape(t)}`)),e),r=e=>e==null?`${e}`:Object.prototype.toString.call(e).match(/\s([a-z]+)/i)[1].toLowerCase(),i=e=>{do e+=Math.floor(Math.random()*1e6);while(document.getElementById(e));return e},a=e=>{if(!e)return 0;let{transitionDuration:t,transitionDelay:n}=window.getComputedStyle(e);return!Number.parseFloat(t)&&!Number.parseFloat(n)?0:(t=t.split(`,`)[0],n=n.split(`,`)[0],(Number.parseFloat(t)+Number.parseFloat(n))*1e3)},o=e=>{e.dispatchEvent(new Event(t))},s=e=>!e||typeof e!=`object`?!1:(e.jquery!==void 0&&(e=e[0]),e.nodeType!==void 0),c=e=>s(e)?e.jquery?e[0]:e:typeof e==`string`&&e.length>0?document.querySelector(n(e)):null,l=e=>{if(!s(e)||e.getClientRects().length===0)return!1;let t=getComputedStyle(e).getPropertyValue(`visibility`)===`visible`,n=e.closest(`details:not([open])`);if(!n)return t;if(n!==e){let t=e.closest(`summary`);if(t&&t.parentNode!==n||t===null)return!1}return t},u=e=>!e||e.nodeType!==Node.ELEMENT_NODE||e.classList.contains(`disabled`)?!0:e.disabled===void 0?e.hasAttribute(`disabled`)&&e.getAttribute(`disabled`)!==`false`:e.disabled,d=e=>{if(!document.documentElement.attachShadow)return null;if(typeof e.getRootNode==`function`){let t=e.getRootNode();return t instanceof ShadowRoot?t:null}return e instanceof ShadowRoot?e:e.parentNode?d(e.parentNode):null},f=()=>{},p=e=>{e.offsetHeight},m=()=>window.jQuery&&!document.body.hasAttribute(`data-bs-no-jquery`)?window.jQuery:null,h=[],g=e=>{document.readyState===`loading`?(h.length||document.addEventListener(`DOMContentLoaded`,()=>{for(let e of h)e()}),h.push(e)):e()},_=()=>document.documentElement.dir===`rtl`,v=e=>{g(()=>{let t=m();if(t){let n=e.NAME,r=t.fn[n];t.fn[n]=e.jQueryInterface,t.fn[n].Constructor=e,t.fn[n].noConflict=()=>(t.fn[n]=r,e.jQueryInterface)}})},y=(e,t=[],n=e)=>typeof e==`function`?e.call(...t):n;e.defineJQueryPlugin=v,e.execute=y,e.executeAfterTransition=(e,n,r=!0)=>{if(!r){y(e);return}let i=a(n)+5,s=!1,c=({target:r})=>{r===n&&(s=!0,n.removeEventListener(t,c),y(e))};n.addEventListener(t,c),setTimeout(()=>{s||o(n)},i)},e.findShadowRoot=d,e.getElement=c,e.getNextActiveElement=(e,t,n,r)=>{let i=e.length,a=e.indexOf(t);return a===-1?!n&&r?e[i-1]:e[0]:(a+=n?1:-1,r&&(a=(a+i)%i),e[Math.max(0,Math.min(a,i-1))])},e.getTransitionDurationFromElement=a,e.getUID=i,e.getjQuery=m,e.isDisabled=u,e.isElement=s,e.isRTL=_,e.isVisible=l,e.noop=f,e.onDOMContentLoaded=g,e.parseSelector=n,e.reflow=p,e.toType=r,e.triggerTransitionEnd=o,Object.defineProperty(e,Symbol.toStringTag,{value:`Module`})}))})),r=e(((e,t,r)=>{(function(r,i){typeof e==`object`&&t!==void 0?t.exports=i(n()):typeof define==`function`&&define.amd?define([`../util/index`],i):(r=typeof globalThis<`u`?globalThis:r||self,r.EventHandler=i(r.Index))})(r,(function(e){let t=/[^.]*(?=\..*)\.|.*/,n=/\..*/,r=/::\d+$/,i={},a=1,o={mouseenter:`mouseover`,mouseleave:`mouseout`},s=new Set(`click.dblclick.mouseup.mousedown.contextmenu.mousewheel.DOMMouseScroll.mouseover.mouseout.mousemove.selectstart.selectend.keydown.keypress.keyup.orientationchange.touchstart.touchmove.touchend.touchcancel.pointerdown.pointermove.pointerup.pointerleave.pointercancel.gesturestart.gesturechange.gestureend.focus.blur.change.reset.select.submit.focusin.focusout.load.unload.beforeunload.resize.move.DOMContentLoaded.readystatechange.error.abort.scroll`.split(`.`));function c(e,t){return t&&`${t}::${a++}`||e.uidEvent||a++}function l(e){let t=c(e);return e.uidEvent=t,i[t]=i[t]||{},i[t]}function u(e,t){return function n(r){return y(r,{delegateTarget:e}),n.oneOff&&v.off(e,r.type,t),t.apply(e,[r])}}function d(e,t,n){return function r(i){let a=e.querySelectorAll(t);for(let{target:o}=i;o&&o!==this;o=o.parentNode)for(let s of a)if(s===o)return y(i,{delegateTarget:o}),r.oneOff&&v.off(e,i.type,t,n),n.apply(o,[i])}}function f(e,t,n=null){return Object.values(e).find(e=>e.callable===t&&e.delegationSelector===n)}function p(e,t,n){let r=typeof t==`string`,i=r?n:t||n,a=_(e);return s.has(a)||(a=e),[r,i,a]}function m(e,n,r,i,a){if(typeof n!=`string`||!e)return;let[s,m,h]=p(n,r,i);n in o&&(m=(e=>function(t){if(!t.relatedTarget||t.relatedTarget!==t.delegateTarget&&!t.delegateTarget.contains(t.relatedTarget))return e.call(this,t)})(m));let g=l(e),_=g[h]||(g[h]={}),v=f(_,m,s?r:null);if(v){v.oneOff=v.oneOff&&a;return}let y=c(m,n.replace(t,``)),b=s?d(e,r,m):u(e,m);b.delegationSelector=s?r:null,b.callable=m,b.oneOff=a,b.uidEvent=y,_[y]=b,e.addEventListener(h,b,s)}function h(e,t,n,r,i){let a=f(t[n],r,i);a&&(e.removeEventListener(n,a,!!i),delete t[n][a.uidEvent])}function g(e,t,n,r){let i=t[n]||{};for(let[a,o]of Object.entries(i))a.includes(r)&&h(e,t,n,o.callable,o.delegationSelector)}function _(e){return e=e.replace(n,``),o[e]||e}let v={on(e,t,n,r){m(e,t,n,r,!1)},one(e,t,n,r){m(e,t,n,r,!0)},off(e,t,n,i){if(typeof t!=`string`||!e)return;let[a,o,s]=p(t,n,i),c=s!==t,u=l(e),d=u[s]||{},f=t.startsWith(`.`);if(o!==void 0){if(!Object.keys(d).length)return;h(e,u,s,o,a?n:null)}else{if(f)for(let n of Object.keys(u))g(e,u,n,t.slice(1));for(let[n,i]of Object.entries(d)){let a=n.replace(r,``);(!c||t.includes(a))&&h(e,u,s,i.callable,i.delegationSelector)}}},trigger(t,n,r){if(typeof n!=`string`||!t)return null;let i=e.getjQuery(),a=n!==_(n),o=null,s=!0,c=!0,l=!1;a&&i&&(o=i.Event(n,r),i(t).trigger(o),s=!o.isPropagationStopped(),c=!o.isImmediatePropagationStopped(),l=o.isDefaultPrevented());let u=y(new Event(n,{bubbles:s,cancelable:!0}),r);return l&&u.preventDefault(),c&&t.dispatchEvent(u),u.defaultPrevented&&o&&o.preventDefault(),u}};function y(e,t={}){for(let[n,r]of Object.entries(t))try{e[n]=r}catch{Object.defineProperty(e,n,{configurable:!0,get(){return r}})}return e}return v}))})),i=e(((e,t,n)=>{(function(n,r){typeof e==`object`&&t!==void 0?t.exports=r():typeof define==`function`&&define.amd?define(r):(n=typeof globalThis<`u`?globalThis:n||self,n.Manipulator=r())})(n,(function(){function e(e){if(e===`true`)return!0;if(e===`false`)return!1;if(e===Number(e).toString())return Number(e);if(e===``||e===`null`)return null;if(typeof e!=`string`)return e;try{return JSON.parse(decodeURIComponent(e))}catch{return e}}function t(e){return e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}return{setDataAttribute(e,n,r){e.setAttribute(`data-bs-${t(n)}`,r)},removeDataAttribute(e,n){e.removeAttribute(`data-bs-${t(n)}`)},getDataAttributes(t){if(!t)return{};let n={},r=Object.keys(t.dataset).filter(e=>e.startsWith(`bs`)&&!e.startsWith(`bsConfig`));for(let i of r){let r=i.replace(/^bs/,``);r=r.charAt(0).toLowerCase()+r.slice(1),n[r]=e(t.dataset[i])}return n},getDataAttribute(n,r){return e(n.getAttribute(`data-bs-${t(r)}`))}}}))})),a=e(((e,t,r)=>{(function(r,a){typeof e==`object`&&t!==void 0?t.exports=a(i(),n()):typeof define==`function`&&define.amd?define([`../dom/manipulator`,`./index`],a):(r=typeof globalThis<`u`?globalThis:r||self,r.Config=a(r.Manipulator,r.Index))})(r,(function(e,t){class n{static get Default(){return{}}static get DefaultType(){return{}}static get NAME(){throw Error(`You have to implement the static method "NAME", for each component!`)}_getConfig(e){return e=this._mergeConfigObj(e),e=this._configAfterMerge(e),this._typeCheckConfig(e),e}_configAfterMerge(e){return e}_mergeConfigObj(n,r){let i=t.isElement(r)?e.getDataAttribute(r,`config`):{};return{...this.constructor.Default,...typeof i==`object`?i:{},...t.isElement(r)?e.getDataAttributes(r):{},...typeof n==`object`?n:{}}}_typeCheckConfig(e,n=this.constructor.DefaultType){for(let[r,i]of Object.entries(n)){let n=e[r],a=t.isElement(n)?`element`:t.toType(n);if(!new RegExp(i).test(a))throw TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${r}" provided type "${a}" but expected type "${i}".`)}}}return n}))})),o=e(((e,i,o)=>{(function(o,s){typeof e==`object`&&i!==void 0?i.exports=s(t(),r(),a(),n()):typeof define==`function`&&define.amd?define([`./dom/data`,`./dom/event-handler`,`./util/config`,`./util/index`],s):(o=typeof globalThis<`u`?globalThis:o||self,o.BaseComponent=s(o.Data,o.EventHandler,o.Config,o.Index))})(o,(function(e,t,n,r){class i extends n{constructor(t,n){super(),t=r.getElement(t),t&&(this._element=t,this._config=this._getConfig(n),e.set(this._element,this.constructor.DATA_KEY,this))}dispose(){e.remove(this._element,this.constructor.DATA_KEY),t.off(this._element,this.constructor.EVENT_KEY);for(let e of Object.getOwnPropertyNames(this))this[e]=null}_queueCallback(e,t,n=!0){r.executeAfterTransition(e,t,n)}_getConfig(e){return e=this._mergeConfigObj(e,this._element),e=this._configAfterMerge(e),this._typeCheckConfig(e),e}static getInstance(t){return e.get(r.getElement(t),this.DATA_KEY)}static getOrCreateInstance(e,t={}){return this.getInstance(e)||new this(e,typeof t==`object`?t:null)}static get VERSION(){return`5.3.8`}static get DATA_KEY(){return`bs.${this.NAME}`}static get EVENT_KEY(){return`.${this.DATA_KEY}`}static eventName(e){return`${e}${this.EVENT_KEY}`}}return i}))})),s=e(((e,t,r)=>{(function(r,i){typeof e==`object`&&t!==void 0?t.exports=i(n()):typeof define==`function`&&define.amd?define([`../util/index`],i):(r=typeof globalThis<`u`?globalThis:r||self,r.SelectorEngine=i(r.Index))})(r,(function(e){let t=t=>{let n=t.getAttribute(`data-bs-target`);if(!n||n===`#`){let e=t.getAttribute(`href`);if(!e||!e.includes(`#`)&&!e.startsWith(`.`))return null;e.includes(`#`)&&!e.startsWith(`#`)&&(e=`#${e.split(`#`)[1]}`),n=e&&e!==`#`?e.trim():null}return n?n.split(`,`).map(t=>e.parseSelector(t)).join(`,`):null},n={find(e,t=document.documentElement){return[].concat(...Element.prototype.querySelectorAll.call(t,e))},findOne(e,t=document.documentElement){return Element.prototype.querySelector.call(t,e)},children(e,t){return[].concat(...e.children).filter(e=>e.matches(t))},parents(e,t){let n=[],r=e.parentNode.closest(t);for(;r;)n.push(r),r=r.parentNode.closest(t);return n},prev(e,t){let n=e.previousElementSibling;for(;n;){if(n.matches(t))return[n];n=n.previousElementSibling}return[]},next(e,t){let n=e.nextElementSibling;for(;n;){if(n.matches(t))return[n];n=n.nextElementSibling}return[]},focusableChildren(t){let n=[`a`,`button`,`input`,`textarea`,`select`,`details`,`[tabindex]`,`[contenteditable="true"]`].map(e=>`${e}:not([tabindex^="-"])`).join(`,`);return this.find(n,t).filter(t=>!e.isDisabled(t)&&e.isVisible(t))},getSelectorFromElement(e){let r=t(e);return r&&n.findOne(r)?r:null},getElementFromSelector(e){let r=t(e);return r?n.findOne(r):null},getMultipleElementsFromSelector(e){let r=t(e);return r?n.find(r):[]}};return n}))}));e(((e,t,i)=>{(function(i,a){typeof e==`object`&&t!==void 0?t.exports=a(o(),r(),s(),n()):typeof define==`function`&&define.amd?define([`./base-component`,`./dom/event-handler`,`./dom/selector-engine`,`./util/index`],a):(i=typeof globalThis<`u`?globalThis:i||self,i.Collapse=a(i.BaseComponent,i.EventHandler,i.SelectorEngine,i.Index))})(i,(function(e,t,n,r){let i=`.bs.collapse`,a=`show${i}`,o=`shown${i}`,s=`hide${i}`,c=`hidden${i}`,l=`click${i}.data-api`,u=`show`,d=`collapse`,f=`collapsing`,p=`:scope .${d} .${d}`,m=`[data-bs-toggle="collapse"]`,h={parent:null,toggle:!0},g={parent:`(null|element)`,toggle:`boolean`};class _ extends e{constructor(e,t){super(e,t),this._isTransitioning=!1,this._triggerArray=[];let r=n.find(m);for(let e of r){let t=n.getSelectorFromElement(e),r=n.find(t).filter(e=>e===this._element);t!==null&&r.length&&this._triggerArray.push(e)}this._initializeChildren(),this._config.parent||this._addAriaAndCollapsedClass(this._triggerArray,this._isShown()),this._config.toggle&&this.toggle()}static get Default(){return h}static get DefaultType(){return g}static get NAME(){return`collapse`}toggle(){this._isShown()?this.hide():this.show()}show(){if(this._isTransitioning||this._isShown())return;let e=[];if(this._config.parent&&(e=this._getFirstLevelChildren(`.collapse.show, .collapse.collapsing`).filter(e=>e!==this._element).map(e=>_.getOrCreateInstance(e,{toggle:!1}))),e.length&&e[0]._isTransitioning||t.trigger(this._element,a).defaultPrevented)return;for(let t of e)t.hide();let n=this._getDimension();this._element.classList.remove(d),this._element.classList.add(f),this._element.style[n]=0,this._addAriaAndCollapsedClass(this._triggerArray,!0),this._isTransitioning=!0;let r=()=>{this._isTransitioning=!1,this._element.classList.remove(f),this._element.classList.add(d,u),this._element.style[n]=``,t.trigger(this._element,o)},i=`scroll${n[0].toUpperCase()+n.slice(1)}`;this._queueCallback(r,this._element,!0),this._element.style[n]=`${this._element[i]}px`}hide(){if(this._isTransitioning||!this._isShown()||t.trigger(this._element,s).defaultPrevented)return;let e=this._getDimension();this._element.style[e]=`${this._element.getBoundingClientRect()[e]}px`,r.reflow(this._element),this._element.classList.add(f),this._element.classList.remove(d,u);for(let e of this._triggerArray){let t=n.getElementFromSelector(e);t&&!this._isShown(t)&&this._addAriaAndCollapsedClass([e],!1)}this._isTransitioning=!0;let i=()=>{this._isTransitioning=!1,this._element.classList.remove(f),this._element.classList.add(d),t.trigger(this._element,c)};this._element.style[e]=``,this._queueCallback(i,this._element,!0)}_isShown(e=this._element){return e.classList.contains(u)}_configAfterMerge(e){return e.toggle=!!e.toggle,e.parent=r.getElement(e.parent),e}_getDimension(){return this._element.classList.contains(`collapse-horizontal`)?`width`:`height`}_initializeChildren(){if(!this._config.parent)return;let e=this._getFirstLevelChildren(m);for(let t of e){let e=n.getElementFromSelector(t);e&&this._addAriaAndCollapsedClass([t],this._isShown(e))}}_getFirstLevelChildren(e){let t=n.find(p,this._config.parent);return n.find(e,this._config.parent).filter(e=>!t.includes(e))}_addAriaAndCollapsedClass(e,t){if(e.length)for(let n of e)n.classList.toggle(`collapsed`,!t),n.setAttribute(`aria-expanded`,t)}static jQueryInterface(e){let t={};return typeof e==`string`&&/show|hide/.test(e)&&(t.toggle=!1),this.each(function(){let n=_.getOrCreateInstance(this,t);if(typeof e==`string`){if(n[e]===void 0)throw TypeError(`No method named "${e}"`);n[e]()}})}}return t.on(document,l,m,function(e){(e.target.tagName===`A`||e.delegateTarget&&e.delegateTarget.tagName===`A`)&&e.preventDefault();for(let e of n.getMultipleElementsFromSelector(this))_.getOrCreateInstance(e,{toggle:!1}).toggle()}),r.defineJQueryPlugin(_),_}))}))();var c=class{constructor(e){this.parent=e}getHTML(){return`
                <header class="app-header">
                    <div class="app-header__side">Креперия</div>
                    <div class="app-header__logo">BILIG (OS)</div>
                    <div class="app-header__actions">
                        <button id="home-button" class="btn btn-dark" type="button">Домой</button>
                    </div>
                </header>
            `}addListeners(e){document.getElementById(`home-button`).addEventListener(`click`,e)}render(e){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.addListeners(e)}},l=class{constructor(e){this.parent=e}getHTML(){return`
                <div class="menu-filter">
                    <input id="crepe-title-filter" class="form-control menu-filter__input" type="text" placeholder="Название позиции">
                    <label class="menu-filter__limit" for="crepe-limit-filter">
                        Показывать не больше
                        <input id="crepe-limit-filter" class="form-control menu-filter__number" type="number" min="1" placeholder="все">
                    </label>
                    <div class="form-check">
                        <input id="crepe-foodcost-filter" class="form-check-input" type="checkbox">
                        <label class="form-check-label" for="crepe-foodcost-filter">Только фудкост выше 30%</label>
                    </div>
                </div>
            `}addListeners(e){let t=document.getElementById(`crepe-title-filter`),n=document.getElementById(`crepe-limit-filter`),r=document.getElementById(`crepe-foodcost-filter`),i=()=>{let i=Number.parseInt(n.value,10);e({title:t.value.trim(),crepeLimit:i>0?i:null,onlyHighFoodCost:r.checked})};t.addEventListener(`input`,i),n.addEventListener(`input`,i),r.addEventListener(`change`,i)}render(e){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.addListeners(e)}};function u(e){return e.loss>=100?(console.warn(`Потери ${e.loss}% у «${e.name}» — проверьте техкарту`),e.net):e.net/(1-e.loss/100)}function d(e){let t=e.packaging.cost;return e.ingredients.forEach(e=>{t+=u(e)/1e3*e.pricePerKg}),t}function f(e){return e.crepePrice>0?d(e)/e.crepePrice*100:0}function p(e){let t=d(e);return t>0?(e.crepePrice-t)/t*100:0}function m(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}var h=class{constructor(e){this.parent=e}getHTML(e){let t=d(e),n=f(e),r=p(e),i=n>30;return`
                <div class="card crepe-card ${i?`border-danger`:``}">
                    <div class="crepe-card__top">
                        <span class="badge text-bg-secondary">${m(e.category)}</span>
                        <span class="badge ${i?`text-bg-danger`:`text-bg-success`}">Фудкост ${n.toFixed(1)}%</span>
                    </div>
                    <div class="crepe-photo">
                        ${e.photo?`<img src="${m(e.photo)}" alt="${m(e.title)}">`:`<span class="crepe-photo__empty">Нет фото</span>`}
                    </div>
                    <div class="crepe-card__code">[${m(e.code)}]</div>
                    <h5 class="card-title">${m(e.title)}</h5>
                    <div class="spec-grid">
                        <div><span>Цена</span><b>${e.crepePrice} ₽</b></div>
                        <div><span>Себестоимость</span><b>${Math.round(t)} ₽</b></div>
                        <div><span>Наценка</span><b>${Math.round(r)}%</b></div>
                        <div><span>Ингредиентов</span><b>${e.ingredients.length}</b></div>
                    </div>
                    <div class="crepe-card__actions">
                        <button class="btn btn-light crepe-card__link" id="open-crepe-${e.id}" data-crepe-id="${e.id}" type="button">Техкарта</button>
                        <button class="btn btn-outline-danger" id="delete-crepe-${e.id}" data-crepe-id="${e.id}" type="button">Удалить</button>
                    </div>
                </div>
            `}addListeners(e,t,n){document.getElementById(`open-crepe-${e.id}`).addEventListener(`click`,t),document.getElementById(`delete-crepe-${e.id}`).addEventListener(`click`,n)}render(e,t,n){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e)),this.addListeners(e,t,n)}},g=class{constructor(e){this.parent=e}getIngredientRowsHTML(e){let t=``;return e.ingredients.forEach(e=>{let n=u(e),r=n/1e3*e.pricePerKg;t+=`
                <tr>
                    <td>${m(e.name)}</td>
                    <td class="num">${m(e.net)}</td>
                    <td class="num">${m(e.loss)}</td>
                    <td class="num">${Math.round(n)}</td>
                    <td class="num">${m(e.pricePerKg)} ₽/${m(e.unit)}</td>
                    <td class="num">${r.toFixed(2)}</td>
                </tr>
            `}),t}getHTML(e){let t=d(e),n=f(e),r=p(e),i=n>30;return`
                <div class="card tc-hero">
                    <div class="crepe-photo crepe-photo--hero">
                        ${e.photo?`<img src="${m(e.photo)}" alt="${m(e.title)}">`:`<span class="crepe-photo__empty">Нет фото</span>`}
                    </div>
                    <div class="tc-hero__info">
                        <div class="tc-label">${m(e.code)} · ${m(e.category)}</div>
                        <h1 class="page-title">${m(e.title)}</h1>
                        <div class="spec-list">
                            <div><span>Цена продажи</span><b>${e.crepePrice} ₽</b></div>
                            <div><span>Себестоимость</span><b>${t.toFixed(2)} ₽</b></div>
                            <div><span>Фудкост</span><b class="${i?`text-danger`:``}">${n.toFixed(1)}%</b></div>
                            <div><span>Наценка</span><b>${Math.round(r)}%</b></div>
                        </div>
                        ${i?`<div class="alert alert-danger mb-0">Фудкост выше порога 30%: пересмотрите граммовки или цену.</div>`:``}
                    </div>
                </div>
                <div class="accordion">
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                            <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#tc-composition">Состав и граммовки</button>
                        </h2>
                        <div id="tc-composition" class="accordion-collapse collapse show">
                            <div class="accordion-body">
                                <div class="table-responsive">
                                    <table class="table table-sm">
                                        <thead>
                                            <tr>
                                                <th>Ингредиент</th>
                                                <th class="num">Нетто, г</th>
                                                <th class="num">Потери, %</th>
                                                <th class="num">Брутто, г</th>
                                                <th class="num">Цена</th>
                                                <th class="num">Стоимость, ₽</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${this.getIngredientRowsHTML(e)}
                                            <tr>
                                                <td colspan="5">Упаковка: ${m(e.packaging.name)}</td>
                                                <td class="num">${e.packaging.cost.toFixed(2)}</td>
                                            </tr>
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <th colspan="5">Себестоимость порции</th>
                                                <th class="num">${t.toFixed(2)}</th>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="accordion-item">
                        <h2 class="accordion-header">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#tc-formulas">Как считается</button>
                        </h2>
                        <div id="tc-formulas" class="accordion-collapse collapse">
                            <div class="accordion-body">
                                <div class="spec-list">
                                    <div><span>Брутто</span><b>нетто ÷ (1 − потери)</b></div>
                                    <div><span>Себестоимость</span><b>Σ брутто × цена + упаковка</b></div>
                                    <div><span>Фудкост</span><b>себестоимость ÷ цена × 100</b></div>
                                    <div><span>Наценка</span><b>(цена − себестоимость) ÷ себестоимость × 100</b></div>
                                    <div><span>Порог фудкоста</span><b>30%</b></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `}render(e){let t=this.getHTML(e);this.parent.insertAdjacentHTML(`beforeend`,t)}},_=[`Галеты`,`Сладкие крепы`,`Напитки`],v=[`кг`,`л`],y=class{constructor(e){this.parent=e}getCategoryOptionsHTML(e){return(e&&!_.includes(e)?[..._,e]:_).map(t=>{let n=t===e?`selected`:``;return`<option value="${m(t)}" ${n}>${m(t)}</option>`}).join(``)}getUnitOptionsHTML(e){return(e&&!v.includes(e)?[...v,e]:v).map(t=>{let n=t===e?`selected`:``;return`<option value="${m(t)}" ${n}>${m(t)}</option>`}).join(``)}getIngredientRowHTML(e){return`
                <tr class="ingredient-row">
                    <td><input class="form-control" name="ingredientName" type="text" value="${m(e.name)}" placeholder="Ингредиент"></td>
                    <td><input class="form-control" name="ingredientNet" type="number" min="0" step="any" value="${m(e.net)}"></td>
                    <td><input class="form-control" name="ingredientLoss" type="number" min="0" max="99" step="1" value="${m(e.loss)}"></td>
                    <td><input class="form-control" name="ingredientPrice" type="number" min="0" step="any" value="${m(e.pricePerKg)}"></td>
                    <td><select class="form-select" name="ingredientUnit">${this.getUnitOptionsHTML(e.unit)}</select></td>
                </tr>
            `}getHTML(e){let t=e.ingredients.map(e=>this.getIngredientRowHTML(e)).join(``);return`
                <form id="crepe-form" class="card crepe-form">
                    <div class="crepe-form__grid">
                        <label class="crepe-form__field">
                            <span>Номер техкарты</span>
                            <input class="form-control" name="code" type="text" value="${m(e.code)}" placeholder="ТК-040" required>
                        </label>
                        <label class="crepe-form__field crepe-form__field--wide">
                            <span>Название позиции</span>
                            <input class="form-control" name="title" type="text" value="${m(e.title)}" placeholder="Креп с карамелью" required>
                        </label>
                        <label class="crepe-form__field">
                            <span>Категория</span>
                            <select class="form-select" name="category">${this.getCategoryOptionsHTML(e.category)}</select>
                        </label>
                        <label class="crepe-form__field">
                            <span>Цена продажи, ₽</span>
                            <input class="form-control" name="crepePrice" type="number" min="0" step="any" value="${m(e.crepePrice||``)}" required>
                        </label>
                        <label class="crepe-form__field crepe-form__field--wide">
                            <span>Фото (путь)</span>
                            <input class="form-control" name="photo" type="text" value="${m(e.photo)}" placeholder="assets/crepes/sugar.jpg">
                        </label>
                        <label class="crepe-form__field crepe-form__field--wide">
                            <span>Упаковка</span>
                            <input class="form-control" name="packagingName" type="text" value="${m(e.packaging.name)}" placeholder="Крафт-уголок">
                        </label>
                        <label class="crepe-form__field">
                            <span>Стоимость упаковки, ₽</span>
                            <input class="form-control" name="packagingCost" type="number" min="0" step="any" value="${m(e.packaging.cost)}">
                        </label>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-sm crepe-form__ingredients">
                            <thead>
                                <tr>
                                    <th>Ингредиент</th>
                                    <th>Нетто, г</th>
                                    <th>Потери, %</th>
                                    <th>Цена за кг/л, ₽</th>
                                    <th>Ед.</th>
                                </tr>
                            </thead>
                            <tbody id="ingredient-rows">${t}</tbody>
                        </table>
                    </div>
                    <div class="d-flex flex-wrap justify-content-between gap-2">
                        <button id="add-ingredient-button" class="btn btn-outline-dark" type="button">+ Ингредиент</button>
                        <button id="save-crepe-button" class="btn btn-dark" type="submit">Сохранить</button>
                    </div>
                </form>
            `}getIngredients(){let e=[],t=this.form.querySelectorAll(`.ingredient-row`);for(let[n,r]of t.entries()){let t=r.querySelector(`[name="ingredientName"]`).value.trim(),i=r.querySelector(`[name="ingredientNet"]`).value,a=Number(r.querySelector(`[name="ingredientLoss"]`).value),o=r.querySelector(`[name="ingredientPrice"]`).value,s=r.querySelector(`[name="ingredientUnit"]`).value;if(t||i!==``||o!==``||a!==0){if(!t||i===``||o===``)throw Error(`В строке ${n+1} укажи название ингредиента, нетто и цену за кг/л`);e.push({name:t,net:Number(i),loss:a,pricePerKg:Number(o),unit:s})}}return e}getCrepeData(){let e=new FormData(this.form),t=e.get(`code`).trim(),n=e.get(`title`).trim(),r=Number(e.get(`crepePrice`));if(!t||!n)throw Error(`Укажи номер техкарты и название позиции`);if(!Number.isFinite(r)||r<=0)throw Error(`Укажи цену продажи больше нуля`);return{code:t,title:n,category:e.get(`category`),photo:e.get(`photo`).trim(),crepePrice:r,packaging:{name:e.get(`packagingName`).trim(),cost:Number(e.get(`packagingCost`))},ingredients:this.getIngredients()}}addListeners(e){this.form.addEventListener(`submit`,t=>{t.preventDefault(),e()}),this.form.querySelector(`#add-ingredient-button`).addEventListener(`click`,()=>{this.form.querySelector(`#ingredient-rows`).insertAdjacentHTML(`beforeend`,this.getIngredientRowHTML({name:``,net:``,loss:0,pricePerKg:``,unit:`кг`}))})}render(e,t){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML(e)),this.form=this.parent.querySelector(`#crepe-form`),this.saveButton=this.form.querySelector(`#save-crepe-button`),this.addListeners(t)}},b=new class{getCrepes(e){let t=new URLSearchParams;e&&t.set(`title`,e);let n=t.toString();return n?`/crepes?${n}`:`/crepes`}getCrepeById(e){return`/crepes/${e}`}},x=new class{getCrepes(e){return this.request(b.getCrepes(e))}getCrepe(e){return this.request(b.getCrepeById(e))}createCrepe(e){return this.request(b.getCrepes(),`POST`,e)}updateCrepe(e,t){return this.request(b.getCrepeById(e),`PATCH`,t)}deleteCrepe(e){return this.request(b.getCrepeById(e),`DELETE`)}async request(e,t=`GET`,n){let r={method:t};n!==void 0&&(r.headers={"Content-Type":`application/json`},r.body=JSON.stringify(n));let i;try{i=await fetch(e,r)}catch{throw Error(`Не удалось связаться с сервером креперии`)}if(i.status===204)return null;let a;try{a=await i.json()}catch{throw Error(`Ответ сервера не удалось прочитать (HTTP ${i.status})`)}if(!i.ok){let e=a?.error||`Не удалось выполнить запрос`;throw Error(`${e} (HTTP ${i.status})`)}return a}};function S(e){let t=e.packaging||{};return{...e,crepePrice:Number(e.crepePrice)||0,packaging:{name:t.name||``,cost:Number(t.cost)||0},ingredients:Array.isArray(e.ingredients)?e.ingredients:[]}}var C={code:``,title:``,category:`Сладкие крепы`,photo:``,crepePrice:``,packaging:{name:``,cost:0},ingredients:[{name:``,net:``,loss:0,pricePerKg:``,unit:`кг`}]},w=class{constructor(e,t){this.parent=e,this.crepeId=t}getHTML(){let e=this.crepeId?`Редактирование позиции`:`Новая позиция меню`;return`
                <div id="crepe-form-page" class="page" data-crepe-id="${this.crepeId}">
                    <div class="page-head">
                        <h1 class="page-title">${e}</h1>
                    </div>
                    <p id="crepe-form-status" class="menu-status" role="status"></p>
                </div>
            `}showStatus(e){this.formRoot.querySelector(`#crepe-form-status`).textContent=e}renderForm(e){let t=new y(this.formRoot);t.render(e,()=>this.saveCrepe(t))}async getCrepe(){this.showStatus(`Загрузка позиции...`);try{let e=await x.getCrepe(this.crepeId);if(!this.formRoot.isConnected)return;this.showStatus(`Позиция [${e.code}] загружена с сервера`),this.renderForm(S(e))}catch(e){this.formRoot.isConnected&&this.showStatus(e.message)}}async saveCrepe(e){let t=e.saveButton;if(!t.disabled){t.disabled=!0;try{let t=e.getCrepeData();this.showStatus(`Сохранение позиции...`);let n=this.crepeId?await x.updateCrepe(this.crepeId,t):await x.createCrepe(t);this.formRoot.isConnected&&new T(this.parent,n.id).render()}catch(e){this.formRoot.isConnected&&this.showStatus(e.message)}finally{t.disabled=!1}}}clickHome(){new E(this.parent).render()}render(){this.parent.innerHTML=``,new c(this.parent).render(this.clickHome.bind(this)),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.formRoot=this.parent.querySelector(`#crepe-form-page`),this.crepeId?this.getCrepe():this.renderForm(C)}},T=class{constructor(e,t){this.parent=e,this.crepeId=t}getHTML(){return`
                <div id="tech-card-page" class="page" data-crepe-id="${this.crepeId}">
                    <div class="page-head">
                        <p id="tech-card-status" class="menu-status" role="status"></p>
                        <button id="edit-crepe-button" class="btn btn-dark" type="button">Редактировать</button>
                    </div>
                </div>
            `}showStatus(e){this.techCardRoot.querySelector(`#tech-card-status`).textContent=e}async getCrepe(){this.showStatus(`Загрузка техкарты...`);try{let e=await x.getCrepe(this.crepeId);if(!this.techCardRoot.isConnected)return;this.showStatus(``),new g(this.techCardRoot).render(S(e))}catch(e){this.techCardRoot.isConnected&&this.showStatus(e.message)}}clickEdit(){new w(this.parent,this.crepeId).render()}clickHome(){new E(this.parent).render()}render(){this.parent.innerHTML=``,new c(this.parent).render(this.clickHome.bind(this)),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.techCardRoot=this.parent.querySelector(`#tech-card-page`),this.techCardRoot.querySelector(`#edit-crepe-button`).addEventListener(`click`,this.clickEdit.bind(this)),this.getCrepe()}},E=class e{constructor(e){this.parent=e,this.menuFilter={title:``,crepeLimit:null,onlyHighFoodCost:!1},this.crepes=[],this.requestNumber=0}getHTML(){return`
                <div class="page">
                    <div class="page-head">
                        <h1 class="page-title">Меню и техкарты</h1>
                        <div class="page-head__actions">
                            <button id="new-crepe-button" class="btn btn-dark" type="button">+ Новая позиция</button>
                            <button id="add-crepe-button" class="btn btn-outline-dark" type="button">Копия первой позиции</button>
                        </div>
                    </div>
                    <div id="menu-filter-place"></div>
                    <p id="menu-status" class="menu-status" role="status"></p>
                    <div id="menu-grid" class="menu-grid"></div>
                </div>
            `}showStatus(e){this.menuStatus.textContent=e}async getCrepes(){this.requestNumber+=1;let e=this.requestNumber;this.showStatus(`Загрузка меню...`);try{let t=await x.getCrepes(this.menuFilter.title);if(e!==this.requestNumber||!this.menuRoot.isConnected)return;this.crepes=t.map(S),this.renderCrepes()}catch(t){if(e!==this.requestNumber||!this.menuRoot.isConnected)return;this.crepes=[],this.menuRoot.innerHTML=``,this.showStatus(t.message)}}getVisibleCrepes(){let e=this.crepes.filter(e=>!this.menuFilter.onlyHighFoodCost||f(e)>30);return this.menuFilter.crepeLimit?e.slice(0,this.menuFilter.crepeLimit):e}renderCrepes(){this.menuRoot.innerHTML=``;let e=this.getVisibleCrepes();this.showStatus(e.length>0?`Показано ${e.length} из ${this.crepes.length}`:`Позиции не найдены`),e.forEach(e=>{new h(this.menuRoot).render(e,this.clickOpen.bind(this),this.clickDelete.bind(this))})}changeFilter(e){let t=e.title!==this.menuFilter.title;this.menuFilter=e,t?this.getCrepes():this.renderCrepes()}async clickAdd(e){let t=this.crepes[0];if(!t){this.showStatus(`Нечего копировать: список пуст`);return}let{id:n,...r}=t;r.title=`${t.title} (копия)`;let i=e.currentTarget;i.disabled=!0;try{await x.createCrepe(r),this.menuRoot.isConnected&&await this.getCrepes()}catch(e){this.menuRoot.isConnected&&this.showStatus(e.message)}finally{i.disabled=!1}}async clickDelete(e){let t=e.currentTarget,n=Number(t.dataset.crepeId);t.disabled=!0;try{await x.deleteCrepe(n),this.menuRoot.isConnected&&await this.getCrepes()}catch(e){this.menuRoot.isConnected&&this.showStatus(e.message)}finally{t.disabled=!1}}clickOpen(e){let t=Number(e.currentTarget.dataset.crepeId);new T(this.parent,t).render()}clickNew(){new w(this.parent,null).render()}clickHome(){new e(this.parent).render()}render(){this.parent.innerHTML=``,new c(this.parent).render(this.clickHome.bind(this)),this.parent.insertAdjacentHTML(`beforeend`,this.getHTML()),this.menuRoot=this.parent.querySelector(`#menu-grid`),this.menuStatus=this.parent.querySelector(`#menu-status`),document.getElementById(`new-crepe-button`).addEventListener(`click`,this.clickNew.bind(this)),document.getElementById(`add-crepe-button`).addEventListener(`click`,this.clickAdd.bind(this)),new l(document.getElementById(`menu-filter-place`)).render(this.changeFilter.bind(this)),this.getCrepes()}};new E(document.getElementById(`root`)).render(),window.addEventListener(`scroll`,()=>{document.body.style.backgroundPosition=`0 ${-window.scrollY*.4}px`});