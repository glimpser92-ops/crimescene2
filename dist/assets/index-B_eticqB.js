var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function te(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return te(e.type,t,e.props)}function T(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function re(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?re(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(T(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var E=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},D={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!T(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=D,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return te(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return te(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=T,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,E)}catch(e){E(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.7`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,ee||(ee=!0,T());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}var ee=!1,S=-1,C=5,w=-1;function te(){return g?!0:!(e.unstable_now()-w<C)}function ne(){if(g=!1,ee){var t=e.unstable_now();w=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?T():ee=!1}}}var T;if(typeof y==`function`)T=function(){y(ne)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=ne,T=function(){ie.postMessage(null)}}else T=function(){_(ne,0)};function ae(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,T()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),w=Symbol.for(`react.suspense`),te=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),T=Symbol.for(`react.lazy`),re=Symbol.for(`react.activity`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=ae&&e[ae]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case w:return`Suspense`;case te:return`SuspenseList`;case re:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ne:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case T:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function O(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function k(e,t){fe++,de[fe]=e.current,e.current=t}var me=pe(null),he=pe(null),ge=pe(null),_e=pe(null);function ve(e,t){switch(k(ge,t),k(he,e),k(me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}O(me),k(me,e)}function ye(){O(me),O(he),O(ge)}function be(e){e.memoizedState!==null&&k(_e,e);var t=me.current,n=Hd(t,e.type);t!==n&&(k(he,e),k(me,n))}function xe(e){he.current===e&&(O(me),O(he)),_e.current===e&&(O(_e),Qf._currentValue=ue)}var Se,Ce;function A(e){if(Se===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Se=t&&t[1]||``,Ce=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Se+e+Ce}var we=!1;function Te(e,t){if(!e||we)return``;we=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{we=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?A(n):``}function Ee(e,t){switch(e.tag){case 26:case 27:case 5:return A(e.type);case 16:return A(`Lazy`);case 13:return e.child!==t&&t!==null?A(`Suspense Fallback`):A(`Suspense`);case 19:return A(`SuspenseList`);case 0:case 15:return Te(e.type,!1);case 11:return Te(e.type.render,!1);case 1:return Te(e.type,!0);case 31:return A(`Activity`);default:return``}}function De(e){try{var t=``,n=null;do t+=Ee(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Oe=Object.prototype.hasOwnProperty,ke=t.unstable_scheduleCallback,Ae=t.unstable_cancelCallback,je=t.unstable_shouldYield,Me=t.unstable_requestPaint,Ne=t.unstable_now,Pe=t.unstable_getCurrentPriorityLevel,Fe=t.unstable_ImmediatePriority,Ie=t.unstable_UserBlockingPriority,Le=t.unstable_NormalPriority,Re=t.unstable_LowPriority,ze=t.unstable_IdlePriority,Be=t.log,Ve=t.unstable_setDisableYieldValue,He=null,Ue=null;function We(e){if(typeof Be==`function`&&Ve(e),Ue&&typeof Ue.setStrictMode==`function`)try{Ue.setStrictMode(He,e)}catch{}}var Ge=Math.clz32?Math.clz32:Je,Ke=Math.log,qe=Math.LN2;function Je(e){return e>>>=0,e===0?32:31-(Ke(e)/qe|0)|0}var Ye=256,Xe=262144,Ze=4194304;function Qe(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $e(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=Qe(n))):i=Qe(o):i=Qe(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=Qe(n))):i=Qe(o)):i=Qe(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function et(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function tt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nt(){var e=Ze;return Ze<<=1,!(Ze&62914560)&&(Ze=4194304),e}function rt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function it(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function at(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ge(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ot(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ot(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ge(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function st(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ge(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ct(e,t){var n=t&-t;return n=n&42?1:lt(n),(n&(e.suspendedLanes|t))===0?n:0}function lt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ut(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function dt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function ft(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var pt=Math.random().toString(36).slice(2),mt=`__reactFiber$`+pt,ht=`__reactProps$`+pt,gt=`__reactContainer$`+pt,_t=`__reactEvents$`+pt,vt=`__reactListeners$`+pt,yt=`__reactHandles$`+pt,bt=`__reactResources$`+pt,xt=`__reactMarker$`+pt;function St(e){delete e[mt],delete e[ht],delete e[_t],delete e[vt],delete e[yt]}function Ct(e){var t=e[mt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gt]||n[mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[mt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function wt(e){if(e=e[mt]||e[gt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Tt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Et(e){var t=e[bt];return t||=e[bt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function j(e){e[xt]=!0}var Dt=new Set,Ot={};function kt(e,t){At(e,t),At(e+`Capture`,t)}function At(e,t){for(Ot[e]=t,e=0;e<t.length;e++)Dt.add(t[e])}var jt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Mt={},Nt={};function Pt(e){return Oe.call(Nt,e)?!0:Oe.call(Mt,e)?!1:jt.test(e)?Nt[e]=!0:(Mt[e]=!0,!1)}function Ft(e,t,n){if(Pt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function It(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Lt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Rt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function zt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Bt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Vt(e){if(!e._valueTracker){var t=zt(e)?`checked`:`value`;e._valueTracker=Bt(e,t,``+e[t])}}function Ht(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=zt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Ut(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Wt=/[\n"\\]/g;function Gt(e){return e.replace(Wt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Kt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Rt(t)):e.value!==``+Rt(t)&&(e.value=``+Rt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Jt(e,o,Rt(n)):Jt(e,o,Rt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Rt(s):e.removeAttribute(`name`)}function qt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Vt(e);return}n=n==null?``:``+Rt(n),t=t==null?n:``+Rt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Vt(e)}function Jt(e,t,n){t===`number`&&Ut(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Yt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Rt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Xt(e,t,n){if(t!=null&&(t=``+Rt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Rt(n)}function Zt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(le(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Rt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Vt(e)}function Qt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var $t=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function en(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||$t.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function tn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&en(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&en(e,o,t[o])}function nn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var rn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),an=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function on(e){return an.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function sn(){}var cn=null;function ln(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var un=null,dn=null;function fn(e){var t=wt(e);if(t&&(e=t.stateNode)){var n=e[ht]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Kt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Gt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[ht]||null;if(!a)throw Error(i(90));Kt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ht(r)}break a;case`textarea`:Xt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Yt(e,!!n.multiple,t,!1)}}}var pn=!1;function mn(e,t,n){if(pn)return e(t,n);pn=!0;try{return e(t)}finally{if(pn=!1,(un!==null||dn!==null)&&(bu(),un&&(t=un,e=dn,dn=un=null,fn(t),e)))for(t=0;t<e.length;t++)fn(e[t])}}function hn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ht]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var gn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),_n=!1;if(gn)try{var vn={};Object.defineProperty(vn,"passive",{get:function(){_n=!0}}),window.addEventListener(`test`,vn,vn),window.removeEventListener(`test`,vn,vn)}catch{_n=!1}var yn=null,bn=null,xn=null;function Sn(){if(xn)return xn;var e,t=bn,n=t.length,r,i=`value`in yn?yn.value:yn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return xn=i.slice(e,1<r?1-r:void 0)}function Cn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function wn(){return!0}function Tn(){return!1}function En(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?wn:Tn,this.isPropagationStopped=Tn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=wn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=wn)},persist:function(){},isPersistent:wn}),t}var Dn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},On=En(Dn),kn=h({},Dn,{view:0,detail:0}),An=En(kn),jn,Mn,Nn,Pn=h({},kn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Nn&&(Nn&&e.type===`mousemove`?(jn=e.screenX-Nn.screenX,Mn=e.screenY-Nn.screenY):Mn=jn=0,Nn=e),jn)},movementY:function(e){return`movementY`in e?e.movementY:Mn}}),Fn=En(Pn),In=En(h({},Pn,{dataTransfer:0})),Ln=En(h({},kn,{relatedTarget:0})),Rn=En(h({},Dn,{animationName:0,elapsedTime:0,pseudoElement:0})),zn=En(h({},Dn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Bn=En(h({},Dn,{data:0})),Vn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Hn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Un={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Wn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Un[e])?!!t[e]:!1}function Gn(){return Wn}var Kn=En(h({},kn,{key:function(e){if(e.key){var t=Vn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Cn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Hn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gn,charCode:function(e){return e.type===`keypress`?Cn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Cn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),qn=En(h({},Pn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Jn=En(h({},kn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gn})),Yn=En(h({},Dn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Xn=En(h({},Pn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Zn=En(h({},Dn,{newState:0,oldState:0})),Qn=[9,13,27,32],$n=gn&&`CompositionEvent`in window,er=null;gn&&`documentMode`in document&&(er=document.documentMode);var tr=gn&&`TextEvent`in window&&!er,nr=gn&&(!$n||er&&8<er&&11>=er),rr=` `,ir=!1;function ar(e,t){switch(e){case`keyup`:return Qn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var sr=!1;function cr(e,t){switch(e){case`compositionend`:return or(t);case`keypress`:return t.which===32?(ir=!0,rr):null;case`textInput`:return e=t.data,e===rr&&ir?null:e;default:return null}}function lr(e,t){if(sr)return e===`compositionend`||!$n&&ar(e,t)?(e=Sn(),xn=bn=yn=null,sr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return nr&&t.locale!==`ko`?null:t.data;default:return null}}var ur={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!ur[e.type]:t===`textarea`}function fr(e,t,n,r){un?dn?dn.push(r):dn=[r]:un=r,t=Ed(t,`onChange`),0<t.length&&(n=new On(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var pr=null,mr=null;function hr(e){yd(e,0)}function gr(e){if(Ht(Tt(e)))return e}function _r(e,t){if(e===`change`)return t}var vr=!1;if(gn){var yr;if(gn){var br=`oninput`in document;if(!br){var xr=document.createElement(`div`);xr.setAttribute(`oninput`,`return;`),br=typeof xr.oninput==`function`}yr=br}else yr=!1;vr=yr&&(!document.documentMode||9<document.documentMode)}function Sr(){pr&&(pr.detachEvent(`onpropertychange`,Cr),mr=pr=null)}function Cr(e){if(e.propertyName===`value`&&gr(mr)){var t=[];fr(t,mr,e,ln(e)),mn(hr,t)}}function wr(e,t,n){e===`focusin`?(Sr(),pr=t,mr=n,pr.attachEvent(`onpropertychange`,Cr)):e===`focusout`&&Sr()}function Tr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return gr(mr)}function Er(e,t){if(e===`click`)return gr(t)}function Dr(e,t){if(e===`input`||e===`change`)return gr(t)}function Or(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var kr=typeof Object.is==`function`?Object.is:Or;function Ar(e,t){if(kr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Oe.call(t,i)||!kr(e[i],t[i]))return!1}return!0}function jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mr(e,t){var n=jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=jr(n)}}function Nr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Pr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ut(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ut(e.document)}return t}function Fr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Ir=gn&&`documentMode`in document&&11>=document.documentMode,Lr=null,Rr=null,zr=null,Br=!1;function Vr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Br||Lr==null||Lr!==Ut(r)||(r=Lr,`selectionStart`in r&&Fr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zr&&Ar(zr,r)||(zr=r,r=Ed(Rr,`onSelect`),0<r.length&&(t=new On(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Lr)))}function Hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Ur={animationend:Hr(`Animation`,`AnimationEnd`),animationiteration:Hr(`Animation`,`AnimationIteration`),animationstart:Hr(`Animation`,`AnimationStart`),transitionrun:Hr(`Transition`,`TransitionRun`),transitionstart:Hr(`Transition`,`TransitionStart`),transitioncancel:Hr(`Transition`,`TransitionCancel`),transitionend:Hr(`Transition`,`TransitionEnd`)},Wr={},Gr={};gn&&(Gr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),`TransitionEvent`in window||delete Ur.transitionend.transition);function Kr(e){if(Wr[e])return Wr[e];if(!Ur[e])return e;var t=Ur[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gr)return Wr[e]=t[n];return e}var qr=Kr(`animationend`),Jr=Kr(`animationiteration`),Yr=Kr(`animationstart`),Xr=Kr(`transitionrun`),Zr=Kr(`transitionstart`),Qr=Kr(`transitioncancel`),$r=Kr(`transitionend`),ei=new Map,ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ti.push(`scrollEnd`);function ni(e,t){ei.set(e,t),kt(t,[e])}var ri=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ii=[],ai=0,oi=0;function si(){for(var e=ai,t=oi=ai=0;t<e;){var n=ii[t];ii[t++]=null;var r=ii[t];ii[t++]=null;var i=ii[t];ii[t++]=null;var a=ii[t];if(ii[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&di(n,i,a)}}function ci(e,t,n,r){ii[ai++]=e,ii[ai++]=t,ii[ai++]=n,ii[ai++]=r,oi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function li(e,t,n,r){return ci(e,t,n,r),fi(e)}function ui(e,t){return ci(e,null,null,t),fi(e)}function di(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ge(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function fi(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var pi={};function mi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hi(e,t,n,r){return new mi(e,t,n,r)}function gi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _i(e,t){var n=e.alternate;return n===null?(n=hi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function vi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function yi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)gi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case re:return e=hi(31,n,t,a),e.elementType=re,e.lanes=o,e;case y:return bi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=hi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case w:return e=hi(13,n,t,a),e.elementType=w,e.lanes=o,e;case te:return e=hi(19,n,t,a),e.elementType=te,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case C:s=11;break a;case ne:s=14;break a;case T:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=hi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function bi(e,t,n,r){return e=hi(7,e,r,t),e.lanes=n,e}function xi(e,t,n){return e=hi(6,e,null,t),e.lanes=n,e}function Si(e){var t=hi(18,null,null,0);return t.stateNode=e,t}function Ci(e,t,n){return t=hi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var wi=new WeakMap;function Ti(e,t){if(typeof e==`object`&&e){var n=wi.get(e);return n===void 0?(t={value:e,source:t,stack:De(t)},wi.set(e,t),t):n}return{value:e,source:t,stack:De(t)}}var Ei=[],Di=0,Oi=null,ki=0,Ai=[],ji=0,Mi=null,Ni=1,Pi=``;function Fi(e,t){Ei[Di++]=ki,Ei[Di++]=Oi,Oi=e,ki=t}function Ii(e,t,n){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Mi=e;var r=Ni;e=Pi;var i=32-Ge(r)-1;r&=~(1<<i),n+=1;var a=32-Ge(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ni=1<<32-Ge(t)+i|n<<i|r,Pi=a+e}else Ni=1<<a|n<<i|r,Pi=e}function Li(e){e.return!==null&&(Fi(e,1),Ii(e,1,0))}function Ri(e){for(;e===Oi;)Oi=Ei[--Di],Ei[Di]=null,ki=Ei[--Di],Ei[Di]=null;for(;e===Mi;)Mi=Ai[--ji],Ai[ji]=null,Pi=Ai[--ji],Ai[ji]=null,Ni=Ai[--ji],Ai[ji]=null}function zi(e,t){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Ni=t.id,Pi=t.overflow,Mi=e}var Bi=null,M=null,N=!1,Vi=null,Hi=!1,Ui=Error(i(519));function Wi(e){throw Xi(Ti(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Ui}function Gi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[mt]=e,t[ht]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),qt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Zt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=sn),t=!0):t=!1,t||Wi(e,!0)}function Ki(e){for(Bi=e.return;Bi;)switch(Bi.tag){case 5:case 31:case 13:Hi=!1;return;case 27:case 3:Hi=!0;return;default:Bi=Bi.return}}function qi(e){if(e!==Bi)return!1;if(!N)return Ki(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&M&&Wi(e),Ki(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else t===27?(t=M,Zd(e.type)?(e=lf,lf=null,M=e):M=t):M=Bi?cf(e.stateNode.nextSibling):null;return!0}function Ji(){M=Bi=null,N=!1}function Yi(){var e=Vi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Vi=null),e}function Xi(e){Vi===null?Vi=[e]:Vi.push(e)}var Zi=pe(null),Qi=null,$i=null;function ea(e,t,n){k(Zi,t._currentValue),t._currentValue=n}function ta(e){e._currentValue=Zi.current,O(Zi)}function na(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ra(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),na(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),na(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ia(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;kr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===_e.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ra(t,e,n,r),t.flags|=262144}function aa(e){for(e=e.firstContext;e!==null;){if(!kr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function oa(e){Qi=e,$i=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function sa(e){return la(Qi,e)}function ca(e,t){return Qi===null&&oa(e),la(e,t)}function la(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$i===null){if(e===null)throw Error(i(308));$i=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $i=$i.next=t;return n}var ua=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},da=t.unstable_scheduleCallback,fa=t.unstable_NormalPriority,P={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pa(){return{controller:new ua,data:new Map,refCount:0}}function ma(e){e.refCount--,e.refCount===0&&da(fa,function(){e.controller.abort()})}var ha=null,ga=0,_a=0,va=null;function ya(e,t){if(ha===null){var n=ha=[];ga=0,_a=dd(),va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ga++,t.then(ba,ba),t}function ba(){if(--ga===0&&ha!==null){va!==null&&(va.status=`fulfilled`);var e=ha;ha=null,_a=0,va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function xa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Sa=E.S;E.S=function(e,t){eu=Ne(),typeof t==`object`&&t&&typeof t.then==`function`&&ya(e,t),Sa!==null&&Sa(e,t)};var Ca=pe(null);function wa(){var e=Ca.current;return e===null?K.pooledCache:e}function Ta(e,t){t===null?k(Ca,Ca.current):k(Ca,t.pool)}function Ea(){var e=wa();return e===null?null:{parent:P._currentValue,pool:e}}var Da=Error(i(460)),Oa=Error(i(474)),ka=Error(i(542)),Aa={then:function(){}};function ja(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ma(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(sn,sn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ia(e),e;default:if(typeof t.status==`string`)t.then(sn,sn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ia(e),e}throw Pa=t,Da}}function Na(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Pa=e,Da):e}}var Pa=null;function Fa(){if(Pa===null)throw Error(i(459));var e=Pa;return Pa=null,e}function Ia(e){if(e===Da||e===ka)throw Error(i(483))}var La=null,Ra=0;function za(e){var t=Ra;return Ra+=1,La===null&&(La=[]),Ma(La,e,t)}function Ba(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Va(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ha(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=_i(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=xi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===T&&Na(i)===t.type)?(t=a(t,n.props),Ba(t,n),t.return=e,t):(t=yi(n.type,n.key,n.props,null,e.mode,r),Ba(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ci(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=bi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=xi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=yi(t.type,t.key,t.props,null,e.mode,n),Ba(n,t),n.return=e,n;case v:return t=Ci(t,e.mode,n),t.return=e,t;case T:return t=Na(t),f(e,t,n)}if(le(t)||oe(t))return t=bi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,za(t),n);if(t.$$typeof===S)return f(e,ca(e,t),n);Va(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case T:return n=Na(n),p(e,t,n,r)}if(le(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,za(n),r);if(n.$$typeof===S)return p(e,t,ca(e,n),r);Va(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case T:return r=Na(r),m(e,t,n,r,i)}if(le(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,za(r),i);if(r.$$typeof===S)return m(e,t,n,ca(t,r),i);Va(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&Fi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&Fi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&Fi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&Fi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&Fi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&Fi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===T&&Na(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ba(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=bi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=yi(o.type,o.key,o.props,null,e.mode,c),Ba(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=Ci(o,e.mode,c),c.return=e,e=c}return s(e);case T:return o=Na(o),b(e,r,o,c)}if(le(o))return h(e,r,o,c);if(oe(o)){if(l=oe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,za(o),c);if(o.$$typeof===S)return b(e,r,ca(e,o),c);Va(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=xi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ra=0;var i=b(e,t,n,r);return La=null,i}catch(t){if(t===Da||t===ka)throw t;var a=hi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ua=Ha(!0),Wa=Ha(!1),Ga=!1;function Ka(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ya(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=fi(e),di(e,null,n),t}return ci(e,r,t,n),fi(e)}function Xa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,st(e,n)}}function Za(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Qa=!1;function $a(){if(Qa){var e=va;if(e!==null)throw e}}function eo(e,t,n,r){Qa=!1;var i=e.updateQueue;Ga=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===_a&&(Qa=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ga=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function to(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function no(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)to(n[e],t)}var ro=pe(null),io=pe(0);function ao(e,t){e=Wl,k(io,e),k(ro,t),Wl=e|t.baseLanes}function oo(){k(io,Wl),k(ro,ro.current)}function so(){Wl=io.current,O(ro),O(io)}var co=pe(null),lo=null;function uo(e){var t=e.alternate;k(F,F.current&1),k(co,e),lo===null&&(t===null||ro.current!==null||t.memoizedState!==null)&&(lo=e)}function fo(e){k(F,F.current),k(co,e),lo===null&&(lo=e)}function po(e){e.tag===22?(k(F,F.current),k(co,e),lo===null&&(lo=e)):mo(e)}function mo(){k(F,F.current),k(co,co.current)}function ho(e){O(co),lo===e&&(lo=null),O(F)}var F=pe(0);function go(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _o=0,I=null,L=null,R=null,vo=!1,yo=!1,bo=!1,xo=0,So=0,Co=null,wo=0;function z(){throw Error(i(321))}function To(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!kr(e[n],t[n]))return!1;return!0}function Eo(e,t,n,r,i,a){return _o=a,I=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?Hs:Us,bo=!1,a=n(r,i),bo=!1,yo&&(a=Oo(t,n,r,i)),Do(e),a}function Do(e){E.H=Vs;var t=L!==null&&L.next!==null;if(_o=0,R=L=I=null,vo=!1,So=0,Co=null,t)throw Error(i(300));e===null||V||(e=e.dependencies,e!==null&&aa(e)&&(V=!0))}function Oo(e,t,n,r){I=e;var a=0;do{if(yo&&(Co=null),So=0,yo=!1,25<=a)throw Error(i(301));if(a+=1,R=L=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=Ws,o=t(n,r)}while(yo);return o}function ko(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?Fo(t):t,e=e.useState()[0],(L===null?null:L.memoizedState)!==e&&(I.flags|=1024),t}function Ao(){var e=xo!==0;return xo=0,e}function jo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Mo(e){if(vo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}vo=!1}_o=0,R=L=I=null,yo=!1,So=xo=0,Co=null}function No(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return R===null?I.memoizedState=R=e:R=R.next=e,R}function B(){if(L===null){var e=I.alternate;e=e===null?null:e.memoizedState}else e=L.next;var t=R===null?I.memoizedState:R.next;if(t!==null)R=t,L=e;else{if(e===null)throw I.alternate===null?Error(i(467)):Error(i(310));L=e,e={memoizedState:L.memoizedState,baseState:L.baseState,baseQueue:L.baseQueue,queue:L.queue,next:null},R===null?I.memoizedState=R=e:R=R.next=e}return R}function Po(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var t=So;return So+=1,Co===null&&(Co=[]),e=Ma(Co,e,t),t=I,(R===null?t.memoizedState:R.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?Hs:Us),e}function Io(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Fo(e);if(e.$$typeof===S)return sa(e)}throw Error(i(438,String(e)))}function Lo(e){var t=null,n=I.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=I.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Po(),I.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function Ro(e,t){return typeof t==`function`?t(e):t}function zo(e){return Bo(B(),L,e)}function Bo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(_o&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===_a&&(d=!0);else if((_o&p)===p){u=u.next,p===_a&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,I.lanes|=p,Gl|=p;f=u.action,bo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,I.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!kr(o,e.memoizedState)&&(V=!0,d&&(n=va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vo(e){var t=B(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);kr(o,t.memoizedState)||(V=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ho(e,t,n){var r=I,a=B(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!kr((L||a).memoizedState,n);if(s&&(a.memoizedState=n,V=!0),a=a.queue,ps(Go.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||R!==null&&R.memoizedState.tag&1){if(r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||_o&127||Uo(r,t,n)}return n}function Uo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=I.updateQueue,t===null?(t=Po(),I.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wo(e,t,n,r){t.value=n,t.getSnapshot=r,Ko(t)&&qo(e)}function Go(e,t,n){return n(function(){Ko(t)&&qo(e)})}function Ko(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kr(e,n)}catch{return!0}}function qo(e){var t=ui(e,2);t!==null&&hu(t,e,2)}function Jo(e){var t=No();if(typeof e==`function`){var n=e;if(e=n(),bo){We(!0);try{n()}finally{We(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:e},t}function Yo(e,t,n,r){return e.baseState=n,Bo(e,L,typeof r==`function`?r:Ro)}function Xo(e,t,n,r,a){if(Rs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Zo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Zo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Qo(e,t,s)}catch(n){es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Qo(e,t,a)}catch(n){es(e,t,n)}}function Qo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){$o(e,t,n)},function(n){return es(e,t,n)}):$o(e,t,n)}function $o(e,t,n){t.status=`fulfilled`,t.value=n,ts(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Zo(e,n)))}function es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ts(t),t=t.next;while(t!==r)}e.action=null}function ts(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ns(e,t){return t}function rs(e,t){if(N){var n=K.formState;if(n!==null){a:{var r=I;if(N){if(M){b:{for(var i=M,a=Hi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=cf(i.nextSibling),r=i.data===`F!`;break a}}Wi(r)}r=!1}r&&(t=n[0])}}return n=No(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:t},n.queue=r,n=Fs.bind(null,I,r),r.dispatch=n,r=Jo(!1),a=Ls.bind(null,I,!1,r.queue),r=No(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Xo.bind(null,I,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function is(e){return as(B(),L,e)}function as(e,t,n){if(t=Bo(e,t,ns)[0],e=zo(Ro)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Fo(t)}catch(e){throw e===Da?ka:e}else r=t;t=B();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(I.flags|=2048,cs(9,{destroy:void 0},os.bind(null,i,n),null)),[r,a,e]}function os(e,t){e.action=t}function ss(e){var t=B(),n=L;if(n!==null)return as(t,n,e);B(),t=t.memoizedState,n=B();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function cs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=I.updateQueue,t===null&&(t=Po(),I.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ls(){return B().memoizedState}function us(e,t,n,r){var i=No();I.flags|=e,i.memoizedState=cs(1|t,{destroy:void 0},n,r===void 0?null:r)}function ds(e,t,n,r){var i=B();r=r===void 0?null:r;var a=i.memoizedState.inst;L!==null&&r!==null&&To(r,L.memoizedState.deps)?i.memoizedState=cs(t,a,n,r):(I.flags|=e,i.memoizedState=cs(1|t,a,n,r))}function fs(e,t){us(8390656,8,e,t)}function ps(e,t){ds(2048,8,e,t)}function ms(e){I.flags|=4;var t=I.updateQueue;if(t===null)t=Po(),I.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function hs(e){var t=B().memoizedState;return ms({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function gs(e,t){return ds(4,2,e,t)}function _s(e,t){return ds(4,4,e,t)}function vs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ys(e,t,n){n=n==null?null:n.concat([e]),ds(4,4,vs.bind(null,t,e),n)}function bs(){}function xs(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&To(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ss(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&To(t,r[1]))return r[0];if(r=e(),bo){We(!0);try{e()}finally{We(!1)}}return n.memoizedState=[r,t],r}function Cs(e,t,n){return n===void 0||_o&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),I.lanes|=e,Gl|=e,n)}function ws(e,t,n,r){return kr(n,t)?n:ro.current===null?!(_o&42)||_o&1073741824&&!(J&261930)?(V=!0,e.memoizedState=n):(e=mu(),I.lanes|=e,Gl|=e,t):(e=Cs(e,n,r),kr(e,t)||(V=!0),e)}function Ts(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};E.T=s,Ls(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Is(e,t,xa(c,r),pu(e)):Is(e,t,r,pu(e))}catch(n){Is(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function Es(){}function Ds(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Os(e).queue;Ts(e,a,t,ue,n===null?Es:function(){return ks(e),n(r)})}function Os(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ks(e){var t=Os(e);t.next===null&&(t=e.alternate.memoizedState),Is(e,t.next.queue,{},pu())}function As(){return sa(Qf)}function js(){return B().memoizedState}function Ms(){return B().memoizedState}function Ns(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ja(n);var r=Ya(t,e,n);r!==null&&(hu(r,t,n),Xa(r,t,n)),t={cache:pa()},e.payload=t;return}t=t.return}}function Ps(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rs(e)?zs(t,n):(n=li(e,t,n,r),n!==null&&(hu(n,e,r),Bs(n,t,r)))}function Fs(e,t,n){Is(e,t,n,pu())}function Is(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rs(e))zs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,kr(s,o))return ci(e,t,i,0),K===null&&si(),!1}catch{}if(n=li(e,t,i,r),n!==null)return hu(n,e,r),Bs(n,t,r),!0}return!1}function Ls(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Rs(e)){if(t)throw Error(i(479))}else t=li(e,n,r,2),t!==null&&hu(t,e,2)}function Rs(e){var t=e.alternate;return e===I||t!==null&&t===I}function zs(e,t){yo=vo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,st(e,n)}}var Vs={readContext:sa,use:Io,useCallback:z,useContext:z,useEffect:z,useImperativeHandle:z,useLayoutEffect:z,useInsertionEffect:z,useMemo:z,useReducer:z,useRef:z,useState:z,useDebugValue:z,useDeferredValue:z,useTransition:z,useSyncExternalStore:z,useId:z,useHostTransitionStatus:z,useFormState:z,useActionState:z,useOptimistic:z,useMemoCache:z,useCacheRefresh:z};Vs.useEffectEvent=z;var Hs={readContext:sa,use:Io,useCallback:function(e,t){return No().memoizedState=[e,t===void 0?null:t],e},useContext:sa,useEffect:fs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),us(4194308,4,vs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return us(4194308,4,e,t)},useInsertionEffect:function(e,t){us(4,2,e,t)},useMemo:function(e,t){var n=No();t=t===void 0?null:t;var r=e();if(bo){We(!0);try{e()}finally{We(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=No();if(n!==void 0){var i=n(t);if(bo){We(!0);try{n(t)}finally{We(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ps.bind(null,I,e),[r.memoizedState,e]},useRef:function(e){var t=No();return e={current:e},t.memoizedState=e},useState:function(e){e=Jo(e);var t=e.queue,n=Fs.bind(null,I,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bs,useDeferredValue:function(e,t){return Cs(No(),e,t)},useTransition:function(){var e=Jo(!1);return e=Ts.bind(null,I,e.queue,!0,!1),No().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=I,a=No();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Uo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fs(Go.bind(null,r,o,e),[e]),r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,o,n,t),null),n},useId:function(){var e=No(),t=K.identifierPrefix;if(N){var n=Pi,r=Ni;n=(r&~(1<<32-Ge(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=wo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:As,useFormState:rs,useActionState:rs,useOptimistic:function(e){var t=No();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ls.bind(null,I,!0,n),n.dispatch=t,[e,t]},useMemoCache:Lo,useCacheRefresh:function(){return No().memoizedState=Ns.bind(null,I)},useEffectEvent:function(e){var t=No(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Us={readContext:sa,use:Io,useCallback:xs,useContext:sa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:zo,useRef:ls,useState:function(){return zo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){return ws(B(),L.memoizedState,e,t)},useTransition:function(){var e=zo(Ro)[0],t=B().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:is,useActionState:is,useOptimistic:function(e,t){return Yo(B(),L,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Us.useEffectEvent=hs;var Ws={readContext:sa,use:Io,useCallback:xs,useContext:sa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:Vo,useRef:ls,useState:function(){return Vo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){var n=B();return L===null?Cs(n,e,t):ws(n,L.memoizedState,e,t)},useTransition:function(){var e=Vo(Ro)[0],t=B().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:ss,useActionState:ss,useOptimistic:function(e,t){var n=B();return L===null?(n.baseState=e,[e,n.queue.dispatch]):Yo(n,L,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Ws.useEffectEvent=hs;function Gs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ks={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ja(r);i.payload=t,n!=null&&(i.callback=n),t=Ya(e,i,r),t!==null&&(hu(t,e,r),Xa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ja(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ya(e,i,r),t!==null&&(hu(t,e,r),Xa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ja(n);r.tag=2,t!=null&&(r.callback=t),t=Ya(e,r,n),t!==null&&(hu(t,e,n),Xa(t,e,n))}};function qs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ar(n,r)||!Ar(i,a):!0}function Js(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ks.enqueueReplaceState(t,t.state,null)}function Ys(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Xs(e){ri(e)}function Zs(e){console.error(e)}function Qs(e){ri(e)}function $s(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function tc(e,t,n){return n=Ja(n),n.tag=3,n.payload={element:null},n.callback=function(){$s(e,t)},n}function nc(e){return e=Ja(e),e.tag=3,e}function rc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){ec(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ic(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ia(t,n,a,!0),n=co.current,n!==null){switch(n.tag){case 31:case 13:return lo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Aa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Aa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(N)return t=co.current,t===null?(r!==Ui&&(t=Error(i(423),{cause:r}),Xi(Ti(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ti(r,n),a=tc(e.stateNode,r,a),Za(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ui&&(e=Error(i(422),{cause:r}),Xi(Ti(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ti(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=Ti(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=tc(n.stateNode,r,e),Za(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=nc(a),rc(a,e,n,r),Za(n,a),!1}n=n.return}while(n!==null);return!1}var ac=Error(i(461)),V=!1;function oc(e,t,n,r){t.child=e===null?Wa(t,null,n,r):Ua(t,e.child,n,r)}function sc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return oa(t),r=Eo(e,t,n,o,a,i),s=Ao(),e!==null&&!V?(jo(e,t,i),jc(e,t,i)):(N&&s&&Li(t),t.flags|=1,oc(e,t,r,i),t.child)}function cc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!gi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,lc(e,t,a,r,i)):(e=yi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Mc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ar:n,n(o,r)&&e.ref===t.ref)return jc(e,t,i)}return t.flags|=1,e=_i(a,r),e.ref=t.ref,e.return=t,t.child=e}function lc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ar(a,r)&&e.ref===t.ref)if(V=!1,t.pendingProps=r=a,Mc(e,i))e.flags&131072&&(V=!0);else return t.lanes=e.lanes,jc(e,t,i)}return _c(e,t,n,r,i)}function uc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return fc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ta(t,a===null?null:a.cachePool),a===null?oo():ao(t,a),po(t);else return r=t.lanes=536870912,fc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ta(t,null),oo(),mo(t)):(Ta(t,a.cachePool),ao(t,a),mo(t),t.memoizedState=null);return oc(e,t,i,n),t.child}function dc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function fc(e,t,n,r,i){var a=wa();return a=a===null?null:{parent:P._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ta(t,null),oo(),po(t),e!==null&&ia(e,t,r,!0),t.childLanes=i,null}function pc(e,t){return t=Ec({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function mc(e,t,n){return Ua(t,e.child,null,n),e=pc(t,t.pendingProps),e.flags|=2,ho(t),t.memoizedState=null,e}function hc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=pc(t,r),t.lanes=536870912,dc(null,e);if(fo(t),(e=M)?(e=rf(e,Hi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Si(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Wi(t);return t.lanes=536870912,null}return pc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(fo(t),a)if(t.flags&256)t.flags&=-257,t=mc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(V||ia(e,t,n,!1),a=(n&e.childLanes)!==0,V||a){if(r=K,r!==null&&(s=ct(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ui(e,s),hu(r,e,s),ac;Du(),t=mc(e,t,n)}else e=o.treeContext,M=cf(s.nextSibling),Bi=t,N=!0,Vi=null,Hi=!1,e!==null&&zi(t,e),t=pc(t,r),t.flags|=4096;return t}return e=_i(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function gc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function _c(e,t,n,r,i){return oa(t),n=Eo(e,t,n,r,void 0,i),r=Ao(),e!==null&&!V?(jo(e,t,i),jc(e,t,i)):(N&&r&&Li(t),t.flags|=1,oc(e,t,n,i),t.child)}function vc(e,t,n,r,i,a){return oa(t),t.updateQueue=null,n=Oo(t,r,n,i),Do(e),r=Ao(),e!==null&&!V?(jo(e,t,a),jc(e,t,a)):(N&&r&&Li(t),t.flags|=1,oc(e,t,n,a),t.child)}function yc(e,t,n,r,i){if(oa(t),t.stateNode===null){var a=pi,o=n.contextType;typeof o==`object`&&o&&(a=sa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ks,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ka(t),o=n.contextType,a.context=typeof o==`object`&&o?sa(o):pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Gs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ks.enqueueReplaceState(a,a.state,null),eo(t,r,a,i),$a(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ys(n,s);a.props=c;var l=a.context,u=n.contextType;o=pi,typeof u==`object`&&u&&(o=sa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Js(t,a,r,o),Ga=!1;var f=t.memoizedState;a.state=f,eo(t,r,a,i),$a(),l=t.memoizedState,s||f!==l||Ga?(typeof d==`function`&&(Gs(t,n,d,r),l=t.memoizedState),(c=Ga||qs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,qa(e,t),o=t.memoizedProps,u=Ys(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=pi,typeof l==`object`&&l&&(c=sa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Js(t,a,r,c),Ga=!1,f=t.memoizedState,a.state=f,eo(t,r,a,i),$a();var p=t.memoizedState;o!==d||f!==p||Ga||e!==null&&e.dependencies!==null&&aa(e.dependencies)?(typeof s==`function`&&(Gs(t,n,s,r),p=t.memoizedState),(u=Ga||qs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,gc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ua(t,e.child,null,i),t.child=Ua(t,null,n,i)):oc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=jc(e,t,i),e}function bc(e,t,n,r){return Ji(),t.flags|=256,oc(e,t,n,r),t.child}var xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sc(e){return{baseLanes:e,cachePool:Ea()}}function Cc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function wc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(F.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(N){if(a?uo(t):mo(t),(e=M)?(e=rf(e,Hi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=Si(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Wi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(mo(t),a=t.mode,c=Ec({mode:`hidden`,children:c},a),r=bi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(null,r)):(uo(t),Tc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(uo(t),t.flags&=-257,t=Dc(e,t,n)):t.memoizedState===null?(mo(t),c=r.fallback,a=t.mode,r=Ec({mode:`visible`,children:r.children},a),c=bi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ua(t,e.child,null,n),r=t.child,r.memoizedState=Sc(n),r.childLanes=Cc(e,s,n),t.memoizedState=xc,t=dc(null,r)):(mo(t),t.child=e.child,t.flags|=128,t=null);else if(uo(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Xi({value:r,source:null,stack:null}),t=Dc(e,t,n)}else if(V||ia(e,t,n,!1),s=(n&e.childLanes)!==0,V||s){if(s=K,s!==null&&(r=ct(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ui(e,r),hu(s,e,r),ac;af(c)||Du(),t=Dc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,M=cf(c.nextSibling),Bi=t,N=!0,Vi=null,Hi=!1,e!==null&&zi(t,e),t=Tc(t,r.children),t.flags|=4096);return t}return a?(mo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=_i(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=bi(c,a,n,null),c.flags|=2):c=_i(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,dc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=Sc(n):(a=c.cachePool,a===null?a=Ea():(l=P._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Cc(e,s,n),t.memoizedState=xc,dc(e.child,r)):(uo(t),n=e.child,e=n.sibling,n=_i(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Tc(e,t){return t=Ec({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Ec(e,t){return e=hi(22,e,null,t),e.lanes=0,e}function Dc(e,t,n){return Ua(t,e.child,null,n),e=Tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),na(e.return,t,n)}function kc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Ac(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=F.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,k(F,o),oc(e,t,r,n),r=N?ki:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Oc(e,n,t);else if(e.tag===19)Oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&go(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),kc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&go(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}kc(t,!0,n,null,a,r);break;case`together`:kc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function jc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ia(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=_i(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_i(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&aa(e))):!0}function Nc(e,t,n){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),ea(t,P,e.memoizedState.cache),Ji();break;case 27:case 5:be(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(uo(t),e=jc(e,t,n),e===null?null:e.sibling):wc(e,t,n):(uo(t),t.flags|=128,null);uo(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ia(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Ac(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),k(F,F.current),r)break;return null;case 22:return t.lanes=0,uc(e,t,n,t.pendingProps);case 24:ea(t,P,e.memoizedState.cache)}return jc(e,t,n)}function Pc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)V=!0;else{if(!Mc(e,n)&&!(t.flags&128))return V=!1,Nc(e,t,n);V=!!(e.flags&131072)}else V=!1,N&&t.flags&1048576&&Ii(t,ki,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Na(t.elementType),t.type=e,typeof e==`function`)gi(e)?(r=Ys(e,r),t.tag=1,t=yc(null,t,e,r,n)):(t.tag=0,t=_c(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=sc(null,t,e,r,n);break a}else if(a===ne){t.tag=14,t=cc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return _c(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ys(r,t.pendingProps),yc(e,t,r,a,n);case 3:a:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,qa(e,t),eo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ea(t,P,r),r!==o.cache&&ra(t,[P],n,!0),$a(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=bc(e,t,r,n);break a}else if(r!==a){a=Ti(Error(i(424)),t),Xi(a),t=bc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(M=cf(e.firstChild),Bi=t,N=!0,Vi=null,Hi=!0,n=Wa(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ji(),r===a){t=jc(e,t,n);break a}oc(e,t,r,n)}t=t.child}return t;case 26:return gc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(n=t.type,e=t.pendingProps,r=Bd(ge.current).createElement(n),r[mt]=t,r[ht]=e,Pd(r,n,e),j(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return be(t),e===null&&N&&(r=t.stateNode=ff(t.type,t.pendingProps,ge.current),Bi=t,Hi=!0,a=M,Zd(t.type)?(lf=a,M=cf(r.firstChild)):M=a),oc(e,t,t.pendingProps.children,n),gc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=tf(r,t.type,t.pendingProps,Hi),r===null?a=!1:(t.stateNode=r,Bi=t,M=cf(r.firstChild),Hi=!1,a=!0)),a||Wi(t)),be(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Eo(e,t,ko,null,null,n),Qf._currentValue=a),gc(e,t),oc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=nf(n,t.pendingProps,Hi),n===null?e=!1:(t.stateNode=n,Bi=t,M=null,e=!0)),e||Wi(t)),null;case 13:return wc(e,t,n);case 4:return ve(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ua(t,null,r,n):oc(e,t,r,n),t.child;case 11:return sc(e,t,t.type,t.pendingProps,n);case 7:return oc(e,t,t.pendingProps,n),t.child;case 8:return oc(e,t,t.pendingProps.children,n),t.child;case 12:return oc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,ea(t,t.type,r.value),oc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,oa(t),a=sa(a),r=r(a),t.flags|=1,oc(e,t,r,n),t.child;case 14:return cc(e,t,t.type,t.pendingProps,n);case 15:return lc(e,t,t.type,t.pendingProps,n);case 19:return Ac(e,t,n);case 31:return hc(e,t,n);case 22:return uc(e,t,n,t.pendingProps);case 24:return oa(t),r=sa(P),e===null?(a=wa(),a===null&&(a=K,o=pa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ka(t),ea(t,P,a)):((e.lanes&n)!==0&&(qa(e,t),eo(t,null,null,n),$a()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ea(t,P,r),r!==a.cache&&ra(t,[P],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ea(t,P,r))),oc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Fc(e){e.flags|=4}function Ic(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Pa=Aa,Oa}else e.flags&=-16777217}function Lc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Pa=Aa,Oa}function Rc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:nt(),e.lanes|=t,Yl|=t)}function zc(e,t){if(!N)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Bc(e,t,n){var r=t.pendingProps;switch(Ri(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return H(t),null;case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ta(P),ye(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(qi(t)?Fc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Yi())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Fc(t),o===null?(H(t),Ic(t,a,null,r,n)):(H(t),Lc(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(Fc(t),H(t),Lc(t,o)):(e=e.memoizedProps,e!==r&&Fc(t),H(t),Ic(t,a,e,r,n)),null;case 27:if(xe(t),n=ge.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}e=me.current,qi(t)?Gi(t,e):(e=ff(a,r,n),t.stateNode=e,Fc(t))}return H(t),null;case 5:if(xe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),null}if(o=me.current,qi(t))Gi(t,o);else{var s=Bd(ge.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[mt]=t,o[ht]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Fc(t)}}return H(t),Ic(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Fc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ge.current,qi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Bi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[mt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Wi(t,!0)}else e=Bd(e).createTextNode(r),e[mt]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=qi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[mt]=t}else Ji(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=Yi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ho(t),t):(ho(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=qi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[mt]=t}else Ji(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=Yi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ho(t),t):(ho(t),null)}return ho(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Rc(t,t.updateQueue),H(t),null);case 4:return ye(),e===null&&Sd(t.stateNode.containerInfo),H(t),null;case 10:return ta(t.type),H(t),null;case 19:if(O(F),r=t.memoizedState,r===null)return H(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)zc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=go(e),o!==null){for(t.flags|=128,zc(r,!1),e=o.updateQueue,t.updateQueue=e,Rc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)vi(n,e),n=n.sibling;return k(F,F.current&1|2),N&&Fi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ne()>tu&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304)}else{if(!a)if(e=go(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Rc(t,e),zc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!N)return H(t),null}else 2*Ne()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,zc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(H(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ne(),e.sibling=null,n=F.current,k(F,a?n&1|2:n&1),N&&Fi(t,r.treeForkCount),e);case 22:case 23:return ho(t),so(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&Rc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&O(Ca),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ta(P),H(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Vc(e,t){switch(Ri(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ta(P),ye(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xe(t),null;case 31:if(t.memoizedState!==null){if(ho(t),t.alternate===null)throw Error(i(340));Ji()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ho(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ji()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return O(F),null;case 4:return ye(),null;case 10:return ta(t.type),null;case 22:case 23:return ho(t),so(),e!==null&&O(Ca),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ta(P),null;case 25:return null;default:return null}}function Hc(e,t){switch(Ri(t),t.tag){case 3:ta(P),ye();break;case 26:case 27:case 5:xe(t);break;case 4:ye();break;case 31:t.memoizedState!==null&&ho(t);break;case 13:ho(t);break;case 19:O(F);break;case 10:ta(t.type);break;case 22:case 23:ho(t),so(),e!==null&&O(Ca);break;case 24:ta(P)}}function Uc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Wc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Gc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{no(t,n)}catch(t){Z(e,e.return,t)}}}function Kc(e,t,n){n.props=Ys(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function qc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Jc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Yc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Xc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[ht]=t}catch(t){Z(e,e.return,t)}}function Zc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Qc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Zc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=sn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(el(e,t,n),e=e.sibling;e!==null;)el(e,t,n),e=e.sibling}function tl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[mt]=e,t[ht]=n}catch(t){Z(e,e.return,t)}}var nl=!1,U=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Pr(e),Fr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ys(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Uc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ys(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Gc(n),r&512&&qc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{no(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&tl(n);case 26:case 5:xl(e,n),t===null&&r&4&&Yc(n),r&512&&qc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||nl,!r){t=t!==null&&t.memoizedState!==null||U,i=nl;var a=U;nl=r,(U=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),nl=i,U=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&St(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Ue&&typeof Ue.onCommitFiberUnmount==`function`)try{Ue.onCommitFiberUnmount(He,n)}catch{}switch(n.tag){case 26:U||Jc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Jc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:U||Jc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Wc(2,n,t),U||Wc(4,n,t),ul(e,t,n);break;case 1:U||(Jc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Kc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,ul(e,t,n),U=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Wc(3,e,e.return),Uc(3,e),Wc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&64&&nl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[xt]||o[mt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[mt]=e,j(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[mt]=e,j(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Xc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),n!==null&&r&4&&Xc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(U||n===null||Jc(n,n.return)),e.flags&32){a=e.stateNode;try{Qt(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Xc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Ne()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=nl,d=U;if(nl=u||a,U=d||l,gl(t,e),U=d,nl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||nl||U||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Zc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;el(e,Qc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(Qt(o,``),n.flags&=-33),el(e,Qc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;$c(e,Qc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Wc(4,t,t.return),Sl(t);break;case 1:Jc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Kc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:Jc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Uc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)to(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Gc(a),qc(a,a.return);break;case 27:tl(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Yc(a),qc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),qc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ma(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ma(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Uc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ma(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Uc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Wc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Wc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Wc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ma(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=sa(P),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return sa(P).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:E.T===null?dt():dd()}function mu(){if(Jl===0)if(!(J&536870912)||N){var e=Xe;Xe<<=1,!(Xe&3932160)&&(Xe=262144),Jl=e}else Jl=536870912;return e=co.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),it(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||et(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Ne(),10<a)){if(yu(r,t,Jl,!Vl),$e(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:sn},Ml(t,a,d);var m=(a&62914560)===a?$l-Ne():(a&4194048)===a?eu-Ne():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!kr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ge(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ot(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,$i=Qi=null,Mo(e),La=null,Ra=0,e=q;for(;e!==null;)Hc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=_i(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=et(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ge(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,si(),n}function Cu(e,t){I=null,E.H=Vs,t===Da||t===ka?(t=Fa(),Y=3):t===Oa?(t=Fa(),Y=4):Y=t===ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,$s(e,Ti(t,e.current)))}function wu(){var e=co.current;return e===null?!0:(J&4194048)===J?lo===null:(J&62914560)===J||J&536870912?e===lo:!1}function Tu(){var e=E.H;return E.H=Vs,e===null?Vs:e}function Eu(){var e=E.A;return E.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&co.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:co.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,$i=Qi=null,G=r,E.H=i,E.A=a,q===null&&(K=null,J=0,si()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Ne()+500,Su(e,t)):Hl=et(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(ja(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:ja(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return $i=Qi=null,E.H=r,E.A=a,G=n,q===null?(K=null,J=0,si(),X):0}function ju(){for(;q!==null&&!je();)Mu(q)}function Mu(e){var t=Pc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=vc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=vc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Mo(t);default:Hc(n,t),t=q=vi(t,Wl),t=Pc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){$i=Qi=null,Mo(t),La=null,Ra=0;var i=t.return;try{if(ic(e,i,t,n,J)){X=1,$s(e,Ti(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,$s(e,Ti(n,e.current)),q=null;return}t.flags&32768?(N||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=co.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=Bc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Vc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=oi,at(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Le,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=E.T,E.T=null,a=D.p,D.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,D.p=a,E.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Pr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Nr(s.ownerDocument.documentElement,s)){if(c!==null&&Fr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Mr(s,h),v=Mr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,D.p=r,E.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,D.p=r,E.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Me();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ut(n),t=t.stateNode,Ue&&typeof Ue.onCommitFiberRoot==`function`)try{Ue.onCommitFiberRoot(He,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=E.T,i=D.p,D.p=2,E.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{E.T=t,D.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ma(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ut(su),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),Ue&&typeof Ue.onPostCommitFiberRoot==`function`)try{Ue.onPostCommitFiberRoot(He,o)}catch{}return!0}finally{D.p=a,E.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ti(n,t),t=tc(e.stateNode,t,2),e=Ya(e,t,2),e!==null&&(it(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ti(n,e),n=nc(2),r=Ya(t,n,2),r!==null&&(rc(n,r,t,e),it(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Ne()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=nt()),e=ui(e,t),e!==null&&(it(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return ke(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ge(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=$e(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||et(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Ne(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ge(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=tt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=$e(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ae(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||et(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ae(r),ut(n)){case 2:case 8:n=Ie;break;case 32:n=Le;break;case 268435456:n=ze;break;default:n=Le}return r=cd.bind(null,e),n=ke(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ae(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=$e(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Ne()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?ke(Fe,ad):od()})}function dd(){if(nd===0){var e=_a;e===0&&(e=Ye,Ye<<=1,!(Ye&261888)&&(Ye=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:on(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[ht]||null).action),o=r.submitter;o&&(t=(t=o[ht]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new On(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ds(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ds(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ti.length;hd++){var gd=ti[hd];ni(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ni(qr,`onAnimationEnd`),ni(Jr,`onAnimationIteration`),ni(Yr,`onAnimationStart`),ni(`dblclick`,`onDoubleClick`),ni(`focusin`,`onFocus`),ni(`focusout`,`onBlur`),ni(Xr,`onTransitionRun`),ni(Zr,`onTransitionStart`),ni(Qr,`onTransitionCancel`),ni($r,`onTransitionEnd`),At(`onMouseEnter`,[`mouseout`,`mouseover`]),At(`onMouseLeave`,[`mouseout`,`mouseover`]),At(`onPointerEnter`,[`pointerout`,`pointerover`]),At(`onPointerLeave`,[`pointerout`,`pointerover`]),kt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),kt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),kt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),kt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),kt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),kt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[_t];n===void 0&&(n=t[_t]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,Dt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!_n||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Ct(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}mn(function(){var r=a,i=ln(n),s=[];a:{var c=ei.get(e);if(c!==void 0){var l=On,u=e;switch(e){case`keypress`:if(Cn(n)===0)break a;case`keydown`:case`keyup`:l=Kn;break;case`focusin`:u=`focus`,l=Ln;break;case`focusout`:u=`blur`,l=Ln;break;case`beforeblur`:case`afterblur`:l=Ln;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Fn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=In;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Jn;break;case qr:case Jr:case Yr:l=Rn;break;case $r:l=Yn;break;case`scroll`:case`scrollend`:l=An;break;case`wheel`:l=Xn;break;case`copy`:case`cut`:case`paste`:l=zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=qn;break;case`toggle`:case`beforetoggle`:l=Zn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=hn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==cn&&(u=n.relatedTarget||n.fromElement)&&(Ct(u)||u[gt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Ct(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Fn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=qn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Tt(l),h=u==null?c:Tt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Ct(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Tt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=_r;else if(dr(c))if(vr)v=Dr;else{v=Tr;var y=wr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&nn(r.elementType)&&(v=_r):v=Er;if(v&&=v(e,r)){fr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Jt(c,`number`,c.value)}switch(y=r?Tt(r):window,e){case`focusin`:(dr(y)||y.contentEditable===`true`)&&(Lr=y,Rr=r,zr=null);break;case`focusout`:zr=Rr=Lr=null;break;case`mousedown`:Br=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Br=!1,Vr(s,n,i);break;case`selectionchange`:if(Ir)break;case`keydown`:case`keyup`:Vr(s,n,i)}var b;if($n)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else sr?ar(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(nr&&n.locale!==`ko`&&(sr||x!==`onCompositionStart`?x===`onCompositionEnd`&&sr&&(b=Sn()):(yn=i,bn=`value`in yn?yn.value:yn.textContent,sr=!0)),y=Ed(r,x),0<y.length&&(x=new Bn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=or(n),b!==null&&(x.data=b)))),(b=tr?cr(e,n):lr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Bn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=hn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=hn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=hn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=hn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||Qt(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&Qt(e,``+r);break;case`className`:It(e,`class`,r);break;case`tabIndex`:It(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:It(e,n,r);break;case`style`:tn(e,r,o);break;case`data`:if(t!==`object`){It(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=on(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=on(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=sn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=on(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Ft(e,`popover`,r);break;case`xlinkActuate`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Lt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Lt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Lt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Lt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ft(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=rn.get(n)||n,Ft(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:tn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?Qt(e,r):(typeof r==`number`||typeof r==`bigint`)&&Qt(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=sn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!Ot.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[ht]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ft(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}qt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Yt(e,!!r,n,!0):Yt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Zt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(nn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Kt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Yt(e,!!n,n?[]:``,!1):Yt(e,!!n,t,!0)):Yt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Xt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(nn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[xt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),St(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[xt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);St(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=D.d;D.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=wt(e);t!==null&&t.tag===5&&t.type===`form`?ks(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Gt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),j(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Gt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Gt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Gt(n.imageSizes)+`"]`)):i+=`[href="`+Gt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),j(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Gt(r)+`"][href="`+Gt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),j(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Et(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);j(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Et(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),j(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Et(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),j(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ge.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Et(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Et(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Et(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Gt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),j(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Gt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Gt(n.href)+`"]`);if(r)return t.instance=r,j(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),j(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,j(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),j(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,j(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),j(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[xt]||a[mt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,j(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),j(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rt(0),this.hiddenUpdates=rt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=hi(3,null,null,t),e.current=a,a.stateNode=e,t=pa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ka(a),e}function tp(e){return e?(e=pi,e):pi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ja(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ya(e,r,t),n!==null&&(hu(n,e,t),Xa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ui(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=lt(t);var n=ui(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,up(e,t,n,r)}finally{D.p=a,E.T=i}}function lp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,up(e,t,n,r)}finally{D.p=a,E.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=wt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=Qe(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ge(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Ne()+500,id(0,!1))}}break;case 31:case 13:s=ui(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=ln(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Ct(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Pe()){case Fe:return 2;case Ie:return 8;case Le:case Re:return 32;case ze:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=wt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Ct(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,ft(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,ft(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);cn=r,n.target.dispatchEvent(r),cn=null}else return t=wt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=wt(n);a!==null&&(e.splice(t,3),t-=3,Ds(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ht]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ht]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[gt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=dt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{He=zp.inject(Rp),Ue=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Xs,s=Zs,c=Qs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[gt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),v=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),y=e=>{let t=v(e);return t.charAt(0).toUpperCase()+t.slice(1)},b=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),x=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},ee={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},S=c(u()),C=(0,S.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,S.createElement)(`svg`,{ref:c,...ee,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:b(`lucide`,i),...!a&&!x(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,S.createElement)(e,t)),...Array.isArray(a)?a:[a]])),w=(e,t)=>{let n=(0,S.forwardRef)(({className:n,...r},i)=>(0,S.createElement)(C,{ref:i,iconNode:t,className:b(`lucide-${_(y(e))}`,`lucide-${e}`,n),...r}));return n.displayName=y(e),n},te=w(`badge-check`,[[`path`,{d:`M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z`,key:`3c2336`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),ne=w(`book-open`,[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,key:`ruj8y`}]]),T=w(`briefcase`,[[`path`,{d:`M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,key:`jecpp`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]),re=w(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),ie=w(`chevron-right`,[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]),ae=w(`circle-question-mark`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3`,key:`1u773s`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]]),oe=w(`clipboard-list`,[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`M12 11h4`,key:`1jrz19`}],[`path`,{d:`M12 16h4`,key:`n85exb`}],[`path`,{d:`M8 11h.01`,key:`1dfujw`}],[`path`,{d:`M8 16h.01`,key:`18s6g9`}]]),se=w(`clock-3`,[[`path`,{d:`M12 6v6h4`,key:`135r8i`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]),ce=w(`file-question-mark`,[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3`,key:`mhlwft`}]]),le=w(`fingerprint-pattern`,[[`path`,{d:`M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4`,key:`1nerag`}],[`path`,{d:`M14 13.12c0 2.38 0 6.38-1 8.88`,key:`o46ks0`}],[`path`,{d:`M17.29 21.02c.12-.6.43-2.3.5-3.02`,key:`ptglia`}],[`path`,{d:`M2 12a10 10 0 0 1 18-6`,key:`ydlgp0`}],[`path`,{d:`M2 16h.01`,key:`1gqxmh`}],[`path`,{d:`M21.8 16c.2-2 .131-5.354 0-6`,key:`drycrb`}],[`path`,{d:`M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2`,key:`1tidbn`}],[`path`,{d:`M8.65 22c.21-.66.45-1.32.57-2`,key:`13wd9y`}],[`path`,{d:`M9 6.8a6 6 0 0 1 9 5.2v2`,key:`1fr1j5`}]]),E=w(`key-round`,[[`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,key:`1s6t7t`}],[`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`w0ekpg`}]]),D=w(`lightbulb`,[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]),ue=w(`lock-keyhole`,[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]),de=w(`map`,[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`,key:`169xi5`}],[`path`,{d:`M15 5.764v15`,key:`1pn4in`}],[`path`,{d:`M9 3.236v15`,key:`1uimfh`}]]),fe=w(`message-circle`,[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]),pe=w(`package-open`,[[`path`,{d:`M12 22v-9`,key:`x3hkom`}],[`path`,{d:`M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z`,key:`2ntwy6`}],[`path`,{d:`M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13`,key:`1pmm1c`}],[`path`,{d:`M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z`,key:`12ttoo`}]]),O=w(`pin`,[[`path`,{d:`M12 17v5`,key:`bb1du9`}],[`path`,{d:`M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z`,key:`1nkz8b`}]]),k=w(`refresh-ccw`,[[`path`,{d:`M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`14sxne`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}],[`path`,{d:`M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16`,key:`1hlbsb`}],[`path`,{d:`M16 16h5v5`,key:`ccwih5`}]]),me=w(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),he=w(`send`,[[`path`,{d:`M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,key:`1ffxy3`}],[`path`,{d:`m21.854 2.147-10.94 10.939`,key:`12cjpa`}]]),ge=w(`sparkles`,[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]]),_e=w(`stamp`,[[`path`,{d:`M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13`,key:`i9gjdv`}],[`path`,{d:`M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z`,key:`1vzg3v`}],[`path`,{d:`M5 22h14`,key:`ehvnwv`}]]),ve=w(`target`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`6`,key:`1vlfrh`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]),ye=w(`users`,[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]),be=w(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),xe=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.jsx=n,e.jsxs=n})),Se=o(((e,t)=>{t.exports=xe()})),Ce=g(),A=Se(),we=5,Te=[`E01`,`E02`,`E03`,`E04`,`E05`,`E06`],Ee=[`ST-park`,`ST-oh`,`ST-han`,`ST-seo`],De=[`E23`,`E24`],Oe=new Set([`E02`,`E04`,`E07`,`E08`,`E09`,`E10`,`E17`,`E23`,`E24`]),ke=102,Ae={기본:`#2F5D50`,문서:`#8A6A4F`,시간:`#3A6EA5`,장소:`#3E7C59`,물건:`#B6802A`,진술:`#6C5B9E`,동기:`#B5546A`,상태:`#2E8B8B`,관계:`#8A6A4F`,반박:`#C0392B`},je={park:{id:`park`,name:`박솔`,age:58,role:`시설 관리`,order:1,avatar:`朴`,accent:`#7A4F2B`,suspicion:92,function:`강한 미끼`,intro:`30년 근속. 만능키를 차고 다니며 모든 자물쇠를 관리한다.`,statement:`정전되자마자 원장님 무전 받고 배전반으로 갔지요. 퓨즈 갈고 15시 24분에 복구했습니다. 내 30년에 이런 일은 처음이오.`},oh:{id:`oh`,name:`오미자`,age:55,role:`주방장`,order:2,avatar:`吳`,accent:`#9D5C48`,suspicion:68,function:`물증 미끼`,intro:`음식 솜씨로 유명하다. 아침 입소식 계단에서 발목을 접질려 붕대를 감았다.`,statement:`주방에서 계속 화채 만들었어요. 발목도 이런데 어딜 가요.`},han:{id:`han`,name:`한가람`,age:33,role:`체험활동 강사`,order:3,avatar:`韓`,accent:`#5C628E`,suspicion:76,function:`동기 미끼`,intro:`공예와 레크리에이션 담당. 20년 전 이 수련원 캠프 참가자 출신이다.`,statement:`전 운동장 무대에 있었어요, 80명이 봤죠. 솔직히 그 트로피 전 별로 안 좋아해요. 그래도 가져갈 이유는 없죠.`},seo:{id:`seo`,name:`서다민`,age:26,role:`행정 담당`,order:4,avatar:`徐`,accent:`#2F5D50`,suspicion:38,function:`정답 후보`,intro:`입사 3개월 차 막내. 오늘 입소식 트로피 전시와 비품 입고 확인을 맡았다.`,statement:`정전 동안 사무실에서 손전등 켜고 서류 정리했어요. 혼자였고요. 트로피가 없어졌다니… 시상식 전엔 꼭 찾아야 해요.`}},Me={"ST-park":{id:`ST-park`,type:`statement`,suspect:`park`,title:`박솔 1차 진술`,tags:[`진술`],body:je.park.statement},"ST-oh":{id:`ST-oh`,type:`statement`,suspect:`oh`,title:`오미자 1차 진술`,tags:[`진술`],body:je.oh.statement},"ST-han":{id:`ST-han`,type:`statement`,suspect:`han`,title:`한가람 1차 진술`,tags:[`진술`],body:je.han.statement},"ST-seo":{id:`ST-seo`,type:`statement`,suspect:`seo`,title:`서다민 1차 진술`,tags:[`진술`],body:je.seo.statement}},Ne={E01:{id:`E01`,title:`사건 개요`,tags:[`기본`],place:`브리핑`,caseOverview:{headline:`황금 솔방울상 실종`,summary:`17:30, 시상 준비 중 본관 로비 진열장이 비어 있는 것이 확인되었습니다.`,metrics:[{value:`30년`,label:`수련원 전통`,detail:`황금 솔방울상`},{value:`19:00`,label:`시상 예정`,detail:`캠프파이어`},{value:`17:30`,label:`실종 발견`,detail:`진열장 비어 있음`}],flow:[{label:`수여`,title:`최우수 모둠 상`,detail:`매 기수 캠프파이어에서 수여`},{label:`발견`,title:`진열장 공백`,detail:`송백호 원장이 시상 준비 중 확인`},{label:`소문`,title:`진짜 금이라 비싸다`,detail:`학생들 사이에 확산`}]},body:`푸른솔 수련원 30년 전통 '황금 솔방울상'. 매 기수 최우수 모둠에게 캠프파이어에서 수여. 오늘 19:00 시상 예정. 17:30 송백호 원장이 시상식 준비차 진열장을 열려다 트로피가 사라진 것을 발견. 학생들 사이엔 "진짜 금이라 비싸다"는 소문이 있다.`},E02:{id:`E02`,title:`오늘의 일정표`,tags:[`기본`,`문서`],place:`게시판`,schedule:[{time:`11:40`,title:`입소식`,detail:`트로피 전시·회수`,owner:`행정 서다민`,emphasis:!0},{time:`12:00`,title:`점심`,detail:`배식`,owner:`오미자`},{time:`13:00`,title:`체험①`,detail:`공예·숲 트레킹`,owner:`한가람`},{time:`15:00`,title:`간식·리허설`,detail:`운동장 장기자랑 준비`,owner:`한가람`},{time:`15:30`,title:`오리엔티어링`,detail:`야외 활동`},{time:`19:00`,title:`캠프파이어·시상식`,detail:`황금 솔방울상 수여 예정`,emphasis:!0}],scheduleNote:`시설 상시 점검: 박솔`,body:`11:40 입소식 — 트로피 전시·회수 담당: 행정 서다민 / 12:00 점심 — 배식: 오미자 / 13:00 체험① 공예(한가람)·숲 트레킹 / 15:00 간식·장기자랑 리허설(운동장, 진행: 한가람) / 15:30 오리엔티어링 / 19:00 캠프파이어·시상식 / 시설 상시 점검: 박솔.`},E03:{id:`E03`,title:`로비 CCTV 기록 요약`,tags:[`시간`],place:`브리핑`,cctvGap:`15:05-15:25 기록 공백`,cctvLog:[{time:`12:13`,title:`진열장 잠금`,detail:`서다민이 트로피를 넣고 잠금`,status:`LOCKED`},{time:`14:02`,title:`유리 확인`,detail:`서다민이 진열장 유리를 닦음`,status:`CHECK`},{time:`15:03`,title:`마지막 정상 화면`,detail:`트로피 정상으로 보임`,status:`LAST OK`,tone:`clear`},{time:`15:05`,title:`정전`,detail:`카메라 꺼짐`,status:`NO SIGNAL`,tone:`blackout`},{time:`15:25`,title:`복구`,detail:`진열장이 비어 있음`,status:`EMPTY`,tone:`alert`},{time:`15:25 이후`,title:`이동 다수`,detail:`트로피 든 사람 없음`,status:`NO CARRY`}],body:`12:13 서다민이 트로피를 진열장에 넣고 잠금 / 14:02 서다민이 진열장 유리를 닦음 / 15:03 마지막 화면 — 트로피 정상으로 보임 / 15:05 정전으로 꺼짐 / 15:25 복구 — 진열장이 비어 있음 / 15:25 이후엔 이동하는 학생·교사 다수, 트로피를 든 사람은 없음.`},E04:{id:`E04`,title:`진열장과 열쇠`,tags:[`물건`],place:`브리핑`,lockEvidence:{summary:`파손 없이 잠긴 진열장`,takeaway:`강제로 연 흔적보다 열쇠 사용 가능성을 먼저 대조해야 합니다.`,findings:[{label:`상태`,title:`잠긴 채 발견`,detail:`진열장 문은 닫혀 있고 잠금 상태`},{label:`파손`,title:`깨짐·흠집 없음`,detail:`유리와 자물쇠 모두 손상 흔적 없음`},{label:`흔적`,title:`옅은 기름기`,detail:`자물쇠 표면에 미세한 윤기`,tone:`trace`}],keys:[{source:`사무실 열쇠함`,marker:`노란 끈 + 작은 방울`,access:`보관 열쇠`},{source:`박솔 만능키 꾸러미`,marker:`가죽끈, 방울 없음`,access:`개인 소지`,tone:`master`}]},body:`진열장은 잠긴 상태로 발견. 유리 깨짐·자물쇠 흠집 없음. 자물쇠에 옅은 기름기. 열쇠는 단 2개 — ① 사무실 열쇠함 보관(노란 끈+작은 방울) ② 박솔의 만능키 꾸러미(가죽끈, 방울 없음).`},E05:{id:`E05`,title:`로비 바닥 조사`,tags:[`장소`],place:`로비`,floorEvidence:{summary:`발자국은 진열장을 지나치지 않았습니다.`,route:{from:`주방 쪽 문`,to:`뒷문`,note:`흰 가루 발자국이 곧장 이어짐`},distance:`진열장과 1.5m 이상 이격`,findings:[{label:`흔적`,title:`흰 가루 발자국`,detail:`전분 추정, 주방 쪽 문에서 시작`,tone:`powder`},{label:`동선`,title:`진열장 접근 없음`,detail:`진열장에서 1.5m 이상 떨어져 지나감`},{label:`물건`,title:`분홍 고무장갑 왼쪽`,detail:`발자국 옆에서 발견`,tone:`glove`}]},body:`흰 가루(전분 추정) 발자국이 주방 쪽 문에서 뒷문으로 곧장 이어짐. 발자국은 진열장에서 1.5m 이상 떨어져 지나감. 발자국 옆에 분홍 고무장갑 왼쪽 1개.`},E06:{id:`E06`,title:`보건실 학생 1차 진술`,tags:[`진술`],place:`보건실`,body:`"배탈 나서 2시 50분부터 혼자 누워 있었어요. 정전 때 무서워서 문틈으로 봤는데, 깜깜한데 사람이 두 번 지나갔어요. 처음 사람은 느릿느릿 뒷문 쪽으로 갔고, 한참 뒤 두 번째 사람은 진열장 앞에 멈춰 섰다가 옆문으로 나갔어요."`},E07:{id:`E07`,title:`별관 2층 비품창고`,tags:[`장소`,`물건`],place:`비품창고`,body:`공예 비품 선반은 정돈됨. 순간접착제 11개. 바닥에 떨어져 굳은 접착제 방울 몇 개. 선반 위 상자들엔 먼지가 쌓였는데 '색종이'라고 적힌 상자 하나만 먼지가 닦여 있음. 창고는 평소 잠그지 않음. 글루건이 충전 거치대에서 빠진 채 작업대에 놓여 있음.`},E08:{id:`E08`,title:`서다민의 업무 수첩`,tags:[`문서`],place:`소지품`,body:`오늘 칸 — "트로피 광내기(원장님 지시) / 공예 비품 입고 확인(순간접착제 12) / ★18:30 꼭 잊지 말 것". 수첩 갈피에 지난주 '비품 주문 실수 시말서' 사본이 끼워져 있음.`},E09:{id:`E09`,title:`서다민의 손`,tags:[`상태`],place:`소지품`,body:`오른손 엄지와 검지에 투명한 막 같은 것이 얇게 굳어 있음. 본인은 "풀 만졌나 봐요"라고 함.`},E10:{id:`E10`,title:`사무실 조사`,tags:[`물건`,`반박`],place:`사무실`,body:`열쇠함에 진열장 열쇠(방울 끈)가 제자리에 걸려 있음. 단, 열쇠함 잠금장치는 오래전부터 고장 — 사무실에 들어올 수 있는 사람이면 누구나 꺼낼 수 있음. 쓰레기통에 금색 가루가 묻은 극세사 천 1장.`},E11:{id:`E11`,title:`박솔의 소지품`,tags:[`물건`],place:`소지품`,body:`허리춤에 만능키 꾸러미(가죽끈, 방울 없음). 작업복 주머니에 끊어진 퓨즈 1개와 절연 장갑.`},E12:{id:`E12`,title:`박솔의 작업일지`,tags:[`문서`,`동기`],place:`소지품`,body:`"(그제) 로비 진열장 자물쇠 뻑뻑 — 기름칠 완료" / "(어제) 리모델링 폐기 목록 수령 — 트로피·옛 현판 포함?! 절대 반대. 원장님 설득할 것."`},E13:{id:`E13`,title:`자재창고`,tags:[`물건`,`동기`],place:`자재창고`,body:`사포질 중인 미완성 나무 진열대. 치수를 재 보면 황금 솔방울상이 꼭 맞게 들어감. 옆에 니스 통.`},E14:{id:`E14`,title:`생수 배달 기사 전화 확인`,tags:[`진술`,`시간`],place:`뒤뜰`,body:`"15시 14분에 박솔 님 사인 받았어요. 전표에 시각이 찍혀 있고요. 제가 15시 20분쯤 떠날 때까지 그분은 계속 배전반 앞에서 퓨즈를 만지고 계셨습니다." (사인·시각이 찍힌 전표 사본 첨부)`},E15:{id:`E15`,title:`한가람의 가방`,tags:[`문서`,`동기`],place:`소지품`,body:`원장 제출용 건의서 초안 — "황금 솔방울상은 한 모둠만 기쁘게 합니다. 폐지하고 모두가 받는 '모두의 별'을 신설합시다."`},E16:{id:`E16`,title:`역대 캠프 사진 앨범`,tags:[`관계`,`동기`],place:`별관 강당`,body:`20년 전 사진 속 1등 모둠에 어린 한가람이 있다. 캡션 — "수상 취소(규칙 위반 실격)".`},E17:{id:`E17`,title:`공예 비품 인수증`,tags:[`문서`],place:`공예실`,body:`"순간접착제 12개 — 14:55 비품창고 입고. 인수: 한가람 / 행정 확인: 서다민(사인)."`},E18:{id:`E18`,title:`담임 선생님 휴대폰 사진 3장`,tags:[`시간`,`반박`],place:`운동장`,body:`① 15:07 조회대에서 마이크 잡은 한가람 ② 15:13 학생들 사이에서 간식 나눠 주는 한가람 ③ 15:21 조회대 위 한가람. (시각은 사진 정보에 자동 기록.)`},E19:{id:`E19`,title:`오미자의 소지품`,tags:[`물건`],place:`소지품`,body:`앞치마 주머니에 마른 멸치 부스러기. 휴대폰 배경화면은 갈색 줄무늬 길고양이 사진.`},E20:{id:`E20`,title:`주방 조사`,tags:[`물건`,`시간`],place:`주방`,body:`분홍 고무장갑이 오른쪽만 걸려 있음. 빙수기와 온수기가 같은 멀티탭에 꽂혀 있고, 차단기 옆 메모 — "주방 회로 또 과부하 주의 — 박솔". 어제도 같은 조합으로 한 번 내려간 적이 있다고 함.`},E21:{id:`E21`,title:`뒷문 밖 화단`,tags:[`장소`,`반박`],place:`뒤뜰`,body:`화단 뒤에 플라스틱 사료 그릇, 그 안에 마른 멸치 몇 마리. 근처에서 갈색 줄무늬 고양이가 어슬렁거림.`},E22:{id:`E22`,title:`간식 도우미 학생 2명`,tags:[`진술`,`시간`],place:`식당`,body:`"15시 8분쯤 수레 가지러 주방에 갔는데 주방장님이 안 계셨어요. 15시 16분쯤 다시 갔을 땐 계셨는데 숨이 좀 차 보였어요."`},E23:{id:`E23`,title:`분실물함의 금색 조각`,tags:[`반박`,`물건`],place:`결정`,body:`점심 직후 13:05쯤 박솔이 본관 복도를 쓸다 주워 분실물함에 넣어 둔 손톱만 한 금색 조각. 단면은 하얀 석고. 트로피 솔방울 꼭지의 비늘 모양과 닮았다.`},E24:{id:`E24`,title:`보건실 학생 2차 진술 + 휴대폰`,tags:[`진술`,`시간`],place:`결정`,body:`"두 번째 사람이요 — 딸랑딸랑 작은 방울 소리가 났어요. 휴대폰 불빛 같은 걸로 진열장 위 칸을 비추더니, 뭔가를 품에 안고 옆문으로 나갔어요. 제가 엄마한테 '정전됐어' 문자 보낸 직후였어요." 문자 발신 기록: 15:13.`}},Pe=Object.freeze([`E06`,`E07`,`E08`,`E09`,`E10`,`E11`,`E12`,`E13`,`E14`,`E15`,`E16`,`E17`,`E18`,`E19`,`E20`,`E21`,`E22`,`E23`,`E24`]),Fe=new Set([`route`,`object`,`document`,`comparison`,`timeline`,`contradiction`,`decision`]),Ie={E06:{layout:`route`,label:`증언 동선`,summary:`정전 중 목격된 두 번의 이동을 서로 다른 경로로 분리해 봅니다.`,nodes:[`문틈`,`첫 그림자`,`뒷문`,`두 번째`,`진열장`,`옆문`],markers:[{label:`1차`,title:`느릿느릿 이동`,detail:`뒷문 방향`},{label:`2차`,title:`진열장 앞 정지`,detail:`옆문으로 이탈`}],points:[{label:`관찰자`,title:`보건실 학생`,detail:`14:50부터 혼자 누워 있음`},{label:`핵심`,title:`두 번 지나감`,detail:`한 명의 연속 이동으로 보기 어려움`},{label:`구분`,title:`뒷문 vs 옆문`,detail:`목적지가 서로 다름`}]},E07:{layout:`object`,label:`창고 감식`,summary:`접착제 수량, 먼지 흔적, 빠진 글루건을 한 장의 작업대 보드로 묶습니다.`,items:[{label:`순간접착제`,value:`11개`,detail:`인수증 수량과 대조 필요`},{label:`굳은 방울`,value:`바닥`,detail:`최근 사용 흔적`},{label:`색종이 상자`,value:`먼지 닦임`,detail:`특정 상자만 손댄 흔적`},{label:`글루건`,value:`거치대 밖`,detail:`작업대에 놓임`}],points:[{label:`공간`,title:`평소 잠그지 않음`,detail:`접근 자체는 넓게 열려 있음`},{label:`물증`,title:`접착제 체인`,detail:`수량과 잔여 흔적을 함께 봐야 함`}]},E08:{layout:`document`,label:`업무 수첩`,summary:`오늘 할 일과 별표가 붙은 18:30 메모를 분리해 읽습니다.`,rows:[{label:`트로피`,value:`광내기`,detail:`원장님 지시`},{label:`비품`,value:`순간접착제 12`,detail:`입고 확인`},{label:`메모`,value:`18:30`,detail:`꼭 잊지 말 것`,tone:`alert`},{label:`갈피`,value:`시말서 사본`,detail:`지난주 주문 실수`}],points:[{label:`문서`,title:`오늘 칸`,detail:`업무와 개인 메모가 함께 있음`},{label:`주의`,title:`18:30`,detail:`의미는 단독으로 확정하지 않음`}]},E09:{layout:`object`,label:`손 감식`,summary:`오른손 엄지와 검지의 투명 막을 접촉 부위 중심으로 봅니다.`,items:[{label:`엄지`,value:`투명 막`,detail:`얇게 굳어 있음`},{label:`검지`,value:`투명 막`,detail:`같은 손가락군`},{label:`진술`,value:`풀 만졌나 봐요`,detail:`본인 설명`}],points:[{label:`부위`,title:`오른손 엄지·검지`,detail:`집거나 붙일 때 쓰는 손가락`},{label:`재질`,title:`투명하게 굳음`,detail:`눈에 띄지 않는 잔류물`}]},E10:{layout:`object`,label:`사무실 접근`,summary:`방울 열쇠, 고장 난 열쇠함, 금색 가루 묻은 천을 같은 접근 보드에 둡니다.`,items:[{label:`열쇠`,value:`방울 끈`,detail:`제자리에 걸려 있음`},{label:`열쇠함`,value:`잠금 고장`,detail:`사무실 출입자면 꺼낼 수 있음`},{label:`쓰레기통`,value:`금색 가루 천`,detail:`극세사 천 1장`}],points:[{label:`접근`,title:`사무실 출입자`,detail:`열쇠 사용 가능 범위를 넓힘`},{label:`흔적`,title:`금색 가루`,detail:`물체를 닦은 흔적처럼 보임`}]},E11:{layout:`comparison`,label:`박솔 소지품`,summary:`만능키 꾸러미와 현장 방울 열쇠의 차이를 분리합니다.`,panels:[{label:`만능키`,title:`가죽끈`,detail:`방울 없음`},{label:`주머니`,title:`끊어진 퓨즈`,detail:`1개 소지`},{label:`보호구`,title:`절연 장갑`,detail:`전기 작업 장비`}],points:[{label:`대조`,title:`방울 없음`,detail:`사무실 열쇠와 다른 외형`},{label:`역할`,title:`배전반 작업`,detail:`정전 복구 맥락과 이어짐`}]},E12:{layout:`document`,label:`작업일지`,summary:`자물쇠 관리 기록과 리모델링 반대 메모를 같은 문서에서 분리합니다.`,rows:[{label:`그제`,value:`자물쇠 뻑뻑`,detail:`기름칠 완료`},{label:`어제`,value:`폐기 목록 수령`,detail:`트로피·옛 현판 포함?!`},{label:`메모`,value:`절대 반대`,detail:`원장님 설득할 것`,tone:`alert`}],points:[{label:`맥락`,title:`관리자의 애착`,detail:`동기처럼 보이는 정황`},{label:`주의`,title:`물증과 분리`,detail:`단독으로 범행 증거는 아님`}]},E13:{layout:`object`,label:`진열대 스케치`,summary:`미완성 진열대의 치수와 니스 흔적을 물건 중심으로 봅니다.`,items:[{label:`나무 진열대`,value:`미완성`,detail:`사포질 중`},{label:`치수`,value:`꼭 맞음`,detail:`황금 솔방울상 크기`},{label:`옆 물건`,value:`니스 통`,detail:`마감 작업 흔적`}],points:[{label:`의도`,title:`보관·전시 가능성`,detail:`숨김과 선물 양쪽으로 읽힘`},{label:`분류`,title:`동기 미끼`,detail:`다른 시간 증거와 대조 필요`}]},E14:{layout:`timeline`,label:`전표 알리바이`,summary:`15:14 사인과 15:20 배전반 목격을 시간 띠로 고정합니다.`,events:[{time:`15:14`,title:`박솔 사인`,detail:`생수 배달 전표`},{time:`15:20`,title:`배전반 앞`,detail:`기사가 떠날 때까지 목격`}],points:[{label:`증빙`,title:`사인·시각 전표`,detail:`전화 확인과 사본 첨부`},{label:`장소`,title:`뒤뜰 배전반`,detail:`로비 옆문 동선과 대조`}]},E15:{layout:`document`,label:`건의서 초안`,summary:`'황금 솔방울상' 폐지와 '모두의 별' 신설 문구를 문서처럼 읽습니다.`,rows:[{label:`제출처`,value:`원장`,detail:`건의서 초안`},{label:`주장`,value:`한 모둠만 기쁘게 함`,detail:`상 제도 반대`},{label:`대안`,value:`모두의 별`,detail:`모두가 받는 상`}],points:[{label:`동기`,title:`트로피 비판`,detail:`감정의 방향은 보임`},{label:`주의`,title:`기회와 별개`,detail:`시간 증거와 함께 판단`}]},E16:{layout:`comparison`,label:`옛 사진 앨범`,summary:`20년 전 1등 모둠 사진과 수상 취소 캡션을 앨범 카드로 표시합니다.`,panels:[{label:`사진`,title:`어린 한가람`,detail:`1등 모둠에 있음`},{label:`캡션`,title:`수상 취소`,detail:`규칙 위반 실격`},{label:`시간`,title:`20년 전`,detail:`오래된 서운함`}],points:[{label:`관계`,title:`과거 사건`,detail:`트로피와 개인 서사가 연결됨`},{label:`주의`,title:`현재 알리바이 필요`,detail:`오래된 동기는 직접 물증이 아님`}]},E17:{layout:`document`,label:`비품 인수증`,summary:`순간접착제 12개, 한가람 인수, 서다민 확인 사인을 한 줄씩 대조합니다.`,rows:[{label:`품목`,value:`순간접착제 12개`,detail:`14:55 비품창고 입고`},{label:`인수`,value:`한가람`,detail:`공예 담당`},{label:`확인`,value:`서다민`,detail:`행정 확인 사인`,tone:`alert`}],points:[{label:`수량`,title:`12개 기록`,detail:`창고 11개와 대조`},{label:`사인`,title:`행정 확인`,detail:`최종 확인자 이름이 남음`}]},E18:{layout:`timeline`,label:`사진 알리바이`,summary:`15:07, 15:13, 15:21 사진을 연속 프레임으로 읽습니다.`,events:[{time:`15:07`,title:`조회대`,detail:`마이크 잡은 한가람`},{time:`15:13`,title:`학생들 사이`,detail:`간식 나눠 줌`},{time:`15:21`,title:`조회대 위`,detail:`사진 정보 자동 기록`}],points:[{label:`간격`,title:`정전 창 안쪽`,detail:`사건 시간대와 직접 겹침`},{label:`출처`,title:`담임 휴대폰`,detail:`사진 정보에 시각 기록`}]},E19:{layout:`object`,label:`소지품 주석`,summary:`멸치 부스러기와 길고양이 배경화면을 같은 동물 돌봄 맥락으로 묶습니다.`,items:[{label:`앞치마`,value:`멸치 부스러기`,detail:`마른 멸치 흔적`},{label:`휴대폰`,value:`줄무늬 고양이`,detail:`배경화면 사진`}],points:[{label:`방향`,title:`고양이 단서`,detail:`뒤뜰 화단 단서와 연결 가능`},{label:`주의`,title:`트로피 아님`,detail:`숨긴 대상의 성격을 구분`}]},E20:{layout:`object`,label:`주방 회로`,summary:`분홍 장갑, 같은 멀티탭, 과부하 메모를 회로 보드처럼 정리합니다.`,items:[{label:`장갑`,value:`오른쪽만`,detail:`왼쪽은 로비에서 발견`},{label:`멀티탭`,value:`빙수기+온수기`,detail:`같은 콘센트`},{label:`메모`,value:`과부하 주의`,detail:`박솔 메모`},{label:`전력`,value:`어제도 내려감`,detail:`반복 이력`}],points:[{label:`정전`,title:`주방 회로 맥락`,detail:`우연과 조작 가능성을 함께 열어 둠`},{label:`장갑`,title:`왼쪽 누락`,detail:`로비 바닥 단서와 대조`}]},E21:{layout:`route`,label:`뒤뜰 목적지`,summary:`뒷문 밖 화단의 사료 그릇과 고양이를 발자국의 도착점으로 봅니다.`,nodes:[`뒷문`,`화단 뒤`,`사료 그릇`,`멸치`,`줄무늬 고양이`],markers:[{label:`도착`,title:`사료 그릇`,detail:`화단 뒤에 놓임`},{label:`대상`,title:`길고양이`,detail:`갈색 줄무늬`}],points:[{label:`장소`,title:`진열장 바깥`,detail:`로비 안쪽보다 뒤뜰을 향함`},{label:`물건`,title:`마른 멸치`,detail:`소지품 단서와 이어짐`}]},E22:{layout:`contradiction`,label:`주방 진술 대조`,summary:`오미자의 '계속 주방' 주장과 도우미 학생들의 두 시각 목격을 맞붙입니다.`,pairs:[{claim:`계속 주방에 있었다`,fact:`15:08 수레 가지러 갔을 때 주방장 부재`},{claim:`움직이기 어려운 발목`,fact:`15:16 다시 보니 숨이 차 보임`}],points:[{label:`시각`,title:`15:08 / 15:16`,detail:`짧은 공백이 확인됨`},{label:`증언자`,title:`간식 도우미 2명`,detail:`같은 장소를 두 번 확인`}]},E23:{layout:`comparison`,label:`파편 감정`,summary:`금색 표면과 하얀 석고 단면을 비교해 '진짜 금' 소문과 분리합니다.`,priority:!0,panels:[{label:`겉면`,title:`금색 조각`,detail:`손톱만 한 크기`},{label:`단면`,title:`하얀 석고`,detail:`금속이 아님`},{label:`모양`,title:`솔방울 비늘`,detail:`트로피 꼭지와 닮음`}],points:[{label:`시간`,title:`13:05쯤`,detail:`점심 직후 이미 발견`},{label:`보관`,title:`분실물함`,detail:`박솔이 복도에서 주움`}]},E24:{layout:`decision`,label:`결정 증언`,summary:`15:13 문자 직후, 방울 소리와 진열장 위 칸 불빛을 함께 고정합니다.`,priority:!0,events:[{time:`15:13`,title:`문자 발신`,detail:`'정전됐어' 기록`},{time:`직후`,title:`작은 방울 소리`,detail:`딸랑딸랑`},{time:`이동`,title:`옆문으로 나감`,detail:`뭔가를 품에 안음`}],points:[{label:`소리`,title:`작은 방울`,detail:`열쇠 외형과 대조할 단서`},{label:`빛`,title:`진열장 위 칸`,detail:`휴대폰 불빛 같은 것으로 비춤`},{label:`행동`,title:`품에 안고 이동`,detail:`두 번째 사람의 행동`}]}};function Le(){let e=Object.keys(Ie),t=Pe.filter(e=>!Ie[e]),n=e.filter(e=>!Pe.includes(e)),r=e.filter(e=>!Fe.has(Ie[e].layout));if(t.length||n.length||r.length)throw Error([`Evidence visual map is out of sync.`,t.length?`missing: ${t.join(`, `)}`:``,n.length?`unknown: ${n.join(`, `)}`:``,r.length?`layout: ${r.join(`, `)}`:``].filter(Boolean).join(` `))}Le();var Re={...Object.fromEntries(Object.entries(Ne).map(([e,t])=>[e,Ie[e]?{...t,visualEvidence:Ie[e]}:t])),...Me},ze=[{id:`office`,name:`사무실`,short:`열쇠함`,icon:E,x:54,y:47,round:1,evidence:[`E10`],note:`방울 열쇠와 금색 가루 묻은 천`},{id:`kitchen`,name:`주방·식당`,short:`멀티탭`,icon:pe,x:23,y:46,round:1,evidence:[`E20`,`E22`],note:`장갑과 과부하 메모, 도우미 진술`},{id:`backyard`,name:`뒤뜰`,short:`배전반`,icon:D,x:36,y:22,round:1,evidence:[`E14`,`E21`],note:`배달 전표와 뒷문 밖 화단`},{id:`hall`,name:`별관 강당`,short:`앨범`,icon:ne,x:67,y:70,round:1,evidence:[`E16`],note:`20년 전 수상 취소 사진`},{id:`field`,name:`운동장`,short:`조회대`,icon:ye,x:25,y:79,round:1,evidence:[`E18`],note:`한가람이 찍힌 사진 3장`},{id:`craft`,name:`공예실·비품창고`,short:`색종이 상자`,icon:T,x:78,y:30,round:1,evidence:[`E07`,`E17`],note:`접착제 11개와 인수증`},{id:`shed`,name:`자재창고`,short:`진열대`,icon:ue,x:81,y:57,round:1,evidence:[`E13`],note:`트로피가 꼭 맞는 나무 진열대`},{id:`items`,name:`용의자 소지품`,short:`일괄 확인`,icon:le,x:49,y:82,round:2,evidence:[`E08`,`E09`,`E11`,`E12`,`E15`,`E19`],note:`네 사람의 소지품을 한 번에 확인`}],Be=[{id:`M6`,required:[`ST-oh`,`E22`],title:`M6 오미자의 거짓말 발각`,body:`오미자는 계속 주방에 있었다고 했지만, 도우미 학생들은 15:08에 주방장이 없었다고 말했다.`,suspect:`oh`,stamp:`추궁`,kind:`contradiction`,typeHints:[`진술 대조`,`시간 공백`]},{id:`T1`,required:[`E05`,`E06`],title:`두 그림자 분리`,body:`발자국은 뒷문으로 향했고, 보건실 학생은 두 번째 사람이 옆문으로 나갔다고 했다. 로비를 지난 사람은 한 명이 아니다.`,kind:`insight`,bonus:`twoShadows`,typeHints:[`장소·동선`,`목격 진술`]},{id:`M2`,required:[`E05`,`E21`],title:`M2 발자국의 목적지`,body:`흰 발자국은 진열장이 아니라 뒷문 밖 화단으로 이어진다. 오미자가 말하지 않은 것은 트로피가 아니라 누룽지에게 밥을 주러 나간 일이었다.`,suspect:`oh`,stamp:`소거`,kind:`contradiction`,typeHints:[`흔적 방향`,`동선 목적지`]},{id:`M3`,required:[`E18`,`E15`],title:`M3 동기와 기회는 다르다`,body:`한가람에게는 트로피를 싫어할 이유가 있었지만, 사진 세 장이 범행 창 전체의 부재를 보여 준다.`,suspect:`han`,stamp:`소거`,kind:`contradiction`,typeHints:[`동기`,`시간·알리바이`]},{id:`M3`,required:[`E18`,`E16`],title:`M3 동기와 기회는 다르다`,body:`20년 전 실격의 서운함은 동기처럼 보이지만, 15:07·15:13·15:21 사진이 한가람의 알리바이를 만든다.`,suspect:`han`,stamp:`소거`,kind:`contradiction`,typeHints:[`과거 동기`,`시간·알리바이`]},{id:`T2`,required:[`E04`,`E11`],title:`박솔의 열쇠에는 방울이 없다`,body:`사무실 열쇠에는 작은 방울이 있고, 박솔의 만능키 꾸러미에는 방울이 없다.`,kind:`insight`,typeHints:[`열쇠 특징`,`물건 차이`]},{id:`M1`,required:[`E24`,`E14`],title:`M1 박솔 시간 모순`,body:`두 번째 사람이 움직인 15:13 직후, 박솔은 15:14에 뒤뜰에서 사인했고 15:20까지 배전반 앞에서 목격되었다.`,suspect:`park`,stamp:`소거`,kind:`contradiction`,typeHints:[`시간대`,`목격 기록`]},{id:`M4`,required:[`E23`,`E03`,`E02`],title:`M4 파편 체인`,body:`금색 조각은 13:05에 이미 발견됐다. 트로피는 사라지기 전에 부러졌고, 점심 무렵 트로피를 옮긴 사람은 일정표 속 서다민뿐이다.`,suspect:`seo`,stamp:`파손 은폐`,kind:`core`,typeHints:[`상태 변화`,`시간 기록`,`일정 문서`]},{id:`M5`,required:[`E24`,`E04`,`E10`],title:`M5 방울 체인`,body:`정전 중 들린 딸랑 소리는 방울 달린 사무실 열쇠와 이어진다. 열쇠함은 고장이라 사무실 출입자가 사용할 수 있었다.`,suspect:`seo`,stamp:`핵심 근거`,kind:`core`,typeHints:[`열쇠 특징`,`소리 단서`,`정전 상황`]},{id:`T3`,required:[`E07`,`E09`,`E17`],title:`접착제 사용 흔적`,body:`비품창고의 접착제는 12개에서 11개가 되었고, 서다민의 손에는 투명 막이 굳어 있다. 인수증의 행정 확인도 서다민이다.`,suspect:`seo`,stamp:`핵심 근거`,kind:`core`,typeHints:[`비품 수량`,`손의 흔적`,`관리 기록`]},{id:`G1`,required:[`E01`,`E23`],title:`금전 동기 소거`,body:`소문과 달리 단면은 하얀 석고다. 황금 솔방울상은 돈보다 전통의 의미가 큰 물건이었다.`,kind:`insight`,typeHints:[`소문`,`재질 확인`]}],Ve={기본:`사건 맥락`,문서:`문서·기록`,시간:`시간·알리바이`,장소:`장소·동선`,물건:`물건·흔적`,진술:`진술 대조`,동기:`동기`,상태:`상태 변화`,관계:`관계`,반박:`반박 단서`},He=[`시간·순서`,`장소·동선`,`물건·흔적`],Ue={park:[{id:`where`,label:`정전 때 어디에 있었나요?`,answer:`원장님 무전 받고 바로 배전반으로 갔소. 생수 기사도 그때 나를 봤을 거요.`},{id:`trophy`,label:`트로피를 왜 그렇게 아끼나요?`,answer:`30년을 본 물건이오. 폐기 목록에 오른 걸 보고 그냥 넘길 수 없었지.`},{id:`shelf`,label:`진열대는 무엇인가요?`,answer:`원장님 설득하려고 만든 선물이오. 트로피를 숨기려던 게 아니오.`}],oh:[{id:`where`,label:`정전 때 정말 주방에 있었나요?`,answer:`그게… 주방을 잠깐 비운 걸 처음엔 말하지 않았어요. 발목도 아픈데 누룽지 밥을 주러 나갔다고 하면 혼날까 봐서요.`},{id:`glove`,label:`로비 장갑은 주방장님 건가요?`,answer:`분홍 고무장갑은 제 것이 맞아요. 하지만 진열장 쪽으론 가지 않았어요.`},{id:`cat`,label:`누룽지는 누구인가요?`,answer:`뒷문 밖에 오는 길고양이예요. 밥만 주고 바로 돌아왔어요.`}],han:[{id:`motive`,label:`트로피를 싫어하나요?`,answer:`솔직히 좋아하진 않아요. 그래도 가져갈 이유는 없죠.`},{id:`photo`,label:`15시 무렵 어디에 있었나요?`,answer:`운동장에서 간식과 리허설을 진행했어요. 학생들도, 담임 선생님 사진도 있어요.`},{id:`glue`,label:`접착제는 누가 확인했나요?`,answer:`제가 입고했고, 행정 확인 사인은 서다민 선생님이 했어요.`}],seo:[{id:`work`,label:`오늘 트로피를 만졌나요?`,answer:`입소식 뒤 로비 진열장에 넣고, 원장님 지시로 유리도 닦았어요. 업무였어요.`},{id:`blackout`,label:`정전 동안 무엇을 했나요?`,answer:`사무실에서 서류를 봤어요. 혼자라서 확인해 줄 사람은 없지만요.`},{id:`memo`,label:`18:30 메모는 무엇인가요?`,answer:`그건… 캠프파이어 준비를 잊지 말자는 뜻이었어요.`}]},We={oh:{E22:`…맞아요. 15시 8분쯤 누룽지 밥을 주러 잠깐 나갔어요. 주방을 비운 걸 들키면 혼날까 봐 처음엔 말하지 않았어요.`,E21:`그 그릇은 제가 둔 거예요. 진열장 근처엔 가지도 않았어요.`,E19:`휴대폰 사진은 누룽지예요. 몰래 챙긴 건 트로피가 아니라 길고양이 밥으로 줄 멸치였어요.`},han:{E17:`맞아요. 접착제는 제가 입고했지만 행정 확인 사인은 서다민 선생님이 했어요.`,E18:`사진 시각을 보면 제가 운동장을 떠날 틈이 없었다는 걸 알 수 있어요.`,E15:`건의서는 제 것이 맞아요. 한 모둠만 기쁜 상보다 모두가 받는 상을 만들고 싶었어요.`},park:{E14:`그 시간에 나는 배전반 앞에 있었소. 기사 양반이 떠날 때까지 계속 봤을 거요.`,E13:`그 진열대는 숨기려 만든 게 아니오. 리모델링 뒤에도 트로피를 지키고 싶어서 만든 선물이오.`,E23:`그 조각은 점심 직후 복도에서 주웠소. 반짝이 장식인 줄 알고 분실물함에 넣었지.`},seo:{E02:`입소식 트로피 운반은 제가 맡았어요. 일정표에도 그렇게 되어 있죠.`,E17:`행정 확인 사인은 제 것이 맞아요. 비품 위치도 확인했어요.`,E09:`아까 풀을 좀 만졌나 봐요… 정확히는 잘 모르겠어요.`,E24:`방울 소리요? 사무실 열쇠에 방울이 달린 건 알고 있어요.`,E08:`18:30은… 꼭 잊지 말아야 할 일이 있었어요.`}},Ge=[{cost:0,title:`방법 힌트`,body:`로비를 지나간 사람은 두 명입니다. 발자국이 향한 문과 목격된 사람이 나간 문이 같은지 보세요.`},{cost:1,title:`범위 힌트`,body:`열쇠 두 개의 '끈'이 어떻게 다른지(E04), 그리고 정전 중에 들린 소리(E24)를 나란히 놓아 보세요.`},{cost:2,title:`연결 힌트`,body:`금색 조각이 발견된 시각(E23), CCTV 기록(E03), 일정표의 운반 담당(E02)을 한 줄로 이어 보세요. 부러진 건 언제일까요?`}],Ke=[{title:`정답은 누구인가?`,body:`트로피를 가져간 사람은… 서다민 선생님입니다. 하지만 '도둑'이라는 말은 절반만 맞습니다.`},{title:`무엇을 했는가?`,body:`정전 중 사무실 열쇠로 진열장을 열어 트로피를 꺼냈고, 별관 비품창고 '색종이' 상자 안에 숨겼습니다.`,visual:`box`},{title:`왜 했는가?`,body:`12시 10분, 입소식이 끝나고 트로피를 혼자 옮기다 문틀에 부딪혀 꼭지를 부러뜨렸습니다. 입사 3개월, 지난주 시말서, 30년 전통의 물건. 혼나는 게 무서워 말하지 못했습니다.`},{title:`어떻게 했는가?`,body:`멀쩡해 보이게 꼭지를 얹어 두었다가, 정전이 오자 꺼내서 접착했습니다. 글루건은 정전이라 안 됐고, 순간접착제를 썼습니다.`},{title:`어떤 증거들이 연결되는가?`,body:`방울 체인: 딸랑 소리(E24)→방울 끈 열쇠(E04)→사무실(E10). 파편 체인: 13:05 발견된 조각(E23)→15:03까지 멀쩡해 보임(E03)→일정표의 운반 담당(E02). 그리고 ★18:30(E08)은 되돌려 놓을 시각이었습니다.`},{title:`다른 후보들은 왜 아닌가?`,body:`박솔은 15:13~14에 뒤뜰 전표와 기사 증언이 있습니다. 한가람은 사진 세 장으로 범행 창 전체에 부재가 증명됩니다. 오미자의 발자국은 뒷문으로 향했고, 끝에는 사료 그릇이 있었습니다.`},{title:`놓치기 쉬웠던 모순`,body:`두 그림자를 한 사람으로 합치면 공범 가설로 빠집니다. 문의 방향이 달랐죠. 그리고 '진짜 금' 소문도 틀렸습니다. 단면은 석고였습니다.`},{title:`사건의 전말`,body:`서다민 선생님은 18시 30분에 몰래 되돌려 놓으려 했지만, 17시 30분에 발견되는 바람에 기회를 잃었습니다. 부러진 건 붙이면 됩니다. 하지만 말하지 않으면 아무도 도울 수 없습니다.`,lesson:`실수는 사건이 아니다. 숨기는 순간 사건이 된다.`}],qe=[`현장·기록반 탐정이 먼저 근거를 읽어 주세요.`,`주방·뒤뜰반 탐정이 동선을 짚어 주세요.`,`별관·운동장반 탐정이 시간을 확인해 주세요.`,`소지품·정리반 탐정이 연결할 카드를 골라 주세요.`];function Je(){return{phase:`setup`,teamName:`솔방울 수사대`,rolesEnabled:!0,memberCount:4,round:1,activeTab:`map`,collected:[],recentEvidenceIds:[],visited:[],selectedCards:[],boardFeedback:null,insights:[],solvedLinks:[],eliminated:[],questionsLeft:we,askedQuestions:{},presentedEvidence:{},interrogationLog:[],hintLevel:0,hintPenalty:0,decisionUnlocked:!1,motiveModal:!1,motiveSolved:!1,toast:null,consensus:null,roleCursor:0,verdictDraft:{suspect:``,motive:``,evidence:[],eliminations:{oh:``,han:``,park:``}},finalScore:null,revealIndex:0}}function Ye(e,t){let n=new Set(e);return t.forEach(e=>n.add(e)),Array.from(n)}function Xe(e,t){return t.every(t=>e.has(t))}function Ze(e){return[...e].sort((e,t)=>e.localeCompare(t,`ko`))}function Qe(e,t){let n=new Set(t);return[...t.map(t=>e.find(e=>e.id===t)).filter(Boolean),...e.filter(e=>!n.has(e.id))]}function $e(e){return Array.from(new Set(e.filter(Boolean)))}function et(e){return`${e.id}:${e.required.join(`|`)}`}function tt(e){return{key:et(e),id:e.id,required:[...e.required],title:e.title,body:e.body,suspect:e.suspect,stamp:e.stamp,kind:e.kind,bonus:e.bonus}}function nt(e){return $e(e.map(e=>Re[e]).filter(Boolean).flatMap(e=>e.tags||[]).map(e=>Ve[e]||e))}function rt(e,t){let n=new Set(e),r=nt(e),i=new Set(e.map(e=>Re[e]).filter(Boolean).flatMap(e=>e.tags||[])),a=Be.map(e=>{let t=e.required.filter(e=>n.has(e)).length,r=new Set(e.required.map(e=>Re[e]).filter(Boolean).flatMap(e=>e.tags||[])),a=Array.from(i).filter(e=>r.has(e)).length;return{rule:e,directOverlap:t,score:t*10+a}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score||t.directOverlap-e.directOverlap)[0],o=a?.directOverlap>=2,s=o?a.rule.typeHints:He;return{missCount:(t?.missCount||0)+1,selectedTypes:r.slice(0,4),focusTypes:$e(s).slice(0,3),summary:o?`좋은 방향의 단서가 일부 들어왔지만, 아직 같은 질문을 완성할 유형이 부족합니다.`:`이번 조합은 하나의 질문으로 모이기보다 서로 다른 방향의 단서가 섞여 있습니다.`,nextCheck:`다음 시도는 시간, 동선, 물건, 진술 중 한 질문으로 묶이는지 먼저 확인하세요.`}}function it(e,t){let n=e.round>t.round,r=t.visited.includes(e.id),i=e.evidence.filter(e=>t.collected.includes(e)).length,a=e.evidence.length,o=r&&i>=a;return{location:e,locked:n,visited:r,complete:o,available:!n&&!r,collectedCount:i,total:a,remaining:Math.max(a-i,0),status:n?`locked`:o?`complete`:r?`visited`:`available`,label:n?`잠김`:o?`조사 완료`:r?`방문 완료`:`조사 가능`}}function at(e){let t=ze.map(t=>it(t,e)),n=t.filter(e=>e.location.round===1),r=t.filter(t=>t.location.round===e.round),i=t.filter(t=>t.available&&t.location.round===e.round),a=t.filter(e=>e.available),o=t.filter(e=>e.complete).length,s=t.filter(e=>e.locked).length,c=t.filter(e=>e.available).length,l=n.filter(e=>e.visited).length,u=e.round===1&&l>=4;return{locationStates:t,currentRoundStates:r,nextCandidates:i.length?i:a,primaryNext:i[0]||a[0]||null,availableCount:c,completeCount:o,lockedCount:s,roundOneVisited:l,currentRoundVisited:r.filter(e=>e.visited).length,currentRoundTotal:r.length,canAdvance:u}}function ot(e){let t=e/ke;return t>=.9?`명탐정 수사대`:t>=.7?`정식 수사대`:t>=.5?`수습 수사대`:`재수사`}function st(){let[e,t]=(0,S.useState)(Je);(0,S.useEffect)(()=>{window.scrollTo(0,0)},[e.phase,e.activeTab]);let n=(0,S.useMemo)(()=>e.collected.map(e=>Re[e]).filter(Boolean),[e.collected]),r=(0,S.useMemo)(()=>e.solvedLinks,[e.solvedLinks]),i=()=>{t(e=>({...e,phase:`briefing`,collected:Ye(e.collected,[...Te,...Ee]),recentEvidenceIds:[],toast:{type:`success`,text:`공통 증거 6개와 1차 진술 4개가 수첩에 들어왔습니다.`}}))},a=n=>{if(n.round>e.round){t(e=>({...e,toast:{type:`info`,text:`2라운드가 시작되면 소지품을 확인할 수 있습니다.`}}));return}if(e.visited.includes(n.id)){t(e=>({...e,activeTab:`evidence`,toast:{type:`info`,text:`${n.name} 증거는 이미 수집했습니다.`}}));return}t(e=>{let t=n.evidence.filter(t=>!e.collected.includes(t)),r=Ye(e.collected,n.evidence);return{...e,activeTab:`evidence`,collected:r,recentEvidenceIds:t,visited:Ye(e.visited,[n.id]),toast:{type:`success`,text:`${n.name}에서 증거 ${n.evidence.join(`, `)}를 확보했습니다.`},motiveModal:e.insights.includes(`M4`)&&r.includes(`E08`)&&!e.motiveSolved}})},o=()=>{t(e=>({...e,round:2,activeTab:`suspects`,toast:{type:`success`,text:`2라운드가 시작되었습니다. 용의자 소지품과 신문을 활용하세요.`}}))},s=e=>{t(t=>({...t,consensus:e}))},c=()=>t(e=>({...e,consensus:null})),l=()=>{let n=e.consensus;n&&(n.type===`connect`&&d(),n.type===`ask`&&f(n.suspectId,n.question),n.type===`hint`&&m(),n.type===`motive`&&t(e=>({...e,motiveModal:!0})),n.type===`submit`&&v(),t(e=>({...e,consensus:null,roleCursor:(e.roleCursor+1)%qe.length})))},u=e=>{t(t=>{let n=t.selectedCards.includes(e)?t.selectedCards.filter(t=>t!==e):t.selectedCards.length>=3?[...t.selectedCards.slice(1),e]:[...t.selectedCards,e];return{...t,selectedCards:n}})},d=()=>{t(e=>{let t=new Set(e.selectedCards),n=Be.filter(n=>e.selectedCards.length>=n.required.length&&Xe(t,n.required));if(!n.length)return{...e,selectedCards:[],boardFeedback:rt(e.selectedCards,e.boardFeedback),toast:{type:`warn`,text:`연결은 아직 성립하지 않아요. 보드의 단서 유형 리다이렉트를 확인하세요.`}};let r=new Set(e.solvedLinks.map(e=>e.key)),i=n.find(e=>!r.has(et(e)));if(!i)return{...e,selectedCards:[],boardFeedback:null,toast:{type:`info`,text:`이미 발견한 연결입니다. 다른 증거를 이어 보세요.`}};let a=[...e.solvedLinks,tt(i)],o=Ye(e.insights,[i.id]),s=i.kind===`contradiction`&&i.suspect!==`seo`?Ye(e.eliminated,[i.suspect]):e.eliminated,c=[`M2`,`M3`,`M1`].filter(e=>o.includes(e)).length,l=!e.decisionUnlocked&&c>=2,u=l?Ye(e.collected,De):e.collected,d=i.id===`M4`&&u.includes(`E08`)&&!e.motiveSolved;return{...e,selectedCards:[],boardFeedback:null,insights:o,solvedLinks:a,eliminated:s,collected:u,decisionUnlocked:e.decisionUnlocked||l,motiveModal:d||e.motiveModal,toast:{type:`success`,text:l?`소거형 모순 2개를 찾았습니다. 결정 증거 E23, E24가 도착했습니다.`:`${i.title} 발견!`}}})},f=(e,n)=>{t(t=>({...t,questionsLeft:Math.max(0,t.questionsLeft-1),askedQuestions:{...t.askedQuestions,[`${e}:${n.id}`]:!0},interrogationLog:[{suspectId:e,label:n.label,answer:n.answer,kind:`question`},...t.interrogationLog],toast:{type:`success`,text:`${je[e].name}에게 질문했습니다. 질문권 ${Math.max(0,t.questionsLeft-1)}개 남음.`}}))},p=(e,n)=>{let r=We[e]?.[n]||`${je[e].name}은(는) 이 증거에 대해 새로 말할 내용이 없다고 합니다.`;t(t=>({...t,presentedEvidence:{...t.presentedEvidence,[`${e}:${n}`]:!0},interrogationLog:[{suspectId:e,label:`${n} 제시`,answer:r,kind:`evidence`},...t.interrogationLog],toast:{type:`info`,text:`${je[e].name}에게 ${n}를 제시했습니다.`}}))},m=()=>{t(e=>{let t=Ge[e.hintLevel];return t?{...e,hintLevel:Math.min(Ge.length,e.hintLevel+1),hintPenalty:e.hintPenalty+t.cost,toast:{type:`info`,text:`${t.title}를 열었습니다.${t.cost?` -${t.cost}점`:``}`}}:e})},h=e=>{let n=e===`cover`;t(e=>({...e,motiveModal:!n,motiveSolved:n||e.motiveSolved,insights:n?Ye(e.insights,[`MOTIVE`]):e.insights,toast:{type:n?`success`:`warn`,text:n?`동기를 '실수 은폐'로 재구성했습니다. 최종 지목 보너스가 열렸습니다.`:`아직 아니에요. 단면은 석고였습니다. 돈이나 원한보다 먼저 '언제 부러졌는지'를 보세요.`}}))},g=e=>{t(t=>({...t,verdictDraft:{...t.verdictDraft,...e}}))},_=(e,n)=>{t(t=>({...t,verdictDraft:{...t.verdictDraft,eliminations:{...t.verdictDraft.eliminations,[e]:n}}}))},v=()=>{t(e=>{let t=e.verdictDraft,n=new Set(e.insights.filter(e=>/^M[1-6]$/.test(e))),r=t.evidence.filter(e=>Oe.has(e)).slice(0,3).length*5,i=(t.eliminations.oh===`cat`?5:0)+(t.eliminations.han===`photo`?5:0)+(t.eliminations.park===`time`?5:0),a=(e.insights.includes(`T1`)?2:0)+(e.motiveSolved||t.motive===`cover`?2:0),o=(t.suspect===`seo`?30:0)+(t.motive===`cover`?20:0)+r+i+n.size*3+a-e.hintPenalty;return{...e,phase:`reveal`,finalScore:Math.max(0,o),revealIndex:0,toast:{type:`success`,text:`최종 답안을 제출했습니다. 진상 공개를 시작합니다.`}}})},y=()=>t(Je());return(0,A.jsxs)(`div`,{className:`app-shell`,children:[(0,A.jsx)(zt,{}),e.phase!==`setup`&&(0,A.jsx)(ct,{game:e,resetGame:y,setGame:t}),e.toast&&(0,A.jsx)(Ft,{toast:e.toast,onClose:()=>t(e=>({...e,toast:null}))}),e.phase===`setup`&&(0,A.jsx)(lt,{game:e,setGame:t,onStart:i}),e.phase===`briefing`&&(0,A.jsx)(ut,{game:e,setGame:t}),e.phase===`hub`&&(0,A.jsx)(dt,{game:e,setGame:t,evidenceCards:n,visibleInsights:r,collectLocation:a,advanceRound:o,toggleCardSelection:u,requestConsensus:s,presentEvidence:p}),e.phase===`verdict`&&(0,A.jsx)(yt,{game:e,updateVerdict:g,updateVerdictElimination:_,requestConsensus:s,setGame:t}),e.phase===`reveal`&&(0,A.jsx)(bt,{game:e,setGame:t}),e.phase===`result`&&(0,A.jsx)(xt,{game:e,resetGame:y}),e.consensus&&(0,A.jsx)(Nt,{game:e,payload:e.consensus,onCancel:c,onConfirm:l}),e.motiveModal&&(0,A.jsx)(Pt,{onChoose:h,onClose:()=>t(e=>({...e,motiveModal:!1}))})]})}function ct({game:e,resetGame:t,setGame:n}){let r={briefing:`브리핑`,hub:`${e.round}라운드 수사`,verdict:`최종 지목`,reveal:`진상 공개`,result:`결과`}[e.phase];return(0,A.jsxs)(`header`,{className:`topbar`,children:[(0,A.jsxs)(`div`,{className:`topbar__brand`,children:[(0,A.jsx)(T,{size:24}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`strong`,{children:e.teamName||`솔방울 수사대`}),(0,A.jsxs)(`span`,{children:[`CASE 30-PS · `,r,` · 19:00 시상식 전까지`]})]})]}),(0,A.jsxs)(`div`,{className:`topbar__stats`,children:[(0,A.jsxs)(`span`,{children:[(0,A.jsx)(fe,{size:16}),` 질문권 `,e.questionsLeft]}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(D,{size:16}),` 힌트 감점 -`,e.hintPenalty]}),(0,A.jsxs)(`button`,{type:`button`,className:`ghost-button`,onClick:()=>n(e=>({...e,phase:`verdict`})),disabled:!e.decisionUnlocked||e.phase===`reveal`||e.phase===`result`,children:[(0,A.jsx)(ve,{size:16}),` 최종 지목`]}),(0,A.jsxs)(`button`,{type:`button`,className:`ghost-button`,onClick:t,children:[(0,A.jsx)(k,{size:16}),` 처음부터`]})]})]})}function lt({game:e,setGame:t,onStart:n}){return(0,A.jsxs)(`main`,{className:`setup-screen`,children:[(0,A.jsx)(`section`,{className:`setup-visual`,"aria-label":`푸른솔 수련원 사건 파일 표지`,children:(0,A.jsx)(It,{})}),(0,A.jsxs)(`section`,{className:`setup-panel`,children:[(0,A.jsxs)(`div`,{className:`case-kicker`,children:[(0,A.jsx)(`span`,{children:`푸른솔 수련원`}),(0,A.jsx)(`span`,{children:`비공개 수사 파일`})]}),(0,A.jsx)(`p`,{className:`eyebrow`,children:`CASE FILE 30-PS`}),(0,A.jsxs)(`h1`,{children:[(0,A.jsx)(`span`,{children:`사라진`}),(0,A.jsx)(`span`,{children:`황금 솔방울`})]}),(0,A.jsx)(`p`,{className:`setup-lede`,children:`단서 파일을 열고, 증언을 대조하고, 코르크보드에서 모순을 연결해 19:00 시상식 전까지 사건을 정리하세요.`}),(0,A.jsxs)(`div`,{className:`setup-meta`,children:[(0,A.jsxs)(`span`,{children:[(0,A.jsx)(se,{size:16}),` 제한 상황 19:00`]}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(oe,{size:16}),` 공통 증거 6건`]}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(ye,{size:16}),` 협동 수사`]})]}),(0,A.jsxs)(`div`,{className:`case-intake`,children:[(0,A.jsx)(`label`,{className:`field-label`,htmlFor:`teamName`,children:`수사팀 명패`}),(0,A.jsx)(`input`,{id:`teamName`,className:`text-input`,value:e.teamName,onChange:e=>t(t=>({...t,teamName:e.target.value})),maxLength:20}),(0,A.jsxs)(`div`,{className:`setup-grid`,children:[(0,A.jsxs)(`label`,{className:`switch-row`,children:[(0,A.jsx)(`input`,{type:`checkbox`,checked:e.rolesEnabled,onChange:e=>t(t=>({...t,rolesEnabled:e.target.checked}))}),(0,A.jsx)(`span`,{children:`역할 카드를 함께 배정`})]}),(0,A.jsxs)(`label`,{className:`field-label compact`,children:[`인원`,(0,A.jsxs)(`select`,{className:`select-input`,value:e.memberCount,onChange:e=>t(t=>({...t,memberCount:Number(e.target.value)})),children:[(0,A.jsx)(`option`,{value:3,children:`3명`}),(0,A.jsx)(`option`,{value:4,children:`4명`}),(0,A.jsx)(`option`,{value:5,children:`5명`})]})]})]})]}),e.rolesEnabled&&(0,A.jsxs)(`div`,{className:`role-strip`,children:[(0,A.jsx)(`span`,{children:`현장·기록`}),(0,A.jsx)(`span`,{children:`주방·뒤뜰`}),(0,A.jsx)(`span`,{children:`별관·운동장`}),(0,A.jsx)(`span`,{children:`소지품·정리`})]}),(0,A.jsxs)(`button`,{type:`button`,className:`primary-action`,onClick:n,children:[(0,A.jsx)(me,{size:20}),` 사건 파일 열기`]})]})]})}function ut({game:e,setGame:t}){let n=Object.values(je).sort((e,t)=>e.order-t.order);return(0,A.jsxs)(`main`,{className:`briefing page-pad`,children:[(0,A.jsxs)(`section`,{className:`briefing-hero`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`INITIAL BRIEFING`}),(0,A.jsxs)(`h1`,{children:[(0,A.jsx)(`span`,{children:`황금 솔방울상을 가져간`}),(0,A.jsx)(`span`,{children:`사람은 누구인가?`})]}),(0,A.jsx)(`p`,{children:`17:30, 본관 로비 진열장이 비어 있는 것이 발견되었습니다. 지금 배포된 10장의 초기 파일을 읽고, 장소 수사로 넘어가세요.`})]}),(0,A.jsxs)(`div`,{className:`briefing-dossier`,"aria-hidden":`true`,children:[(0,A.jsx)(`span`,{children:`OPENED`}),(0,A.jsx)(`strong`,{children:Te.length+n.length}),(0,A.jsx)(`small`,{children:`INITIAL FILES`})]})]}),(0,A.jsxs)(`section`,{className:`briefing-layout`,children:[(0,A.jsxs)(`div`,{className:`briefing-list`,children:[(0,A.jsxs)(`div`,{className:`list-heading`,children:[(0,A.jsx)(`span`,{children:`FILE A`}),(0,A.jsx)(`h2`,{children:`공통 증거`})]}),Te.map(e=>(0,A.jsx)(St,{card:Re[e],compact:!0},e))]}),(0,A.jsxs)(`div`,{className:`briefing-list`,children:[(0,A.jsxs)(`div`,{className:`list-heading`,children:[(0,A.jsx)(`span`,{children:`FILE B`}),(0,A.jsx)(`h2`,{children:`용의자 첫 진술`})]}),n.map(e=>(0,A.jsx)(kt,{suspect:e},e.id))]})]}),(0,A.jsx)(`div`,{className:`briefing-footer`,children:(0,A.jsxs)(`button`,{type:`button`,className:`primary-action`,onClick:()=>t(e=>({...e,phase:`hub`,activeTab:`map`})),children:[`수사 본부로 이동 `,(0,A.jsx)(ie,{size:20})]})})]})}function dt({game:e,setGame:t,evidenceCards:n,visibleInsights:r,collectLocation:i,advanceRound:a,toggleCardSelection:o,requestConsensus:s,presentEvidence:c}){let l=[{id:`map`,label:`지도`,icon:de},{id:`evidence`,label:`수첩`,icon:ne},{id:`suspects`,label:`용의자`,icon:ye},{id:`board`,label:`모순 보드`,icon:O},{id:`hints`,label:`힌트`,icon:ae}],u=at(e);return(0,A.jsxs)(`main`,{className:`hub page-pad`,children:[(0,A.jsxs)(`section`,{className:`hub-header`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`INVESTIGATION DESK`}),(0,A.jsxs)(`h1`,{children:[e.round,`라운드 수사 본부`]}),(0,A.jsx)(`p`,{children:`장소에서 증거를 확보하고, 수첩에서 읽고, 코르크보드에서 2~3장의 파일을 연결하세요.`})]}),(0,A.jsxs)(`div`,{className:`case-progress`,children:[(0,A.jsx)(`span`,{children:`COLLECTED`}),(0,A.jsx)(`strong`,{children:e.collected.length}),(0,A.jsx)(`small`,{children:`cards filed`})]})]}),(0,A.jsx)(ft,{game:e,summary:u,collectLocation:i,advanceRound:a,setGame:t}),(0,A.jsx)(`nav`,{className:`tabbar`,"aria-label":`수사 메뉴`,children:l.map(n=>{let r=n.icon;return(0,A.jsxs)(`button`,{type:`button`,className:e.activeTab===n.id?`tab active`:`tab`,onClick:()=>t(e=>({...e,activeTab:n.id})),children:[(0,A.jsx)(r,{size:18}),` `,n.label]},n.id)})}),e.activeTab===`map`&&(0,A.jsx)(pt,{game:e,collectLocation:i,advanceRound:a,summary:u}),e.activeTab===`evidence`&&(0,A.jsx)(mt,{cards:n,priorityIds:e.recentEvidenceIds}),e.activeTab===`suspects`&&(0,A.jsx)(ht,{game:e,requestConsensus:s,presentEvidence:c}),e.activeTab===`board`&&(0,A.jsx)(gt,{game:e,cards:n,visibleInsights:r,toggleCardSelection:o,requestConsensus:s}),e.activeTab===`hints`&&(0,A.jsx)(vt,{game:e,requestConsensus:s}),(0,A.jsxs)(`aside`,{className:`hub-rail`,children:[(0,A.jsxs)(`div`,{className:`rail-panel direction`,children:[(0,A.jsx)(`span`,{className:`rail-label`,children:`다음 조사`}),(0,A.jsx)(`strong`,{children:u.primaryNext?u.primaryNext.location.name:u.canAdvance?`2라운드 개방`:`보드 정리`}),(0,A.jsx)(`small`,{children:u.primaryNext?`${u.primaryNext.label} · 미확인 단서 ${u.primaryNext.total}건`:u.canAdvance?`필요한 현장 조사는 충분합니다.`:`수집한 파일을 읽고 연결을 정리하세요.`})]}),(0,A.jsxs)(`div`,{className:`rail-panel`,children:[(0,A.jsx)(`span`,{className:`rail-label`,children:`수사 진행`}),(0,A.jsxs)(`strong`,{children:[e.collected.length,`개 카드`]}),(0,A.jsxs)(`small`,{children:[`모순 `,e.insights.filter(e=>/^M[1-6]$/.test(e)).length,`/6 · 소거 `,e.eliminated.length,`/3`]})]}),e.decisionUnlocked&&(0,A.jsxs)(`div`,{className:`rail-panel gold`,children:[(0,A.jsx)(ge,{size:20}),(0,A.jsx)(`strong`,{children:`결정 증거 도착`}),(0,A.jsx)(`small`,{children:`E23, E24를 모순 보드에 올려 보세요.`})]}),(0,A.jsxs)(`button`,{type:`button`,className:`primary-action slim`,disabled:!e.decisionUnlocked,onClick:()=>t(e=>({...e,phase:`verdict`})),children:[(0,A.jsx)(ve,{size:18}),` 최종 지목`]})]})]})}function ft({game:e,summary:t,collectLocation:n,advanceRound:r,setGame:i}){let a=t.primaryNext,o=t.nextCandidates.slice(0,3),s=Math.round(t.currentRoundVisited/Math.max(t.currentRoundTotal,1)*100);return(0,A.jsxs)(`section`,{className:`investigation-compass`,"aria-label":`다음 조사 안내`,children:[(0,A.jsxs)(`div`,{className:`compass-main`,children:[(0,A.jsxs)(`span`,{className:`compass-kicker`,children:[(0,A.jsx)(me,{size:16}),` NEXT TRACE`]}),(0,A.jsx)(`h2`,{children:a?`${a.location.name}부터 확인`:t.canAdvance?`2라운드를 열 준비가 됐습니다`:`확보한 파일을 정리할 차례`}),(0,A.jsx)(`p`,{children:a?`${e.round}라운드에서 아직 방문하지 않은 현장입니다. 장소 상태와 남은 단서 수만 보고, 어떤 증거를 연결할지는 팀이 직접 판단하세요.`:t.canAdvance?`1라운드 핵심 현장은 충분히 확인했습니다. 남은 장소를 더 둘러보거나 소지품 조사로 넘어갈 수 있습니다.`:`현재 라운드의 현장은 모두 확인했습니다. 수첩과 모순 보드에서 읽은 내용을 정리하세요.`}),(0,A.jsx)(`div`,{className:`compass-progress`,"aria-label":`현재 라운드 조사율 ${s}%`,children:(0,A.jsx)(`span`,{style:{width:`${s}%`}})})]}),(0,A.jsxs)(`div`,{className:`compass-metrics`,"aria-label":`수사 상태 요약`,children:[(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`strong`,{children:t.availableCount}),`조사 가능`]}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`strong`,{children:t.completeCount}),`완료`]}),(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`strong`,{children:t.lockedCount}),`잠김`]})]}),(0,A.jsx)(`div`,{className:`compass-candidates`,children:o.length>0?o.map((e,t)=>(0,A.jsxs)(`button`,{type:`button`,className:`candidate-card ${t===0?`primary`:``}`,onClick:()=>n(e.location),children:[(0,A.jsx)(`span`,{className:`status-pill`,children:t===0?`NEXT`:e.label}),(0,A.jsx)(`strong`,{children:e.location.name}),(0,A.jsxs)(`small`,{children:[e.location.short,` · 단서 `,e.total,`건 대기`]})]},e.location.id)):(0,A.jsxs)(`div`,{className:`candidate-card empty`,children:[(0,A.jsx)(`span`,{className:`status-pill`,children:`FILE`}),(0,A.jsx)(`strong`,{children:`수첩과 보드 확인`}),(0,A.jsx)(`small`,{children:`새 장소보다 기존 파일 정리가 필요한 상태입니다.`})]})}),(0,A.jsxs)(`div`,{className:`compass-actions`,children:[t.canAdvance&&(0,A.jsxs)(`button`,{type:`button`,className:`primary-action slim`,onClick:r,children:[(0,A.jsx)(ie,{size:18}),` 2라운드 시작`]}),(0,A.jsxs)(`button`,{type:`button`,className:`secondary-action slim`,onClick:()=>i(e=>({...e,activeTab:`map`})),children:[(0,A.jsx)(de,{size:18}),` 지도 보기`]})]})]})}function pt({game:e,collectLocation:t,advanceRound:n,summary:r}){let i=new Set(r.primaryNext?[r.primaryNext.location.id]:[]);return(0,A.jsxs)(`section`,{className:`map-stage`,children:[(0,A.jsxs)(`div`,{className:`section-heading`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`수련원 지도`}),(0,A.jsx)(`h2`,{children:`장소를 조사해 증거를 수집하세요`})]}),r.canAdvance&&(0,A.jsxs)(`button`,{type:`button`,className:`secondary-action`,onClick:n,children:[`2라운드 시작 `,(0,A.jsx)(ie,{size:18})]})]}),(0,A.jsxs)(`div`,{className:`map-board`,children:[(0,A.jsxs)(`svg`,{viewBox:`0 0 100 100`,className:`map-paths`,"aria-hidden":`true`,children:[(0,A.jsx)(`path`,{d:`M22 46 C35 39, 43 40, 57 48 S74 43, 78 30`}),(0,A.jsx)(`path`,{d:`M36 22 C39 39, 49 44, 57 48 S73 54, 81 57`}),(0,A.jsx)(`path`,{d:`M57 48 C55 61, 59 70, 67 70`}),(0,A.jsx)(`path`,{d:`M49 82 C42 78, 33 77, 25 79`}),(0,A.jsx)(`path`,{d:`M49 82 C58 78, 63 73, 67 70`})]}),(0,A.jsxs)(`div`,{className:`map-building main`,children:[`본관 로비`,(0,A.jsx)(`br`,{}),(0,A.jsx)(`span`,{children:`진열장`})]}),(0,A.jsxs)(`div`,{className:`map-building annex`,children:[(0,A.jsx)(`strong`,{children:`별관`}),(0,A.jsx)(`span`,{children:`공예실 · 강당`})]}),r.locationStates.map(e=>{let{location:n}=e,r=n.icon,a=i.has(n.id);return(0,A.jsxs)(`button`,{type:`button`,className:`map-node ${e.status} ${a?`next`:``}`,style:{left:`${n.x}%`,top:`${n.y}%`},onClick:()=>t(n),children:[(0,A.jsx)(r,{size:19}),(0,A.jsx)(`span`,{children:n.name}),(0,A.jsx)(`small`,{children:e.locked?`2R 잠김`:e.complete?`확보 ${e.collectedCount}/${e.total}`:`대기 ${e.total}건`}),(0,A.jsx)(`em`,{children:a?`NEXT`:e.label})]},n.id)})]}),(0,A.jsx)(`div`,{className:`map-notes`,children:r.locationStates.map(e=>(0,A.jsxs)(`span`,{className:`${e.complete?`done`:``} ${e.available?`available`:``}`,children:[(0,A.jsx)(`strong`,{children:e.label}),` `,e.location.name,`: `,e.location.note]},e.location.id))})]})}function mt({cards:e,priorityIds:t=[]}){let[n,r]=(0,S.useState)(`전체`),i=[`전체`,...Object.keys(Ae)],a=Qe(e,t),o=n===`전체`?a:a.filter(e=>e.tags.includes(n));return(0,A.jsxs)(`section`,{className:`panel-section`,children:[(0,A.jsx)(`div`,{className:`section-heading`,children:(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`수사 수첩`}),(0,A.jsx)(`h2`,{children:`수집한 증거와 진술`})]})}),(0,A.jsx)(`div`,{className:`filter-row`,children:i.map(e=>(0,A.jsx)(`button`,{type:`button`,className:n===e?`chip active`:`chip`,onClick:()=>r(e),style:e===`전체`?void 0:{"--chip":Ae[e]},children:e},e))}),(0,A.jsx)(`div`,{className:`evidence-grid`,children:o.map((e,t)=>(0,A.jsx)(St,{card:e,tilt:t%4},e.id))})]})}function ht({game:e,requestConsensus:t,presentEvidence:n}){let[r,i]=(0,S.useState)(`park`),[a,o]=(0,S.useState)(``),s=je[r],c=Ue[r],l=e.collected.filter(e=>e.startsWith(`E`));return(0,A.jsxs)(`section`,{className:`suspect-stage`,children:[(0,A.jsx)(`div`,{className:`suspect-list`,children:Object.values(je).sort((e,t)=>e.order-t.order).map(t=>(0,A.jsxs)(`button`,{type:`button`,className:`suspect-tile ${r===t.id?`active`:``} ${e.eliminated.includes(t.id)?`cleared`:``}`,onClick:()=>i(t.id),children:[(0,A.jsx)(At,{suspect:t}),(0,A.jsx)(`span`,{children:t.name}),(0,A.jsx)(`small`,{children:t.role}),e.eliminated.includes(t.id)&&(0,A.jsx)(`b`,{children:`소거`})]},t.id))}),(0,A.jsxs)(`div`,{className:`interrogation`,children:[(0,A.jsxs)(`div`,{className:`suspect-profile`,children:[(0,A.jsx)(At,{suspect:s,large:!0}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:s.function}),(0,A.jsx)(`h2`,{children:s.name}),(0,A.jsxs)(`p`,{children:[s.age,`세 · `,s.role]})]}),(0,A.jsx)(`div`,{className:`suspicion-meter`,"aria-label":`초기 의심도 ${s.suspicion}`,children:(0,A.jsx)(`span`,{style:{width:`${s.suspicion}%`,background:s.accent}})})]}),(0,A.jsx)(`p`,{className:`profile-copy`,children:s.intro}),(0,A.jsx)(`blockquote`,{children:s.statement}),(0,A.jsxs)(`div`,{className:`interrogation-grid`,children:[(0,A.jsxs)(`div`,{className:`question-box`,children:[(0,A.jsxs)(`h3`,{children:[(0,A.jsx)(fe,{size:18}),` 열린 질문`]}),(0,A.jsxs)(`p`,{children:[`남은 질문권: `,e.questionsLeft]}),c.map(n=>{let i=e.askedQuestions[`${r}:${n.id}`];return(0,A.jsxs)(`button`,{type:`button`,className:`line-button`,disabled:i||e.questionsLeft<=0,onClick:()=>t({type:`ask`,suspectId:r,question:n,title:`질문권 사용`,body:`"${n.label}" 질문을 팀과 합의했나요?`}),children:[i?(0,A.jsx)(re,{size:16}):(0,A.jsx)(fe,{size:16}),n.label]},n.id)})]}),(0,A.jsxs)(`div`,{className:`question-box`,children:[(0,A.jsxs)(`h3`,{children:[(0,A.jsx)(ce,{size:18}),` 증거 제시`]}),(0,A.jsxs)(`select`,{className:`select-input full`,value:a,onChange:e=>o(e.target.value),children:[(0,A.jsx)(`option`,{value:``,children:`수집한 증거 선택`}),l.map(e=>(0,A.jsxs)(`option`,{value:e,children:[e,` · `,Ne[e].title]},e))]}),(0,A.jsxs)(`button`,{type:`button`,className:`secondary-action full`,disabled:!a,onClick:()=>{n(r,a),o(``)},children:[(0,A.jsx)(he,{size:18}),` 제시하기`]})]})]}),(0,A.jsx)(`div`,{className:`log-list`,"aria-live":`polite`,children:e.interrogationLog.slice(0,5).map((e,t)=>(0,A.jsxs)(`div`,{className:`log-entry`,children:[(0,A.jsxs)(`strong`,{children:[je[e.suspectId].name,` · `,e.label]}),(0,A.jsx)(`span`,{children:e.answer})]},`${e.suspectId}-${e.label}-${t}`))})]})]})}function gt({game:e,cards:t,visibleInsights:n,toggleCardSelection:r,requestConsensus:i}){let a=t.filter(e=>e.id.startsWith(`E`)||e.id.startsWith(`ST`)),o=new Set(e.solvedLinks.flatMap(e=>e.required));return(0,A.jsxs)(`section`,{className:`board-stage`,children:[(0,A.jsxs)(`div`,{className:`section-heading`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`모순 보드`}),(0,A.jsx)(`h2`,{children:`2~3장의 증거를 연결하세요`})]}),(0,A.jsxs)(`button`,{type:`button`,className:`primary-action slim`,disabled:e.selectedCards.length<2,onClick:()=>i({type:`connect`,title:`함께 연결하기`,body:`${Ze(e.selectedCards).join(`, `)} 카드를 연결하기로 팀이 합의했나요?`}),children:[(0,A.jsx)(O,{size:18}),` 함께 연결`]})]}),(0,A.jsxs)(`div`,{className:`board-layout`,children:[(0,A.jsxs)(`div`,{className:`corkboard`,children:[(0,A.jsx)(`svg`,{className:`thread-layer`,viewBox:`0 0 100 100`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:n.slice(0,8).map((e,t)=>(0,A.jsx)(`path`,{d:`M${10+t*9%70} ${18+t*13%58} C 42 ${12+t*3}, 56 ${88-t*4}, ${86-t*7%70} ${70-t*5%45}`},`${e.id}-${t}`))}),a.map((t,n)=>(0,A.jsxs)(`button`,{type:`button`,className:`mini-card ${e.selectedCards.includes(t.id)?`selected`:``} ${o.has(t.id)?`solved`:``}`,style:{"--rotate":`${[-2,1.5,-1,2.2,-1.8][n%5]}deg`,"--pin":Ae[t.tags[0]]||`#2F5D50`},onClick:()=>r(t.id),children:[(0,A.jsx)(`span`,{className:`pin-dot`}),(0,A.jsx)(`strong`,{children:t.id}),(0,A.jsx)(`small`,{children:t.title})]},t.id))]}),(0,A.jsxs)(`div`,{className:`insight-stack`,children:[(0,A.jsxs)(`h3`,{children:[(0,A.jsx)(te,{size:18}),` 발견한 통찰`]}),e.boardFeedback&&(0,A.jsx)(_t,{feedback:e.boardFeedback}),n.length===0&&(0,A.jsx)(`p`,{className:`empty-copy`,children:`아직 연결된 모순이 없습니다. 발자국, 사진, 열쇠의 차이를 먼저 맞춰 보세요.`}),n.map(e=>(0,A.jsx)(jt,{rule:e},e.key||e.id)),e.insights.includes(`M4`)&&e.collected.includes(`E08`)&&!e.motiveSolved&&(0,A.jsxs)(`button`,{type:`button`,className:`primary-action full`,onClick:()=>i({type:`motive`,title:`동기 재구성`,body:`파편 체인과 E08을 바탕으로 진짜 동기를 팀과 합의해 보세요.`}),children:[(0,A.jsx)(D,{size:18}),` 동기 재구성`]})]})]})]})}function _t({feedback:e}){return(0,A.jsxs)(`article`,{className:`board-feedback`,"aria-live":`polite`,children:[(0,A.jsxs)(`div`,{className:`board-feedback__head`,children:[(0,A.jsx)(ce,{size:18}),(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`span`,{children:[`WRONG LINK REVIEW · `,e.missCount]}),(0,A.jsx)(`strong`,{children:`단서 유형을 다시 맞춰 보세요`})]})]}),(0,A.jsx)(`p`,{children:e.summary}),e.selectedTypes.length>0&&(0,A.jsxs)(`div`,{className:`board-feedback__row`,children:[(0,A.jsx)(`span`,{children:`이번 조합`}),(0,A.jsx)(`div`,{children:e.selectedTypes.map(e=>(0,A.jsx)(`em`,{children:e},e))})]}),(0,A.jsxs)(`div`,{className:`board-feedback__row focus`,children:[(0,A.jsx)(`span`,{children:`다시 읽을 유형`}),(0,A.jsx)(`div`,{children:e.focusTypes.map(e=>(0,A.jsx)(`em`,{children:e},e))})]}),(0,A.jsx)(`small`,{children:e.nextCheck})]})}function vt({game:e,requestConsensus:t}){return(0,A.jsxs)(`section`,{className:`panel-section`,children:[(0,A.jsx)(`div`,{className:`section-heading`,children:(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`힌트 서랍`}),(0,A.jsx)(`h2`,{children:`막힐 때만 팀 합의로 여세요`})]})}),(0,A.jsx)(`div`,{className:`hint-list`,children:Ge.map((n,r)=>{let i=r<e.hintLevel,a=r===e.hintLevel;return(0,A.jsxs)(`article`,{className:`hint-card ${i?`opened`:``}`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`span`,{children:n.title}),(0,A.jsx)(`strong`,{children:n.cost?`-${n.cost}점`:`감점 없음`})]}),i?(0,A.jsx)(`p`,{children:n.body}):(0,A.jsx)(`p`,{children:`팀 전원 동의 후 열람`}),a&&(0,A.jsxs)(`button`,{type:`button`,className:`secondary-action`,onClick:()=>t({type:`hint`,title:n.title,body:`${n.cost?`${n.cost}점 감점으로`:`감점 없이`} 힌트를 열까요?`}),children:[(0,A.jsx)(ae,{size:18}),` 힌트 열기`]})]},n.title)})})]})}function yt({game:e,updateVerdict:t,updateVerdictElimination:n,requestConsensus:r,setGame:i}){let a=e.verdictDraft,o=a.suspect&&a.motive&&a.evidence.length===3&&a.eliminations.oh&&a.eliminations.han&&a.eliminations.park,s=e=>{if(a.evidence.includes(e)){t({evidence:a.evidence.filter(t=>t!==e)});return}a.evidence.length>=3||t({evidence:[...a.evidence,e]})};return(0,A.jsxs)(`main`,{className:`verdict page-pad`,children:[(0,A.jsxs)(`button`,{type:`button`,className:`ghost-button back`,onClick:()=>i(e=>({...e,phase:`hub`,activeTab:`board`})),children:[(0,A.jsx)(ie,{className:`flip`,size:16}),` 수사 본부`]}),(0,A.jsxs)(`section`,{className:`verdict-header`,children:[(0,A.jsx)(`p`,{className:`eyebrow`,children:`최종 지목`}),(0,A.jsx)(`h1`,{children:`팀의 결론을 제출하세요`}),(0,A.jsx)(`p`,{children:`정답 이름보다 근거 연결이 더 중요합니다. 증거 3개와 세 후보의 소거 이유를 함께 제출하세요.`})]}),(0,A.jsxs)(`section`,{className:`verdict-grid`,children:[(0,A.jsxs)(`div`,{className:`verdict-block`,children:[(0,A.jsx)(`h2`,{children:`범인 지목`}),(0,A.jsx)(`div`,{className:`option-grid`,children:Object.values(je).sort((e,t)=>e.order-t.order).map(e=>(0,A.jsxs)(`button`,{type:`button`,className:a.suspect===e.id?`choice active`:`choice`,onClick:()=>t({suspect:e.id}),children:[(0,A.jsx)(At,{suspect:e}),(0,A.jsx)(`span`,{children:e.name})]},e.id))})]}),(0,A.jsxs)(`div`,{className:`verdict-block`,children:[(0,A.jsx)(`h2`,{children:`진짜 동기`}),(0,A.jsx)(`div`,{className:`option-grid motives`,children:[[`money`,`돈`],[`grudge`,`원한`],[`protect`,`트로피 보호`],[`cover`,`실수 은폐`]].map(([e,n])=>(0,A.jsx)(`button`,{type:`button`,className:a.motive===e?`choice active`:`choice`,onClick:()=>t({motive:e}),children:n},e))})]}),(0,A.jsxs)(`div`,{className:`verdict-block wide`,children:[(0,A.jsx)(`h2`,{children:`근거 3개 선택`}),(0,A.jsx)(`div`,{className:`evidence-pick-grid`,children:e.collected.filter(e=>e.startsWith(`E`)).map(e=>(0,A.jsxs)(`button`,{type:`button`,className:a.evidence.includes(e)?`pick active`:`pick`,onClick:()=>s(e),children:[(0,A.jsx)(`strong`,{children:e}),(0,A.jsx)(`span`,{children:Ne[e].title})]},e))})]}),(0,A.jsxs)(`div`,{className:`verdict-block wide`,children:[(0,A.jsx)(`h2`,{children:`3인 소거 이유`}),(0,A.jsx)(Mt,{label:`오미자`,value:a.eliminations.oh,onChange:e=>n(`oh`,e),options:[[`cat`,`발자국·고양이`],[`photo`,`사진 알리바이`],[`time`,`15:13 시간 모순`]]}),(0,A.jsx)(Mt,{label:`한가람`,value:a.eliminations.han,onChange:e=>n(`han`,e),options:[[`cat`,`발자국·고양이`],[`photo`,`사진 알리바이`],[`time`,`15:13 시간 모순`]]}),(0,A.jsx)(Mt,{label:`박솔`,value:a.eliminations.park,onChange:e=>n(`park`,e),options:[[`cat`,`발자국·고양이`],[`photo`,`사진 알리바이`],[`time`,`15:13 시간 모순`]]})]})]}),(0,A.jsx)(`div`,{className:`verdict-submit`,children:(0,A.jsxs)(`button`,{type:`button`,className:`primary-action`,disabled:!o,onClick:()=>r({type:`submit`,title:`최종 답안 제출`,body:`팀 전원이 이 결론에 동의했나요? 제출하면 진상 공개로 넘어갑니다.`}),children:[(0,A.jsx)(_e,{size:20}),` 팀 전원 동의 후 제출`]})})]})}function bt({game:e,setGame:t}){let n=Ke[e.revealIndex],r=e.revealIndex===Ke.length-1;return(0,A.jsx)(`main`,{className:`reveal page-pad`,children:(0,A.jsxs)(`section`,{className:`reveal-card`,children:[(0,A.jsxs)(`p`,{className:`eyebrow`,children:[`진상 공개 `,e.revealIndex+1,`/`,Ke.length]}),(0,A.jsx)(`h1`,{children:n.title}),(0,A.jsx)(`p`,{children:n.body}),n.visual===`box`&&(0,A.jsx)(Rt,{}),n.lesson&&(0,A.jsx)(`blockquote`,{className:`lesson`,children:n.lesson}),(0,A.jsxs)(`button`,{type:`button`,className:`primary-action`,onClick:()=>{t(r?e=>({...e,phase:`result`}):e=>({...e,revealIndex:e.revealIndex+1}))},children:[r?`결과 보기`:`다음`,` `,(0,A.jsx)(ie,{size:20})]})]})})}function xt({game:e,resetGame:t}){let n=ot(e.finalScore||0),r=Math.round((e.finalScore||0)/ke*100);return(0,A.jsx)(`main`,{className:`result page-pad`,children:(0,A.jsxs)(`section`,{className:`result-panel`,children:[(0,A.jsxs)(`div`,{className:`result-stamp`,"aria-hidden":`true`,children:[(0,A.jsx)(_e,{size:54}),(0,A.jsx)(`span`,{children:`CASE CLOSED`})]}),(0,A.jsx)(`p`,{className:`eyebrow`,children:`FINAL REPORT`}),(0,A.jsx)(`h1`,{children:n}),(0,A.jsxs)(`div`,{className:`score-ring`,style:{"--score":`${Math.min(100,r)}%`},children:[(0,A.jsx)(`strong`,{children:e.finalScore}),(0,A.jsxs)(`span`,{children:[`/ `,ke]})]}),(0,A.jsxs)(`p`,{children:[e.teamName,`의 기록입니다. 발견한 모순 `,e.insights.filter(e=>/^M[1-6]$/.test(e)).length,`개, 힌트 감점 `,e.hintPenalty,`점.`]}),(0,A.jsxs)(`button`,{type:`button`,className:`primary-action`,onClick:t,children:[(0,A.jsx)(k,{size:20}),` 새 팀으로 다시 시작`]})]})})}function St({card:e,compact:t=!1,tilt:n=0}){return(0,A.jsxs)(`article`,{className:`evidence-card ${t?`compact`:``}`,style:{"--tilt":`${[-.8,.6,-.4,.9][n]||0}deg`},children:[(0,A.jsxs)(`div`,{className:`evidence-card__head`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`span`,{className:`card-stamp`,children:e.id}),e.place&&(0,A.jsx)(`small`,{children:e.place})]}),(0,A.jsx)(`div`,{className:`tag-row`,children:e.tags.map(e=>(0,A.jsx)(`span`,{style:{"--tag":Ae[e]||`#2F5D50`},children:e},e))})]}),(0,A.jsx)(`h3`,{children:e.title}),e.caseOverview?(0,A.jsx)(Tt,{overview:e.caseOverview}):e.lockEvidence?(0,A.jsx)(j,{inspection:e.lockEvidence}):e.floorEvidence?(0,A.jsx)(Et,{floor:e.floorEvidence}):e.schedule?(0,A.jsx)(Dt,{items:e.schedule,note:e.scheduleNote}):e.cctvLog?(0,A.jsx)(Ot,{events:e.cctvLog,gap:e.cctvGap}):e.visualEvidence?(0,A.jsx)(Ct,{visual:e.visualEvidence,body:e.body}):(0,A.jsx)(`p`,{children:e.body})]})}function Ct({visual:e,body:t}){return(0,A.jsxs)(`div`,{className:`evidence-visual ${e.layout} ${e.priority?`priority`:``}`,"aria-label":`${e.label} 시각화`,children:[(0,A.jsxs)(`div`,{className:`evidence-visual__summary`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.summary})]}),(0,A.jsx)(wt,{visual:e}),e.points?.length>0&&(0,A.jsx)(`div`,{className:`evidence-visual__points`,children:e.points.map(e=>(0,A.jsxs)(`div`,{className:`visual-point ${e.tone||``}`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},`${e.label}-${e.title}`))}),(0,A.jsx)(`p`,{className:`evidence-visual__body`,children:t})]})}function wt({visual:e}){return e.layout===`route`?(0,A.jsxs)(`div`,{className:`visual-artifact route`,"aria-hidden":`true`,children:[(0,A.jsx)(`div`,{className:`visual-route-line`}),(0,A.jsx)(`div`,{className:`visual-route-nodes`,children:e.nodes.map((t,n)=>(0,A.jsx)(`span`,{className:n===e.nodes.length-1?`end`:``,children:t},`${t}-${n}`))}),(0,A.jsx)(`div`,{className:`visual-route-markers`,children:e.markers.map(e=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},e.label))})]}):e.layout===`timeline`||e.layout===`decision`?(0,A.jsxs)(`div`,{className:`visual-artifact ${e.layout}`,"aria-hidden":`true`,children:[(0,A.jsxs)(`div`,{className:`visual-signal-bar`,children:[(0,A.jsx)(`span`,{children:e.layout===`decision`?`DECISION LOG`:`TIME LOG`}),(0,A.jsx)(`i`,{})]}),(0,A.jsx)(`div`,{className:`visual-timeline`,children:e.events.map(e=>(0,A.jsxs)(`div`,{className:`visual-event`,children:[(0,A.jsx)(`time`,{children:e.time}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},`${e.time}-${e.title}`))})]}):e.layout===`document`?(0,A.jsxs)(`div`,{className:`visual-artifact document`,"aria-hidden":`true`,children:[(0,A.jsx)(`div`,{className:`visual-paper-tab`,children:e.label}),(0,A.jsx)(`div`,{className:`visual-document-rows`,children:e.rows.map(e=>(0,A.jsxs)(`div`,{className:`visual-doc-row ${e.tone||``}`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.value}),(0,A.jsx)(`small`,{children:e.detail})]},`${e.label}-${e.value}`))})]}):e.layout===`comparison`?(0,A.jsx)(`div`,{className:`visual-artifact comparison`,"aria-hidden":`true`,children:e.panels.map(e=>(0,A.jsxs)(`div`,{className:`visual-panel`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},`${e.label}-${e.title}`))}):e.layout===`contradiction`?(0,A.jsx)(`div`,{className:`visual-artifact contradiction`,"aria-hidden":`true`,children:e.pairs.map((e,t)=>(0,A.jsxs)(`div`,{className:`visual-pair`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`span`,{children:`주장`}),(0,A.jsx)(`strong`,{children:e.claim})]}),(0,A.jsx)(ie,{size:18}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`span`,{children:`확인`}),(0,A.jsx)(`strong`,{children:e.fact})]})]},`${e.claim}-${t}`))}):(0,A.jsx)(`div`,{className:`visual-artifact object`,"aria-hidden":`true`,children:e.items.map(e=>(0,A.jsxs)(`div`,{className:`visual-object-chip`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.value}),(0,A.jsx)(`small`,{children:e.detail})]},`${e.label}-${e.value}`))})}function Tt({overview:e}){return(0,A.jsxs)(`div`,{className:`case-overview`,"aria-label":`사건 개요 핵심 요약`,children:[(0,A.jsxs)(`div`,{className:`case-overview__hero`,children:[(0,A.jsx)(`div`,{className:`case-trophy-mark`,"aria-hidden":`true`,children:(0,A.jsx)(ge,{size:18})}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`strong`,{children:e.headline}),(0,A.jsx)(`span`,{children:e.summary})]})]}),(0,A.jsx)(`div`,{className:`case-metric-grid`,children:e.metrics.map(e=>(0,A.jsxs)(`div`,{className:`case-metric`,children:[(0,A.jsx)(`strong`,{children:e.value}),(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`small`,{children:e.detail})]},e.label))}),(0,A.jsx)(`div`,{className:`case-flow`,children:e.flow.map(e=>(0,A.jsxs)(`div`,{className:`case-flow-step`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},e.label))})]})}function Et({floor:e}){return(0,A.jsxs)(`div`,{className:`floor-evidence`,"aria-label":`로비 바닥 동선 조사`,children:[(0,A.jsxs)(`div`,{className:`floor-scene`,children:[(0,A.jsxs)(`div`,{className:`lobby-floor-map`,"aria-hidden":`true`,children:[(0,A.jsx)(`div`,{className:`floor-zone kitchen`,children:`주방문`}),(0,A.jsx)(`div`,{className:`floor-zone backdoor`,children:`뒷문`}),(0,A.jsx)(`div`,{className:`floor-display-case`,children:`진열장`}),(0,A.jsx)(`div`,{className:`floor-distance`,children:e.distance}),(0,A.jsx)(`div`,{className:`footprint-trail`,children:Array.from({length:7},(e,t)=>(0,A.jsx)(`i`,{},t))}),(0,A.jsx)(`div`,{className:`glove-marker`,children:`왼쪽 장갑`})]}),(0,A.jsxs)(`div`,{className:`floor-summary`,children:[(0,A.jsx)(`span`,{children:`로비 동선`}),(0,A.jsx)(`strong`,{children:e.summary}),(0,A.jsxs)(`small`,{children:[e.route.from,`에서 `,e.route.to,`까지: `,e.route.note]})]})]}),(0,A.jsx)(`div`,{className:`floor-finding-grid`,children:e.findings.map(e=>(0,A.jsxs)(`div`,{className:`floor-finding ${e.tone||``}`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},e.label))})]})}function j({inspection:e}){return(0,A.jsxs)(`div`,{className:`lock-evidence`,"aria-label":`진열장과 열쇠 감식 요약`,children:[(0,A.jsxs)(`div`,{className:`lock-scene`,children:[(0,A.jsxs)(`div`,{className:`display-case-diagram`,"aria-hidden":`true`,children:[(0,A.jsxs)(`div`,{className:`display-case-glass`,children:[(0,A.jsx)(`span`,{children:`NO BREAK`}),(0,A.jsx)(`i`,{})]}),(0,A.jsx)(`div`,{className:`display-case-lock`,children:(0,A.jsx)(ue,{size:18})}),(0,A.jsxs)(`div`,{className:`oil-trace`,children:[(0,A.jsx)(le,{size:15}),(0,A.jsx)(`span`,{children:`기름기`})]})]}),(0,A.jsxs)(`div`,{className:`lock-summary`,children:[(0,A.jsx)(`span`,{children:`현장 감식`}),(0,A.jsx)(`strong`,{children:e.summary}),(0,A.jsx)(`small`,{children:e.takeaway})]})]}),(0,A.jsx)(`div`,{className:`lock-finding-grid`,children:e.findings.map(e=>(0,A.jsxs)(`div`,{className:`lock-finding ${e.tone||``}`,children:[(0,A.jsx)(`span`,{children:e.label}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`small`,{children:e.detail})]},e.label))}),(0,A.jsxs)(`div`,{className:`key-compare`,children:[(0,A.jsxs)(`div`,{className:`key-compare__head`,children:[(0,A.jsx)(E,{size:15}),(0,A.jsx)(`strong`,{children:`열쇠 2개 대조`})]}),(0,A.jsx)(`div`,{className:`key-compare-grid`,children:e.keys.map(e=>(0,A.jsxs)(`div`,{className:`key-card ${e.tone||``}`,children:[(0,A.jsx)(`span`,{children:e.access}),(0,A.jsx)(`strong`,{children:e.source}),(0,A.jsx)(`small`,{children:e.marker})]},e.source))})]})]})}function Dt({items:e,note:t}){return(0,A.jsxs)(`div`,{className:`schedule-evidence`,"aria-label":`오늘의 일정 타임라인`,children:[e.map(e=>(0,A.jsxs)(`div`,{className:`schedule-slot ${e.emphasis?`emphasis`:``}`,children:[(0,A.jsx)(`time`,{className:`schedule-time`,dateTime:e.time,children:e.time}),(0,A.jsxs)(`div`,{className:`schedule-detail`,children:[(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`span`,{children:e.detail}),e.owner&&(0,A.jsx)(`small`,{children:e.owner})]})]},`${e.time}-${e.title}`)),t&&(0,A.jsxs)(`div`,{className:`schedule-note`,children:[(0,A.jsx)(se,{size:14}),(0,A.jsx)(`span`,{children:t})]})]})}function Ot({events:e,gap:t}){return(0,A.jsxs)(`div`,{className:`cctv-evidence`,"aria-label":`로비 CCTV 시간 기록`,children:[(0,A.jsxs)(`div`,{className:`cctv-signal`,children:[(0,A.jsxs)(`span`,{children:[(0,A.jsx)(`i`,{}),` REC`]}),(0,A.jsx)(`strong`,{children:t}),(0,A.jsx)(`em`,{children:`NO SIGNAL`})]}),(0,A.jsx)(`div`,{className:`cctv-log-grid`,children:e.map(e=>(0,A.jsxs)(`div`,{className:`cctv-frame ${e.tone||``}`,children:[(0,A.jsxs)(`div`,{className:`cctv-frame__meta`,children:[(0,A.jsx)(`time`,{children:e.time}),(0,A.jsx)(`span`,{children:e.status})]}),(0,A.jsx)(`strong`,{children:e.title}),(0,A.jsx)(`p`,{children:e.detail})]},`${e.time}-${e.title}`))})]})}function kt({suspect:e}){return(0,A.jsxs)(`article`,{className:`suspect-brief`,style:{"--suspect":e.accent},children:[(0,A.jsxs)(`div`,{className:`suspect-brief__file`,children:[(0,A.jsx)(At,{suspect:e}),(0,A.jsxs)(`div`,{className:`suspect-brief__identity`,children:[(0,A.jsxs)(`span`,{className:`statement-id`,children:[`ST-`,e.id.toUpperCase()]}),(0,A.jsx)(`strong`,{children:e.name}),(0,A.jsxs)(`span`,{children:[e.age,`세 · `,e.role]})]}),(0,A.jsxs)(`div`,{className:`suspect-brief__meta`,children:[(0,A.jsx)(`span`,{children:e.function}),(0,A.jsxs)(`span`,{children:[`용의자 `,e.order]})]})]}),(0,A.jsxs)(`div`,{className:`suspect-brief__statement`,children:[(0,A.jsx)(`span`,{children:`1차 진술 기록`}),(0,A.jsx)(`p`,{children:e.statement})]}),(0,A.jsxs)(`div`,{className:`suspect-brief__chips`,"aria-label":`진술 스캔 포인트`,children:[(0,A.jsx)(`span`,{children:`역할`}),(0,A.jsx)(`strong`,{children:e.intro})]})]})}function At({suspect:e,large:t=!1}){return(0,A.jsx)(`span`,{className:`avatar ${t?`large`:``}`,style:{"--avatar":e.accent},children:e.avatar})}function jt({rule:e}){return(0,A.jsxs)(`article`,{className:`insight-card ${e.kind}`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(te,{size:18}),(0,A.jsx)(`strong`,{children:e.title})]}),e.required?.length>0&&(0,A.jsx)(`div`,{className:`link-evidence`,"aria-label":`연결된 증거`,children:e.required.map(e=>(0,A.jsx)(`span`,{children:e},e))}),(0,A.jsx)(`p`,{children:e.body}),e.stamp&&(0,A.jsx)(`span`,{className:`stamp-label`,children:e.stamp})]})}function Mt({label:e,value:t,onChange:n,options:r}){return(0,A.jsxs)(`label`,{className:`elim-row`,children:[(0,A.jsx)(`span`,{children:e}),(0,A.jsxs)(`select`,{className:`select-input`,"aria-label":e,value:t,onChange:e=>n(e.target.value),children:[(0,A.jsx)(`option`,{value:``,children:`소거 이유 선택`}),r.map(([e,t])=>(0,A.jsx)(`option`,{value:e,children:t},e))]})]})}function Nt({game:e,payload:t,onCancel:n,onConfirm:r}){return(0,A.jsx)(`div`,{className:`modal-backdrop`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`consensus-title`,children:(0,A.jsxs)(`section`,{className:`modal-sheet`,children:[(0,A.jsx)(`button`,{type:`button`,className:`icon-close`,onClick:n,"aria-label":`닫기`,children:(0,A.jsx)(be,{size:20})}),(0,A.jsx)(`p`,{className:`eyebrow`,children:`의논 → 합의`}),(0,A.jsx)(`h2`,{id:`consensus-title`,children:t.title}),(0,A.jsx)(`p`,{children:t.body}),e.rolesEnabled&&(0,A.jsx)(`blockquote`,{children:qe[e.roleCursor]}),(0,A.jsxs)(`div`,{className:`modal-actions`,children:[(0,A.jsx)(`button`,{type:`button`,className:`secondary-action`,onClick:n,children:`더 의논하기`}),(0,A.jsxs)(`button`,{type:`button`,className:`primary-action slim`,onClick:r,children:[(0,A.jsx)(re,{size:18}),` 팀 전원 동의`]})]})]})})}function Pt({onChoose:e,onClose:t}){return(0,A.jsx)(`div`,{className:`modal-backdrop`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`motive-title`,children:(0,A.jsxs)(`section`,{className:`modal-sheet motive`,children:[(0,A.jsx)(`button`,{type:`button`,className:`icon-close`,onClick:t,"aria-label":`닫기`,children:(0,A.jsx)(be,{size:20})}),(0,A.jsx)(`p`,{className:`eyebrow`,children:`동기 재구성`}),(0,A.jsx)(`h2`,{id:`motive-title`,children:`이건 도둑질일까요, 다른 무엇일까요?`}),(0,A.jsx)(`p`,{children:`트로피는 사라지기 전에 이미 부러져 있었습니다. E08의 18:30 메모까지 연결해 진짜 이유를 고르세요.`}),(0,A.jsx)(`div`,{className:`option-grid motives`,children:[[`money`,`돈`],[`grudge`,`원한`],[`protect`,`트로피 보호`],[`cover`,`실수 은폐`]].map(([t,n])=>(0,A.jsx)(`button`,{type:`button`,className:`choice`,onClick:()=>e(t),children:n},t))})]})})}function Ft({toast:e,onClose:t}){return(0,A.jsxs)(`div`,{className:`toast ${e.type}`,role:`status`,children:[(0,A.jsx)(`span`,{children:e.text}),(0,A.jsx)(`button`,{type:`button`,onClick:t,"aria-label":`알림 닫기`,children:(0,A.jsx)(be,{size:16})})]})}function It(){return(0,A.jsxs)(`figure`,{className:`dossier-desk dossier-art-frame`,children:[(0,A.jsx)(`img`,{className:`dossier-art`,src:`/assets/golden-pinecone-case-art.png`,alt:`황금 솔방울 트로피와 수련원 단서가 정리된 수사 보드`,decoding:`async`}),(0,A.jsxs)(`figcaption`,{className:`dossier-art-caption`,"aria-hidden":`true`,children:[(0,A.jsx)(`span`,{children:`CASE 30-PS`}),(0,A.jsx)(`strong`,{children:`프리미엄 수사 파일`})]})]})}function Lt(){return(0,A.jsx)(`div`,{className:`trophy-art`,"aria-hidden":`true`,children:(0,A.jsxs)(`svg`,{viewBox:`0 0 260 260`,children:[(0,A.jsx)(`defs`,{children:(0,A.jsxs)(`linearGradient`,{id:`gold`,x1:`0`,x2:`1`,y1:`0`,y2:`1`,children:[(0,A.jsx)(`stop`,{offset:`0`,stopColor:`#F1D779`}),(0,A.jsx)(`stop`,{offset:`0.55`,stopColor:`#C9A227`}),(0,A.jsx)(`stop`,{offset:`1`,stopColor:`#8D6F16`})]})}),(0,A.jsx)(`path`,{d:`M130 24 C176 42 204 80 194 122 C187 154 160 174 130 178 C100 174 73 154 66 122 C56 80 84 42 130 24Z`,fill:`url(#gold)`}),(0,A.jsx)(`path`,{d:`M130 42 C111 69 101 94 104 121 C107 145 118 159 130 166 C142 159 153 145 156 121 C159 94 149 69 130 42Z`,fill:`#E3B505`,opacity:`.82`}),(0,A.jsx)(`path`,{d:`M88 72 C67 79 54 95 55 116 C56 135 70 147 90 148`,fill:`none`,stroke:`#8D6F16`,strokeWidth:`12`,strokeLinecap:`round`}),(0,A.jsx)(`path`,{d:`M172 72 C193 79 206 95 205 116 C204 135 190 147 170 148`,fill:`none`,stroke:`#8D6F16`,strokeWidth:`12`,strokeLinecap:`round`}),(0,A.jsx)(`rect`,{x:`116`,y:`172`,width:`28`,height:`36`,rx:`8`,fill:`#8D6F16`}),(0,A.jsx)(`path`,{d:`M86 210 H174 L188 238 H72 Z`,fill:`#2F5D50`}),(0,A.jsx)(`path`,{d:`M104 224 H156`,stroke:`#E8DCC4`,strokeWidth:`6`,strokeLinecap:`round`})]})})}function Rt(){return(0,A.jsx)(`div`,{className:`box-reveal`,"aria-hidden":`true`,children:(0,A.jsxs)(`div`,{className:`paper-box`,children:[(0,A.jsx)(`span`,{children:`색종이`}),(0,A.jsx)(Lt,{})]})})}function zt(){return(0,A.jsx)(`style`,{children:`
      :root {
        --paper: #E8DCC4;
        --paper-deep: #D9C9A8;
        --ink: #2B2520;
        --green: #2F5D50;
        --green-deep: #1F3D34;
        --sage: #8AA897;
        --gold: #C9A227;
        --gold-bright: #E3B505;
        --cork: #C68E4E;
        --red: #C0392B;
        --card: #F5EFE1;
        --shadow: 0 22px 60px rgba(43, 37, 32, .16);
      }

      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif;
        background:
          radial-gradient(circle at 20% 12%, rgba(201, 162, 39, .13), transparent 28%),
          linear-gradient(135deg, #eadfc9 0%, #d8c8a9 55%, #9bb3a5 100%);
      }
      button, input, select { font: inherit; }
      button { cursor: pointer; }
      button:disabled { cursor: not-allowed; opacity: .48; }

      .app-shell { min-height: 100svh; }
      .page-pad { padding: 96px clamp(18px, 4vw, 48px) 36px; }
      .eyebrow {
        margin: 0 0 8px;
        color: var(--green-deep);
        font: 800 12px/1.2 "D2Coding", "Courier New", monospace;
        text-transform: uppercase;
      }
      h1, h2, h3, p { margin-top: 0; }

      .topbar {
        position: fixed;
        z-index: 30;
        top: 0;
        left: 0;
        right: 0;
        min-height: 72px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px clamp(16px, 4vw, 40px);
        background: rgba(245, 239, 225, .9);
        border-bottom: 1px solid rgba(47, 93, 80, .22);
        backdrop-filter: blur(12px);
      }
      .topbar__brand,
      .topbar__stats,
      .primary-action,
      .secondary-action,
      .ghost-button,
      .tab,
      .line-button {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .topbar__brand svg { color: var(--gold); }
      .topbar__brand strong { display: block; font-size: 18px; }
      .topbar__brand span, .topbar__stats span { font-size: 13px; color: rgba(43,37,32,.72); }
      .topbar__stats { flex-wrap: wrap; justify-content: flex-end; }

      .primary-action, .secondary-action, .ghost-button {
        min-height: 44px;
        border: 0;
        border-radius: 8px;
        padding: 11px 16px;
        font-weight: 800;
      }
      .primary-action {
        color: #fff;
        background: var(--green);
        box-shadow: 0 12px 24px rgba(31, 61, 52, .22);
      }
      .primary-action.slim, .secondary-action.slim { min-height: 40px; padding: 9px 13px; }
      .secondary-action {
        color: var(--green-deep);
        background: rgba(47, 93, 80, .12);
      }
      .ghost-button {
        color: var(--green-deep);
        background: transparent;
      }
      .full { width: 100%; justify-content: center; }
      .back { margin-bottom: 18px; }
      .flip { transform: rotate(180deg); }

      .setup-screen {
        min-height: 100svh;
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) minmax(320px, .9fr);
        align-items: stretch;
        overflow: hidden;
      }
      .setup-visual {
        display: grid;
        place-items: center;
        min-height: 100svh;
        padding: 42px;
        background: linear-gradient(140deg, #1F3D34, #2F5D50 62%, #8AA897);
      }
      .camp-mini {
        width: min(74vw, 620px);
        filter: drop-shadow(0 26px 46px rgba(0,0,0,.24));
        animation: floatIn .7s ease both;
      }
      .setup-panel {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: clamp(28px, 6vw, 78px);
        background: rgba(245,239,225,.92);
      }
      .setup-panel h1 {
        font-size: clamp(44px, 6vw, 82px);
        line-height: .96;
        margin-bottom: 18px;
      }
      .setup-lede { font-size: 18px; line-height: 1.7; color: rgba(43,37,32,.76); }
      .field-label {
        display: grid;
        gap: 8px;
        margin-top: 18px;
        font-weight: 800;
      }
      .field-label.compact { margin: 0; }
      .text-input, .select-input {
        min-height: 46px;
        border: 1px solid rgba(47, 93, 80, .28);
        border-radius: 8px;
        padding: 10px 12px;
        color: var(--ink);
        background: #fffaf0;
      }
      .select-input.full { width: 100%; margin-bottom: 10px; }
      .setup-grid {
        display: grid;
        grid-template-columns: 1fr 132px;
        gap: 14px;
        align-items: end;
        margin: 18px 0;
      }
      .switch-row {
        min-height: 54px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px;
        border: 1px dashed rgba(47, 93, 80, .35);
        border-radius: 8px;
        font-weight: 800;
      }
      .role-strip {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
        margin-bottom: 20px;
      }
      .role-strip span {
        min-height: 42px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        color: var(--green-deep);
        background: rgba(138,168,151,.24);
        font-weight: 800;
        font-size: 13px;
        text-align: center;
      }

      .briefing-hero {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) 260px;
        align-items: center;
        gap: 28px;
        margin-bottom: 30px;
        padding: clamp(24px, 4vw, 46px);
        border-radius: 8px;
        color: #f8f1de;
        background: linear-gradient(120deg, #1F3D34, #2F5D50);
        overflow: hidden;
      }
      .briefing-hero h1 { font-size: clamp(34px, 5vw, 68px); line-height: 1.04; margin-bottom: 14px; }
      .briefing-hero p { max-width: 760px; font-size: 18px; line-height: 1.7; }
      .briefing-hero .eyebrow { color: #E8DCC4; }
      .briefing-layout {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
      }
      .briefing-list h2,
      .section-heading h2 {
        font-size: clamp(25px, 3vw, 38px);
        margin-bottom: 12px;
      }
      .briefing-footer { display: flex; justify-content: flex-end; margin-top: 26px; }

      .hub {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 240px;
        gap: 20px;
      }
      .tabbar {
        grid-column: 1 / -1;
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 4px;
      }
      .tab {
        flex: 0 0 auto;
        min-height: 46px;
        border: 1px solid rgba(47, 93, 80, .22);
        border-radius: 8px;
        padding: 10px 14px;
        color: var(--green-deep);
        background: rgba(245,239,225,.72);
        font-weight: 800;
      }
      .tab.active {
        color: #fff;
        background: var(--green);
      }
      .hub-rail {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .rail-panel {
        display: grid;
        gap: 6px;
        padding: 16px;
        border-radius: 8px;
        background: rgba(245,239,225,.82);
        box-shadow: var(--shadow);
      }
      .rail-panel.gold { border: 2px solid rgba(201,162,39,.5); }
      .rail-label { font: 800 12px/1.1 "D2Coding", "Courier New", monospace; color: var(--green); }
      .rail-panel small { color: rgba(43,37,32,.66); line-height: 1.5; }

      .section-heading {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 16px;
      }
      .panel-section, .map-stage, .suspect-stage, .board-stage {
        min-width: 0;
      }
      .map-board {
        position: relative;
        min-height: 620px;
        border: 8px solid rgba(47,93,80,.18);
        border-radius: 8px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.06) 1px, transparent 1px) 0 0 / 42px 42px,
          linear-gradient(rgba(47,93,80,.06) 1px, transparent 1px) 0 0 / 42px 42px,
          #f2e7d2;
        box-shadow: var(--shadow);
        overflow: hidden;
      }
      .map-paths {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .map-paths path {
        fill: none;
        stroke: rgba(192,57,43,.55);
        stroke-width: 1.3;
        stroke-dasharray: 4 4;
      }
      .map-building {
        position: absolute;
        z-index: 1;
        display: grid;
        place-items: center;
        text-align: center;
        color: var(--green-deep);
        font-weight: 900;
        border: 3px solid rgba(47,93,80,.55);
        border-radius: 8px;
        background: rgba(245,239,225,.78);
        pointer-events: none;
      }
      .map-building strong {
        display: block;
        line-height: 1.1;
      }
      .map-building span {
        display: block;
        margin-top: 0;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.15;
      }
      .map-building.main { left: 38%; top: 36%; width: 22%; height: 16%; }
      .map-building.annex {
        left: 58%;
        top: 53.7%;
        width: 21%;
        height: 15%;
        align-content: start;
        justify-items: start;
        padding: 12px 13px;
        text-align: left;
      }
      .map-node {
        position: absolute;
        z-index: 2;
        width: 152px;
        min-height: 84px;
        transform: translate(-50%, -50%);
        display: grid;
        justify-items: center;
        gap: 3px;
        border: 2px solid rgba(47,93,80,.28);
        border-radius: 8px;
        padding: 10px;
        color: var(--green-deep);
        background: #fffaf0;
        box-shadow: 0 10px 18px rgba(43,37,32,.14);
        transition: transform .18s ease, border-color .18s ease;
      }
      .map-node:hover { transform: translate(-50%, -50%); border-color: var(--green); }
      .map-node.visited { background: #e8f0e8; border-color: var(--sage); }
      .map-node.locked { filter: grayscale(.7); }
      .map-node span { font-weight: 900; text-align: center; }
      .map-node small { color: rgba(43,37,32,.62); text-align: center; }
      .map-notes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }
      .map-notes span {
        padding: 10px;
        border-radius: 8px;
        background: rgba(245,239,225,.7);
        font-size: 13px;
        line-height: 1.45;
      }
      .map-notes .done { color: var(--green-deep); font-weight: 800; }

      .filter-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 16px;
      }
      .chip {
        min-height: 38px;
        border: 0;
        border-radius: 999px;
        padding: 8px 12px;
        color: var(--green-deep);
        background: rgba(245,239,225,.74);
        font-weight: 800;
      }
      .chip.active {
        color: #fff;
        background: var(--chip, var(--green));
      }
      .evidence-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
        gap: 16px;
      }
      .evidence-card {
        position: relative;
        min-height: 230px;
        padding: 18px;
        border-radius: 8px;
        background: var(--card);
        box-shadow: 0 16px 34px rgba(43,37,32,.13);
        transform: rotate(var(--tilt));
        animation: cardIn .28s ease both;
      }
      .evidence-card.compact { min-height: 0; margin-bottom: 12px; transform: none; }
      .card-stamp {
        position: absolute;
        top: 12px;
        right: 12px;
        color: var(--red);
        border: 2px solid currentColor;
        border-radius: 8px;
        padding: 4px 7px;
        font: 900 15px/1 "D2Coding", "Courier New", monospace;
        transform: rotate(5deg);
      }
      .tag-row { display: flex; flex-wrap: wrap; gap: 6px; padding-right: 62px; }
      .tag-row span {
        color: #fff;
        border-radius: 999px;
        padding: 4px 8px;
        font-size: 12px;
        font-weight: 800;
      }
      .evidence-card h3 { margin: 14px 0 4px; font-size: 20px; }
      .evidence-card small { color: rgba(43,37,32,.6); font-weight: 800; }
      .evidence-card p { margin: 10px 0 0; line-height: 1.65; }

      .suspect-stage {
        display: grid;
        grid-template-columns: 210px minmax(0, 1fr);
        gap: 18px;
      }
      .suspect-list {
        display: grid;
        gap: 10px;
        align-content: start;
      }
      .suspect-tile {
        position: relative;
        min-height: 108px;
        display: grid;
        justify-items: start;
        gap: 4px;
        border: 2px solid transparent;
        border-radius: 8px;
        padding: 12px;
        background: rgba(245,239,225,.82);
      }
      .suspect-tile.active { border-color: var(--green); }
      .suspect-tile.cleared { filter: grayscale(.75); }
      .suspect-tile span { font-weight: 900; }
      .suspect-tile small { color: rgba(43,37,32,.62); }
      .suspect-tile b,
      .stamp-label {
        position: absolute;
        right: 10px;
        bottom: 10px;
        color: var(--red);
        border: 2px solid currentColor;
        border-radius: 8px;
        padding: 3px 8px;
        font: 900 13px/1 "D2Coding", "Courier New", monospace;
        transform: rotate(-8deg);
      }
      .interrogation {
        min-width: 0;
        padding: 20px;
        border-radius: 8px;
        background: rgba(245,239,225,.86);
        box-shadow: var(--shadow);
      }
      .suspect-profile {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 14px;
      }
      .suspect-profile h2 { margin: 0 0 4px; font-size: 34px; }
      .suspicion-meter {
        grid-column: 1 / -1;
        height: 10px;
        border-radius: 999px;
        background: rgba(43,37,32,.12);
        overflow: hidden;
      }
      .suspicion-meter span { display: block; height: 100%; }
      .profile-copy { margin: 14px 0; color: rgba(43,37,32,.72); line-height: 1.6; }
      blockquote {
        margin: 0 0 16px;
        padding: 14px 16px;
        border-left: 5px solid var(--gold);
        background: rgba(255,250,240,.68);
        line-height: 1.65;
        font-weight: 700;
      }
      .interrogation-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }
      .question-box {
        padding: 14px;
        border: 1px dashed rgba(47,93,80,.34);
        border-radius: 8px;
      }
      .question-box h3 { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
      .line-button {
        width: 100%;
        justify-content: flex-start;
        min-height: 44px;
        margin-top: 8px;
        border: 0;
        border-radius: 8px;
        padding: 10px 12px;
        color: var(--green-deep);
        background: rgba(47,93,80,.1);
        font-weight: 800;
        text-align: left;
      }
      .log-list { display: grid; gap: 8px; margin-top: 14px; }
      .log-entry {
        display: grid;
        gap: 4px;
        padding: 12px;
        border-radius: 8px;
        background: rgba(255,250,240,.78);
      }
      .log-entry span { line-height: 1.55; }

      .avatar {
        width: 42px;
        aspect-ratio: 1;
        display: inline-grid;
        place-items: center;
        border-radius: 50%;
        color: #fff;
        background: var(--avatar);
        font-weight: 900;
        box-shadow: inset 0 -6px 0 rgba(0,0,0,.12);
      }
      .avatar.large { width: 76px; font-size: 28px; }

      .board-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 18px;
      }
      .corkboard {
        position: relative;
        min-height: 650px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
        align-content: start;
        gap: 14px;
        padding: 22px;
        border: 10px solid #9B6333;
        border-radius: 8px;
        background:
          radial-gradient(circle at 16px 18px, rgba(255,255,255,.2) 1px, transparent 2px) 0 0 / 32px 32px,
          var(--cork);
        box-shadow: var(--shadow);
        overflow: hidden;
      }
      .thread-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .thread-layer path {
        fill: none;
        stroke: var(--red);
        stroke-width: .8;
        stroke-linecap: round;
        stroke-dasharray: 100;
        animation: drawThread .45s ease both;
      }
      .mini-card {
        position: relative;
        z-index: 1;
        min-height: 104px;
        border: 0;
        border-radius: 8px;
        padding: 20px 10px 10px;
        background: #fffaf0;
        box-shadow: 0 10px 18px rgba(43,37,32,.18);
        transform: rotate(var(--rotate));
        text-align: left;
      }
      .mini-card.selected {
        outline: 4px solid var(--gold);
        transform: rotate(var(--rotate)) translateY(-4px);
      }
      .mini-card strong { display: block; color: var(--red); font-family: "D2Coding", "Courier New", monospace; }
      .mini-card small { display: block; margin-top: 4px; line-height: 1.35; color: rgba(43,37,32,.78); }
      .pin-dot {
        position: absolute;
        top: 8px;
        left: 50%;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--pin);
        box-shadow: 0 2px 0 rgba(0,0,0,.18);
      }
      .insight-stack {
        display: grid;
        align-content: start;
        gap: 12px;
      }
      .insight-stack h3 { display: flex; gap: 8px; align-items: center; }
      .empty-copy { line-height: 1.6; color: rgba(43,37,32,.64); }
      .board-feedback {
        display: grid;
        gap: 12px;
        padding: 15px;
        border-left: 5px solid var(--gold);
        border-radius: 8px;
        color: var(--ink);
        background: rgba(255,250,240,.94);
        box-shadow: 0 14px 26px rgba(43,37,32,.14);
      }
      .board-feedback__head {
        display: flex;
        gap: 10px;
        align-items: flex-start;
      }
      .board-feedback__head svg {
        flex: 0 0 auto;
        color: var(--red);
      }
      .board-feedback__head span,
      .board-feedback__row > span {
        display: block;
        color: var(--muted);
        font: 900 11px/1.25 "D2Coding", Consolas, monospace;
        letter-spacing: 0;
      }
      .board-feedback__head strong {
        display: block;
        margin-top: 4px;
        color: var(--ink);
        font-size: 17px;
        line-height: 1.25;
        word-break: keep-all;
      }
      .board-feedback p,
      .board-feedback small {
        margin: 0;
        color: #443a31;
        line-height: 1.6;
        word-break: keep-all;
      }
      .board-feedback__row {
        display: grid;
        gap: 7px;
      }
      .board-feedback__row div {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        min-width: 0;
      }
      .board-feedback__row em {
        display: inline-flex;
        align-items: center;
        min-height: 26px;
        padding: 5px 8px;
        border-radius: 999px;
        color: var(--green-deep);
        background: rgba(31,93,74,.1);
        font-size: 12px;
        font-style: normal;
        font-weight: 900;
        line-height: 1.2;
        word-break: keep-all;
      }
      .board-feedback__row.focus em {
        color: #fffaf0;
        background: var(--green-deep);
      }
      .insight-card {
        position: relative;
        padding: 15px;
        border-radius: 8px;
        background: rgba(245,239,225,.9);
        box-shadow: 0 12px 24px rgba(43,37,32,.12);
        animation: cardIn .22s ease both;
      }
      .insight-card > div { display: flex; gap: 8px; align-items: center; padding-right: 74px; }
      .insight-card p { margin: 10px 0 0; line-height: 1.55; }
      .insight-card.contradiction { border-left: 5px solid var(--red); }
      .insight-card.core { border-left: 5px solid var(--gold); }

      .hint-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 16px;
      }
      .hint-card {
        display: grid;
        gap: 12px;
        padding: 18px;
        border-radius: 8px;
        background: rgba(245,239,225,.82);
        box-shadow: var(--shadow);
      }
      .hint-card > div {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .hint-card span { font-weight: 900; }
      .hint-card strong { color: var(--red); }
      .hint-card p { line-height: 1.6; margin-bottom: 0; }

      .verdict-header, .result-panel, .reveal-card {
        max-width: 920px;
        margin: 0 auto 22px;
      }
      .verdict-header h1, .reveal-card h1, .result-panel h1 {
        font-size: clamp(34px, 5vw, 66px);
        line-height: 1.05;
      }
      .verdict-header p, .reveal-card p, .result-panel p {
        font-size: 18px;
        line-height: 1.7;
        color: rgba(43,37,32,.76);
      }
      .verdict-grid {
        max-width: 1180px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }
      .verdict-block {
        padding: 18px;
        border-radius: 8px;
        background: rgba(245,239,225,.86);
        box-shadow: var(--shadow);
      }
      .verdict-block.wide { grid-column: 1 / -1; }
      .option-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px;
      }
      .choice, .pick {
        min-height: 58px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 2px solid rgba(47,93,80,.2);
        border-radius: 8px;
        padding: 10px;
        color: var(--green-deep);
        background: #fffaf0;
        font-weight: 900;
      }
      .choice.active, .pick.active {
        border-color: var(--green);
        background: rgba(47,93,80,.13);
      }
      .evidence-pick-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
        gap: 8px;
        max-height: 360px;
        overflow: auto;
        padding-right: 4px;
      }
      .pick {
        justify-content: flex-start;
        text-align: left;
      }
      .pick strong { color: var(--red); font-family: "D2Coding", "Courier New", monospace; }
      .elim-row {
        display: grid;
        grid-template-columns: 100px minmax(0, 1fr);
        align-items: center;
        gap: 10px;
        margin-top: 10px;
        font-weight: 900;
      }
      .verdict-submit {
        max-width: 1180px;
        margin: 22px auto;
        display: flex;
        justify-content: flex-end;
      }

      .reveal {
        min-height: 100svh;
        display: grid;
        place-items: center;
      }
      .reveal-card, .result-panel {
        width: min(920px, 100%);
        padding: clamp(24px, 5vw, 54px);
        border-radius: 8px;
        background: rgba(245,239,225,.9);
        box-shadow: var(--shadow);
      }
      .lesson {
        color: var(--green-deep);
        font-size: 22px;
        border-left-color: var(--red);
      }
      .box-reveal {
        display: grid;
        place-items: center;
        margin: 24px 0;
      }
      .paper-box {
        position: relative;
        width: min(320px, 70vw);
        min-height: 180px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        background: #d8b46f;
        box-shadow: inset 0 -16px 0 rgba(0,0,0,.08), var(--shadow);
        animation: boxOpen .7s ease both;
      }
      .paper-box > span {
        position: absolute;
        top: 12px;
        left: 14px;
        color: var(--green-deep);
        font: 900 18px/1 "D2Coding", "Courier New", monospace;
      }
      .paper-box .trophy-art { width: 170px; }

      .result {
        min-height: 100svh;
        display: grid;
        place-items: center;
        text-align: center;
      }
      .result-panel .trophy-art { margin: 0 auto 12px; }
      .score-ring {
        width: 180px;
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        margin: 20px auto;
        border-radius: 50%;
        background: conic-gradient(var(--gold) var(--score), rgba(47,93,80,.12) 0);
      }
      .score-ring strong { display: block; font-size: 46px; line-height: 1; }
      .score-ring span { font-weight: 900; }

      .trophy-art {
        width: min(240px, 48vw);
        aspect-ratio: 1;
        filter: drop-shadow(0 18px 24px rgba(0,0,0,.22));
      }
      .trophy-art svg { width: 100%; height: 100%; display: block; }

      .modal-backdrop {
        position: fixed;
        z-index: 50;
        inset: 0;
        display: grid;
        place-items: end center;
        padding: 18px;
        background: rgba(31,61,52,.45);
      }
      .modal-sheet {
        position: relative;
        width: min(680px, 100%);
        padding: 24px;
        border-radius: 8px;
        background: #fffaf0;
        box-shadow: 0 30px 80px rgba(0,0,0,.28);
        animation: sheetUp .2s ease both;
      }
      .modal-sheet h2 { font-size: 30px; margin-bottom: 8px; }
      .modal-sheet p { line-height: 1.65; }
      .modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 18px;
      }
      .icon-close {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        color: var(--green-deep);
        background: rgba(47,93,80,.1);
      }
      .toast {
        position: fixed;
        z-index: 60;
        right: clamp(12px, 3vw, 28px);
        top: 86px;
        max-width: min(520px, calc(100vw - 24px));
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        border-radius: 8px;
        color: #fff;
        background: var(--green);
        box-shadow: 0 18px 40px rgba(0,0,0,.2);
      }
      .toast.warn { background: var(--red); }
      .toast.info { background: #3A6EA5; }
      .toast button {
        width: 30px;
        height: 30px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        color: inherit;
        background: rgba(255,255,255,.18);
      }

      @keyframes cardIn {
        from { opacity: 0; transform: translateY(12px) rotate(var(--tilt)); }
        to { opacity: 1; }
      }
      @keyframes drawThread {
        from { stroke-dashoffset: 100; }
        to { stroke-dashoffset: 0; }
      }
      @keyframes sheetUp {
        from { opacity: 0; transform: translateY(16px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes floatIn {
        from { opacity: 0; transform: translateY(20px) scale(.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes boxOpen {
        from { transform: rotate(-1deg) scale(.94); }
        to { transform: rotate(1deg) scale(1); }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: .001ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .001ms !important;
          scroll-behavior: auto !important;
        }
      }

      @media (max-width: 1040px) {
        .setup-screen,
        .briefing-hero,
        .briefing-layout,
        .hub,
        .suspect-stage,
        .board-layout,
        .verdict-grid {
          grid-template-columns: 1fr;
        }
        .setup-visual { min-height: 42svh; }
        .hub-rail { order: -1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .map-board { min-height: 560px; }
      }

      @media (max-width: 680px) {
        .page-pad { padding: 88px 12px 28px; }
        .topbar { align-items: flex-start; flex-direction: column; }
        .topbar__stats { justify-content: flex-start; }
        .setup-panel { padding: 28px 18px; }
        .setup-grid,
        .role-strip,
        .interrogation-grid,
        .hub-rail {
          grid-template-columns: 1fr;
        }
        .setup-panel h1 { font-size: 42px; }
        .map-board { min-height: 720px; }
        .map-node { width: 138px; }
        .map-node:nth-of-type(2n) { transform: translate(-48%, -50%); }
        .briefing-hero { padding: 22px; }
        .briefing-hero .trophy-art { width: 160px; }
        .corkboard { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 14px; }
        .modal-actions { flex-direction: column; }
        .elim-row { grid-template-columns: 1fr; }
      }

      /* Premium investigation file redesign */
      :root {
        --desk: #111713;
        --desk-2: #1b2420;
        --ink: #171512;
        --muted: #62594d;
        --paper: #f2ead8;
        --paper-deep: #dfd0b5;
        --card: #fffaf0;
        --green: #1f5d4a;
        --green-deep: #103d31;
        --sage: #91a994;
        --gold: #b88a2c;
        --gold-bright: #d7b765;
        --red: #a9342e;
        --blue: #294f68;
        --cork: #b97843;
        --line: rgba(25, 22, 18, .14);
        --shadow: 0 24px 70px rgba(17, 23, 19, .22);
      }

      body {
        min-width: 320px;
        color: var(--ink);
        background:
          linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px) 0 0 / 54px 54px,
          linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px) 0 0 / 54px 54px,
          linear-gradient(135deg, #111713 0%, #17231e 44%, #273831 100%);
      }

      body::before {
        content: "";
        position: fixed;
        inset: 0;
        pointer-events: none;
        background:
          linear-gradient(120deg, rgba(215,183,101,.08), transparent 32%),
          linear-gradient(0deg, rgba(0,0,0,.18), transparent 38%);
      }

      .app-shell {
        position: relative;
        min-height: 100svh;
      }

      .page-pad {
        padding: 112px clamp(18px, 4vw, 56px) 44px;
      }

      h1, h2, h3 {
        letter-spacing: 0;
      }

      .eyebrow {
        margin-bottom: 10px;
        color: var(--gold);
        font: 900 12px/1.2 "D2Coding", "SFMono-Regular", Consolas, monospace;
        letter-spacing: 0;
      }

      button, input, select {
        font: inherit;
      }

      button:focus-visible,
      input:focus-visible,
      select:focus-visible {
        outline: 3px solid var(--gold-bright);
        outline-offset: 3px;
      }

      .primary-action,
      .secondary-action,
      .ghost-button,
      .tab,
      .line-button,
      .choice,
      .pick,
      .chip,
      .map-node,
      .mini-card {
        transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease, background .18s ease, color .18s ease;
      }

      .primary-action {
        min-height: 48px;
        border-radius: 7px;
        color: #fffdf4;
        background: linear-gradient(180deg, #2f775f, var(--green-deep));
        box-shadow: 0 16px 28px rgba(16, 61, 49, .28), inset 0 1px 0 rgba(255,255,255,.18);
      }

      .primary-action:hover:not(:disabled),
      .secondary-action:hover:not(:disabled),
      .ghost-button:hover:not(:disabled),
      .tab:hover,
      .line-button:hover:not(:disabled),
      .choice:hover,
      .pick:hover,
      .mini-card:hover {
        transform: translateY(-2px);
      }

      .secondary-action {
        min-height: 46px;
        border: 1px solid rgba(31, 93, 74, .18);
        border-radius: 7px;
        color: var(--green-deep);
        background: rgba(31, 93, 74, .11);
      }

      .ghost-button {
        min-height: 42px;
        border: 1px solid transparent;
        border-radius: 7px;
        color: var(--paper);
        background: rgba(255,255,255,.06);
      }

      .ghost-button:disabled {
        color: rgba(242,234,216,.48);
      }

      .text-input,
      .select-input {
        min-height: 48px;
        border-radius: 7px;
        border: 1px solid rgba(23,21,18,.2);
        color: var(--ink);
        background: linear-gradient(180deg, #fffdf7, #f4ead5);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.9);
      }

      .topbar {
        min-height: 78px;
        color: var(--paper);
        background: rgba(17, 23, 19, .84);
        border-bottom: 1px solid rgba(215,183,101,.24);
        box-shadow: 0 14px 40px rgba(0,0,0,.2);
      }

      .topbar__brand svg {
        color: var(--gold-bright);
      }

      .topbar__brand strong {
        color: #fffaf0;
        font-size: 18px;
      }

      .topbar__brand span,
      .topbar__stats span {
        color: rgba(242,234,216,.72);
      }

      .topbar__stats span {
        min-height: 34px;
        padding: 7px 10px;
        border: 1px solid rgba(242,234,216,.12);
        border-radius: 999px;
        background: rgba(255,255,255,.05);
      }

      .setup-screen {
        min-height: 100svh;
        grid-template-columns: minmax(0, 1.15fr) minmax(390px, .85fr);
        background: var(--desk);
      }

      .setup-visual {
        position: relative;
        min-height: 100svh;
        padding: clamp(24px, 5vw, 72px);
        background:
          linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px) 0 0 / 48px 48px,
          linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px) 0 0 / 48px 48px,
          linear-gradient(145deg, #0f1512, #18241f 54%, #263b32);
      }

      .setup-panel {
        position: relative;
        padding: clamp(30px, 6vw, 82px);
        background:
          linear-gradient(90deg, rgba(169,52,46,.16) 0 5px, transparent 5px 100%),
          linear-gradient(180deg, #fbf4e4, #eadbbd);
        box-shadow: -28px 0 80px rgba(0,0,0,.24);
      }

      .setup-panel::before {
        content: "";
        position: absolute;
        top: 42px;
        right: 42px;
        width: 116px;
        height: 116px;
        border: 3px solid rgba(169,52,46,.46);
        border-radius: 50%;
        transform: rotate(-12deg);
      }

      .setup-panel::after {
        content: "CASE";
        position: absolute;
        top: 82px;
        right: 67px;
        color: rgba(169,52,46,.62);
        font: 900 20px/1 "D2Coding", Consolas, monospace;
        transform: rotate(-12deg);
      }

      .case-kicker {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 22px;
      }

      .case-kicker span,
      .setup-meta span {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-height: 34px;
        padding: 7px 10px;
        border: 1px solid rgba(23,21,18,.16);
        border-radius: 999px;
        color: var(--green-deep);
        background: rgba(255,255,255,.42);
        font-weight: 900;
        font-size: 13px;
      }

      .setup-panel h1 {
        max-width: 620px;
        margin-bottom: 18px;
        color: #15120f;
        font-size: clamp(50px, 5.9vw, 82px);
        line-height: .9;
        word-break: keep-all;
      }

      .setup-panel h1 span,
      .file-main h2 span {
        display: block;
        white-space: nowrap;
      }

      .setup-lede {
        max-width: 620px;
        color: #4c4135;
        font-size: 18px;
        line-height: 1.75;
      }

      .setup-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 20px 0 24px;
      }

      .case-intake {
        position: relative;
        display: grid;
        gap: 12px;
        margin-bottom: 16px;
        padding: 18px;
        border: 1px solid rgba(23,21,18,.14);
        border-radius: 8px;
        background: rgba(255,250,240,.54);
      }

      .field-label {
        color: #2d271f;
      }

      .switch-row {
        border: 1px dashed rgba(16,61,49,.36);
        background: rgba(31,93,74,.08);
      }

      .switch-row input {
        width: 24px;
        height: 24px;
        accent-color: var(--green);
        flex: 0 0 auto;
      }

      .role-strip span {
        color: var(--green-deep);
        background: rgba(31,93,74,.12);
        border: 1px solid rgba(31,93,74,.14);
      }

      .dossier-desk {
        position: relative;
        width: min(760px, 100%);
        min-height: min(760px, calc(100svh - 80px));
        margin: auto;
        isolation: isolate;
      }

      .desk-grid {
        position: absolute;
        inset: 4% 2%;
        border: 1px solid rgba(215,183,101,.13);
        background:
          linear-gradient(90deg, rgba(242,234,216,.07) 1px, transparent 1px) 0 0 / 32px 32px,
          linear-gradient(rgba(242,234,216,.06) 1px, transparent 1px) 0 0 / 32px 32px;
        transform: rotate(-2deg);
      }

      .desk-file,
      .desk-photo,
      .desk-evidence {
        position: absolute;
        border-radius: 8px;
        box-shadow: 0 28px 70px rgba(0,0,0,.28);
      }

      .desk-file {
        background: linear-gradient(180deg, #f7edd7, #d8c6a8);
        border: 1px solid rgba(17,23,19,.18);
      }

      .file-back {
        left: 7%;
        top: 8%;
        width: 46%;
        min-height: 25%;
        padding: 26px;
        transform: rotate(-8deg);
      }

      .file-back span,
      .desk-photo span,
      .desk-evidence span {
        color: rgba(23,21,18,.62);
        font-weight: 900;
      }

      .file-back p {
        margin: 18px 0 0;
        color: rgba(23,21,18,.55);
        font: 900 13px/1.6 "D2Coding", Consolas, monospace;
      }

      .file-main {
        left: 23%;
        top: 26%;
        width: 54%;
        min-height: 44%;
        padding: 52px 34px 28px;
        transform: rotate(2deg);
        z-index: 4;
      }

      .file-tab {
        position: absolute;
        top: -28px;
        left: 20px;
        min-width: 144px;
        padding: 10px 16px;
        border-radius: 8px 8px 0 0;
        color: #fffaf0;
        background: var(--green);
        font: 900 13px/1 "D2Coding", Consolas, monospace;
      }

      .file-class {
        display: inline-block;
        margin: 0 0 20px;
        padding: 6px 10px;
        border: 2px solid var(--red);
        color: var(--red);
        font: 900 13px/1 "D2Coding", Consolas, monospace;
        transform: rotate(-7deg);
      }

      .file-main h2 {
        margin: 0 0 18px;
        color: #171512;
        font-size: clamp(34px, 4.4vw, 58px);
        line-height: .94;
        word-break: keep-all;
      }

      .file-main > p:last-of-type {
        color: #4f4538;
        font-weight: 800;
      }

      .file-lines {
        display: grid;
        gap: 9px;
        margin-top: 26px;
      }

      .file-lines i {
        height: 8px;
        background: rgba(23,21,18,.12);
      }

      .file-lines i:nth-child(2) { width: 74%; }
      .file-lines i:nth-child(3) { width: 48%; }

      .desk-photo {
        right: 3%;
        top: 6%;
        width: 35%;
        padding: 12px 12px 16px;
        background: #fffaf0;
        transform: rotate(7deg);
        z-index: 2;
      }

      .desk-photo .camp-mini {
        width: 100%;
        filter: saturate(.82) contrast(.95);
        animation: none;
      }

      .desk-photo span {
        display: block;
        margin-top: 8px;
        text-align: center;
        font-size: 12px;
      }

      .desk-evidence {
        z-index: 6;
        width: 170px;
        min-height: 96px;
        padding: 16px;
        background: #fffaf0;
        border: 1px solid rgba(23,21,18,.14);
      }

      .desk-evidence strong {
        display: block;
        color: var(--red);
        font: 900 24px/1 "D2Coding", Consolas, monospace;
      }

      .evidence-one {
        left: 5%;
        bottom: 13%;
        transform: rotate(6deg);
      }

      .evidence-two {
        right: 9%;
        bottom: 18%;
        transform: rotate(-8deg);
      }

      .desk-thread {
        position: absolute;
        left: 21%;
        right: 20%;
        bottom: 25%;
        height: 3px;
        background: var(--red);
        transform: rotate(-7deg);
        z-index: 5;
        box-shadow: 0 0 0 1px rgba(169,52,46,.2);
      }

      .desk-thread::before,
      .desk-thread::after {
        content: "";
        position: absolute;
        top: -5px;
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: var(--red);
      }

      .desk-thread::before { left: 0; }
      .desk-thread::after { right: 0; }

      .case-seal {
        position: absolute;
        right: 19%;
        bottom: 8%;
        z-index: 7;
        display: grid;
        place-items: center;
        width: 116px;
        height: 116px;
        border: 3px solid rgba(215,183,101,.72);
        border-radius: 50%;
        color: var(--gold-bright);
        font: 900 18px/1 "D2Coding", Consolas, monospace;
        transform: rotate(-14deg);
      }

      .dossier-art-frame {
        display: block;
        width: min(760px, 100%);
        min-height: auto;
        aspect-ratio: 1 / 1;
        margin: auto;
        overflow: hidden;
        border: 1px solid rgba(215,183,101,.28);
        border-radius: 8px;
        background: #08130f;
        box-shadow: 0 34px 110px rgba(0,0,0,.42), inset 0 0 0 1px rgba(255,250,240,.08);
      }

      .dossier-art-frame::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background:
          linear-gradient(180deg, rgba(255,250,240,.1), transparent 20%, transparent 72%, rgba(8,19,15,.42)),
          radial-gradient(circle at 50% 36%, transparent 44%, rgba(0,0,0,.35) 100%);
        mix-blend-mode: soft-light;
      }

      .dossier-art {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: saturate(.98) contrast(1.04);
        transform: scale(1.015);
      }

      .dossier-art-caption {
        position: absolute;
        left: 24px;
        right: 24px;
        bottom: 22px;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        color: #fff7e4;
        text-shadow: 0 2px 18px rgba(0,0,0,.72);
      }

      .dossier-art-caption span {
        padding: 8px 11px;
        border: 1px solid rgba(255,247,228,.35);
        border-radius: 6px;
        background: rgba(6,18,14,.52);
        color: var(--gold-bright);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
        letter-spacing: .04em;
      }

      .dossier-art-caption strong {
        max-width: 58%;
        color: #fff7e4;
        font-size: clamp(18px, 2vw, 26px);
        line-height: 1.1;
        text-align: right;
        word-break: keep-all;
      }

      .briefing-hero {
        position: relative;
        align-items: end;
        padding: clamp(30px, 5vw, 58px);
        color: #fffaf0;
        background:
          linear-gradient(90deg, rgba(169,52,46,.5) 0 6px, transparent 6px 100%),
          linear-gradient(135deg, #15211d, #203f35 58%, #17231e);
        border: 1px solid rgba(215,183,101,.18);
        box-shadow: var(--shadow);
      }

      .briefing-hero h1 {
        max-width: 980px;
        font-size: clamp(36px, 4.8vw, 66px);
        word-break: keep-all;
      }

      .briefing-hero h1 span {
        display: block;
        white-space: nowrap;
      }

      .briefing-hero p {
        color: rgba(255,250,240,.78);
      }

      .briefing-dossier {
        justify-self: end;
        display: grid;
        place-items: center;
        width: min(220px, 34vw);
        aspect-ratio: 1;
        border: 2px solid rgba(215,183,101,.56);
        border-radius: 50%;
        color: var(--gold-bright);
        transform: rotate(-9deg);
      }

      .briefing-dossier span,
      .briefing-dossier small {
        font: 900 13px/1 "D2Coding", Consolas, monospace;
      }

      .briefing-dossier strong {
        margin: -10px 0;
        color: #fffaf0;
        font-size: clamp(48px, 7vw, 84px);
      }

      .briefing-list {
        min-width: 0;
        padding: 18px;
        border: 1px solid rgba(242,234,216,.16);
        border-radius: 8px;
        background: rgba(17,23,19,.34);
        box-shadow: var(--shadow);
      }

      .list-heading {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 14px;
        color: var(--paper);
      }

      .list-heading span {
        color: var(--gold);
        font: 900 13px/1 "D2Coding", Consolas, monospace;
      }

      .list-heading h2 {
        margin: 0;
      }

      .hub {
        grid-template-columns: minmax(0, 1fr) 270px;
        gap: 18px;
      }

      .hub-header {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 160px;
        gap: 18px;
        align-items: stretch;
        padding: clamp(22px, 3vw, 34px);
        border: 1px solid rgba(215,183,101,.18);
        border-radius: 8px;
        color: #fffaf0;
        background:
          linear-gradient(90deg, rgba(169,52,46,.5) 0 5px, transparent 5px 100%),
          linear-gradient(135deg, rgba(17,23,19,.92), rgba(31,61,49,.86));
        box-shadow: var(--shadow);
      }

      .hub-header h1 {
        margin-bottom: 8px;
        font-size: clamp(34px, 4.4vw, 62px);
        line-height: 1;
      }

      .hub-header p {
        max-width: 820px;
        margin-bottom: 0;
        color: rgba(255,250,240,.74);
        line-height: 1.65;
      }

      .case-progress {
        display: grid;
        place-items: center;
        border: 1px solid rgba(215,183,101,.34);
        border-radius: 8px;
        background: rgba(0,0,0,.16);
      }

      .case-progress span,
      .case-progress small {
        color: var(--gold-bright);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .case-progress strong {
        margin: -8px 0;
        font-size: 54px;
      }

      .tabbar {
        padding: 4px 0 8px;
      }

      .tab {
        min-height: 50px;
        border-color: rgba(242,234,216,.14);
        color: var(--paper);
        background: rgba(242,234,216,.08);
      }

      .tab.active {
        color: #fffaf0;
        background: linear-gradient(180deg, #2d725c, var(--green-deep));
        box-shadow: 0 16px 30px rgba(0,0,0,.18);
      }

      .hub-rail {
        position: sticky;
        top: 96px;
        align-self: start;
      }

      .rail-panel {
        color: var(--ink);
        background: linear-gradient(180deg, #fff7e7, #e6d5b8);
        border: 1px solid rgba(23,21,18,.1);
      }

      .rail-panel.gold {
        border-color: rgba(184,138,44,.55);
        background: linear-gradient(180deg, #fff3cc, #ead8a3);
      }

      .section-heading {
        color: var(--paper);
      }

      .section-heading h2 {
        margin-bottom: 0;
      }

      .section-heading .eyebrow {
        color: var(--gold-bright);
      }

      .panel-section,
      .map-stage,
      .suspect-stage,
      .board-stage {
        padding: 18px;
        border: 1px solid rgba(242,234,216,.14);
        border-radius: 8px;
        background: rgba(17,23,19,.3);
        box-shadow: var(--shadow);
      }

      .map-board {
        min-height: 640px;
        border: 1px solid rgba(215,183,101,.28);
        background:
          linear-gradient(90deg, rgba(23,21,18,.07) 1px, transparent 1px) 0 0 / 40px 40px,
          linear-gradient(rgba(23,21,18,.06) 1px, transparent 1px) 0 0 / 40px 40px,
          linear-gradient(180deg, #efe2c9, #d8c39e);
      }

      .map-building {
        color: var(--green-deep);
        background: rgba(255,250,240,.84);
        border-color: rgba(16,61,49,.42);
      }

      .map-node {
        width: 160px;
        min-height: 92px;
        border: 1px solid rgba(16,61,49,.24);
        color: var(--ink);
        background: linear-gradient(180deg, #fffdf5, #f1e4cc);
      }

      .map-node::after {
        content: "";
        position: absolute;
        top: 7px;
        left: 50%;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--red);
        transform: translateX(-50%);
      }

      .map-node.visited {
        border-color: var(--green);
        background: linear-gradient(180deg, #edf5ed, #d8e5d7);
      }

      .map-node.visited::after {
        background: var(--green);
      }

      .map-node.locked {
        border-style: dashed;
        color: rgba(23,21,18,.5);
        background: #d6cab6;
        filter: grayscale(.3);
      }

      .map-notes span {
        color: var(--paper);
        background: rgba(242,234,216,.08);
        border: 1px solid rgba(242,234,216,.1);
      }

      .map-notes .done {
        color: #fffaf0;
        background: rgba(31,93,74,.4);
      }

      .chip {
        border-radius: 7px;
        color: var(--paper);
        background: rgba(242,234,216,.09);
      }

      .chip.active {
        color: #fff;
        background: var(--chip, var(--green));
      }

      .evidence-grid {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      }

      .evidence-card {
        min-height: 238px;
        padding: 0;
        border: 1px solid rgba(23,21,18,.12);
        border-radius: 8px;
        background:
          linear-gradient(90deg, rgba(169,52,46,.2) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #f0e2c9);
        box-shadow: 0 18px 38px rgba(0,0,0,.22);
        overflow: hidden;
      }

      .evidence-card.compact {
        min-height: 0;
        margin-bottom: 12px;
      }

      .evidence-card__head {
        display: flex;
        align-items: start;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 16px 0 20px;
      }

      .evidence-card__head > div:first-child {
        display: grid;
        gap: 6px;
      }

      .card-stamp {
        position: static;
        display: inline-flex;
        width: fit-content;
        border-radius: 5px;
        color: var(--red);
        background: rgba(169,52,46,.06);
        transform: none;
      }

      .tag-row {
        justify-content: flex-end;
        padding-right: 0;
      }

      .tag-row span {
        border-radius: 999px;
        color: #fff;
        background: var(--tag);
        box-shadow: inset 0 -1px 0 rgba(0,0,0,.16);
      }

      .evidence-card h3 {
        margin: 16px 20px 6px;
        color: #171512;
        font-size: 21px;
        line-height: 1.28;
      }

      .evidence-card small {
        color: var(--muted);
      }

      .evidence-card p {
        margin: 0;
        padding: 8px 20px 20px;
        color: #332d25;
        line-height: 1.72;
      }

      .case-overview {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .case-overview__hero {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 12px;
        align-items: center;
        padding: 12px;
        border: 1px solid rgba(201,162,39,.26);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(201,162,39,.16), rgba(255,250,240,.56) 62%),
          linear-gradient(180deg, rgba(255,250,240,.7), rgba(240,226,201,.42));
      }

      .case-trophy-mark {
        display: grid;
        place-items: center;
        width: 48px;
        aspect-ratio: 1;
        border: 1px solid rgba(201,162,39,.48);
        border-radius: 50%;
        color: #fff7e4;
        background:
          radial-gradient(circle at 35% 24%, #f2d982, #c9a227 54%, #8d6f16);
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.35), 0 12px 24px rgba(141,111,22,.22);
      }

      .case-overview__hero strong {
        display: block;
        color: #171512;
        font-size: 18px;
        line-height: 1.2;
        word-break: keep-all;
      }

      .case-overview__hero span {
        display: block;
        margin-top: 4px;
        color: #5a4e40;
        font-size: 13px;
        font-weight: 800;
        line-height: 1.45;
        word-break: keep-all;
      }

      .case-metric-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .case-metric {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.5);
      }

      .case-metric strong {
        display: block;
        color: var(--green-deep);
        font: 900 22px/1 "D2Coding", Consolas, monospace;
        font-variant-numeric: tabular-nums;
      }

      .case-metric span {
        display: block;
        margin-top: 6px;
        color: #171512;
        font-size: 13px;
        font-weight: 900;
        line-height: 1.25;
        word-break: keep-all;
      }

      .case-metric small {
        display: block;
        margin-top: 3px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.25;
        word-break: keep-all;
      }

      .case-flow {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .case-flow::before {
        content: "";
        position: absolute;
        left: 12%;
        right: 12%;
        top: 16px;
        height: 1px;
        background: linear-gradient(90deg, rgba(47,93,80,.2), rgba(169,52,46,.24), rgba(201,162,39,.2));
      }

      .case-flow-step {
        position: relative;
        min-width: 0;
        padding: 32px 10px 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.38);
      }

      .case-flow-step > span {
        position: absolute;
        top: 7px;
        left: 10px;
        z-index: 1;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: #f7edd8;
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .case-flow-step strong {
        display: block;
        color: #171512;
        font-size: 13px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .case-flow-step small {
        display: block;
        margin-top: 4px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .lock-evidence {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .lock-scene {
        display: grid;
        grid-template-columns: minmax(180px, .92fr) minmax(0, 1.08fr);
        gap: 10px;
        align-items: stretch;
      }

      .display-case-diagram {
        position: relative;
        min-height: 132px;
        overflow: hidden;
        border: 1px solid rgba(47,93,80,.22);
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(0deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(135deg, rgba(232,241,238,.82), rgba(255,250,240,.64));
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.5);
      }

      .display-case-diagram::after {
        content: "";
        position: absolute;
        left: 18px;
        right: 18px;
        bottom: 34px;
        height: 1px;
        background: rgba(47,93,80,.24);
      }

      .display-case-glass {
        position: absolute;
        inset: 18px 18px 28px;
        border: 2px solid rgba(47,93,80,.28);
        border-radius: 7px;
        background:
          linear-gradient(120deg, rgba(255,255,255,.54), transparent 32%),
          rgba(199,221,223,.42);
      }

      .display-case-glass span {
        position: absolute;
        top: 8px;
        left: 10px;
        padding: 3px 7px;
        border-radius: 4px;
        color: var(--green-deep);
        background: rgba(255,250,240,.7);
        font: 900 10px/1 "D2Coding", Consolas, monospace;
      }

      .display-case-glass i {
        position: absolute;
        top: 14px;
        right: 18px;
        width: 42px;
        height: 1px;
        transform: rotate(-34deg);
        background: rgba(255,250,240,.78);
        box-shadow: -22px 26px 0 rgba(255,250,240,.62);
      }

      .display-case-lock {
        position: absolute;
        left: 50%;
        bottom: 13px;
        display: grid;
        place-items: center;
        width: 38px;
        aspect-ratio: 1;
        transform: translateX(-50%);
        border: 1px solid rgba(201,162,39,.48);
        border-radius: 50%;
        color: #fff7e4;
        background:
          radial-gradient(circle at 35% 24%, #f2d982, #c9a227 56%, #8d6f16);
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.34), 0 10px 18px rgba(141,111,22,.22);
      }

      .oil-trace {
        position: absolute;
        right: 12px;
        bottom: 14px;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 7px;
        border: 1px solid rgba(138,106,79,.22);
        border-radius: 999px;
        color: #7b5a28;
        background: rgba(255,245,214,.92);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .lock-summary {
        display: grid;
        align-content: center;
        gap: 7px;
        min-width: 0;
        padding: 14px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(47,93,80,.1), rgba(255,250,240,.5) 68%),
          rgba(255,250,240,.5);
      }

      .lock-summary span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .lock-summary strong {
        color: #171512;
        font-size: 18px;
        line-height: 1.22;
        word-break: keep-all;
      }

      .lock-summary small {
        color: #5a4e40;
        font-size: 12.5px;
        font-weight: 800;
        line-height: 1.45;
        word-break: keep-all;
      }

      .lock-finding-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .lock-finding {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.52);
      }

      .lock-finding.trace {
        border-color: rgba(201,162,39,.32);
        background:
          linear-gradient(135deg, rgba(201,162,39,.16), rgba(255,250,240,.5));
      }

      .lock-finding span,
      .key-card span {
        width: fit-content;
        padding: 3px 7px;
        border: 1px solid rgba(47,93,80,.16);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.07);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .lock-finding strong,
      .key-card strong {
        display: block;
        margin-top: 8px;
        color: #171512;
        font-size: 13.5px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .lock-finding small,
      .key-card small {
        display: block;
        margin-top: 4px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .key-compare {
        display: grid;
        gap: 8px;
        padding: 10px;
        border: 1px solid rgba(47,93,80,.16);
        border-radius: 7px;
        background: rgba(47,93,80,.05);
      }

      .key-compare__head {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--green-deep);
        font-size: 13px;
        line-height: 1;
      }

      .key-compare__head strong {
        font-weight: 900;
      }

      .key-compare-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }

      .key-card {
        position: relative;
        min-width: 0;
        padding: 10px 10px 10px 38px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.58);
      }

      .key-card::before {
        content: "";
        position: absolute;
        top: 14px;
        left: 12px;
        width: 14px;
        height: 14px;
        border: 2px solid rgba(201,162,39,.72);
        border-radius: 50%;
        box-shadow: 10px 4px 0 -5px rgba(201,162,39,.72), 17px 4px 0 -5px rgba(201,162,39,.72);
      }

      .key-card.master {
        border-color: rgba(201,162,39,.34);
        background:
          linear-gradient(135deg, rgba(201,162,39,.13), rgba(255,250,240,.55));
      }

      .floor-evidence {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .floor-scene {
        display: grid;
        grid-template-columns: minmax(230px, 1.1fr) minmax(0, .9fr);
        gap: 10px;
        align-items: stretch;
      }

      .lobby-floor-map {
        position: relative;
        min-height: 150px;
        overflow: hidden;
        border: 1px solid rgba(47,93,80,.2);
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 20px 20px,
          linear-gradient(0deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 20px 20px,
          linear-gradient(135deg, rgba(245,239,225,.88), rgba(232,220,196,.6));
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.48);
      }

      .lobby-floor-map::after {
        content: "";
        position: absolute;
        left: 76px;
        right: 86px;
        top: 88px;
        height: 2px;
        background: linear-gradient(90deg, rgba(255,250,240,.1), rgba(255,255,255,.92), rgba(255,250,240,.1));
        filter: blur(.2px);
      }

      .floor-zone {
        position: absolute;
        z-index: 2;
        padding: 5px 8px;
        border: 1px solid rgba(47,93,80,.22);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(255,250,240,.86);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
        box-shadow: 0 6px 14px rgba(43,37,32,.08);
      }

      .floor-zone.kitchen {
        left: 13px;
        top: 14px;
      }

      .floor-zone.backdoor {
        right: 13px;
        bottom: 14px;
      }

      .floor-display-case {
        position: absolute;
        top: 24px;
        right: 30px;
        display: grid;
        place-items: center;
        width: 116px;
        height: 48px;
        border: 2px solid rgba(47,93,80,.3);
        border-radius: 6px;
        color: var(--green-deep);
        background:
          linear-gradient(120deg, rgba(255,255,255,.6), transparent 34%),
          rgba(199,221,223,.5);
        font-size: 12px;
        font-weight: 900;
      }

      .floor-distance {
        position: absolute;
        top: 82px;
        right: 40px;
        z-index: 2;
        min-width: 116px;
        padding-top: 9px;
        border-top: 1px dashed rgba(169,52,46,.44);
        color: #8b3d38;
        font-size: 11px;
        font-weight: 900;
        text-align: center;
        line-height: 1.1;
      }

      .footprint-trail {
        position: absolute;
        left: 75px;
        right: 112px;
        top: 80px;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(7, minmax(12px, 1fr));
        gap: 6px;
        align-items: center;
      }

      .footprint-trail i {
        position: relative;
        display: block;
        width: 14px;
        height: 22px;
        justify-self: center;
        transform: rotate(82deg);
        border-radius: 55% 45% 55% 45%;
        background: rgba(255,255,255,.88);
        box-shadow: 0 0 10px rgba(255,255,255,.52);
      }

      .footprint-trail i:nth-child(even) {
        transform: translateY(13px) rotate(82deg);
        opacity: .74;
      }

      .footprint-trail i::after {
        content: "";
        position: absolute;
        right: -6px;
        top: -2px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: rgba(255,255,255,.82);
        box-shadow: -4px -4px 0 rgba(255,255,255,.66), -7px 1px 0 rgba(255,255,255,.6);
      }

      .glove-marker {
        position: absolute;
        left: 18px;
        bottom: 10px;
        z-index: 2;
        padding: 6px 9px;
        border: 1px solid rgba(181,84,106,.26);
        border-radius: 999px;
        color: #8d3750;
        background: rgba(255,226,234,.92);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
        box-shadow: 0 8px 16px rgba(181,84,106,.13);
      }

      .floor-summary {
        display: grid;
        align-content: center;
        gap: 7px;
        min-width: 0;
        padding: 14px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(62,124,89,.1), rgba(255,250,240,.54) 68%),
          rgba(255,250,240,.5);
      }

      .floor-summary span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(62,124,89,.2);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(62,124,89,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .floor-summary strong {
        color: #171512;
        font-size: 18px;
        line-height: 1.22;
        word-break: keep-all;
      }

      .floor-summary small {
        color: #5a4e40;
        font-size: 12.5px;
        font-weight: 800;
        line-height: 1.45;
        word-break: keep-all;
      }

      .floor-finding-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .floor-finding {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.52);
      }

      .floor-finding.powder {
        border-color: rgba(255,255,255,.72);
        background:
          linear-gradient(135deg, rgba(255,255,255,.68), rgba(255,250,240,.52));
      }

      .floor-finding.glove {
        border-color: rgba(181,84,106,.24);
        background:
          linear-gradient(135deg, rgba(255,226,234,.66), rgba(255,250,240,.55));
      }

      .floor-finding span {
        width: fit-content;
        padding: 3px 7px;
        border: 1px solid rgba(62,124,89,.16);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(62,124,89,.07);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .floor-finding strong {
        display: block;
        margin-top: 8px;
        color: #171512;
        font-size: 13.5px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .floor-finding small {
        display: block;
        margin-top: 4px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .schedule-evidence {
        position: relative;
        display: grid;
        gap: 7px;
        margin: 8px 20px 20px;
        padding-top: 2px;
      }

      .schedule-evidence::before {
        content: "";
        position: absolute;
        left: 74px;
        top: 14px;
        bottom: 42px;
        width: 1px;
        background: linear-gradient(180deg, rgba(47,93,80,.34), rgba(47,93,80,.08));
      }

      .schedule-slot {
        position: relative;
        display: grid;
        grid-template-columns: 64px minmax(0, 1fr);
        gap: 22px;
        align-items: start;
        padding: 9px 10px 9px 0;
        border-top: 1px solid rgba(43,37,32,.08);
      }

      .schedule-slot:first-child {
        border-top: 0;
      }

      .schedule-slot::before {
        content: "";
        position: absolute;
        left: 70px;
        top: 17px;
        z-index: 1;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #c8b895;
        box-shadow: 0 0 0 4px #f7edd8;
      }

      .schedule-slot.emphasis {
        margin-left: -8px;
        padding-left: 8px;
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(201,162,39,.18), rgba(201,162,39,.04) 62%, transparent),
          linear-gradient(180deg, rgba(255,250,240,.45), rgba(255,250,240,0));
      }

      .schedule-slot.emphasis::before {
        background: var(--gold-bright);
        box-shadow: 0 0 0 4px rgba(201,162,39,.2), 0 0 18px rgba(201,162,39,.38);
      }

      .schedule-time {
        color: var(--green-deep);
        font: 900 15px/1.2 "D2Coding", Consolas, monospace;
        font-variant-numeric: tabular-nums;
        text-align: right;
      }

      .schedule-detail {
        display: grid;
        gap: 3px;
        min-width: 0;
      }

      .schedule-detail strong {
        color: #171512;
        font-size: 15px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .schedule-detail span {
        color: #5a4e40;
        font-size: 13px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .schedule-detail small {
        width: fit-content;
        margin-top: 2px;
        padding: 3px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        background: rgba(47,93,80,.08);
        color: var(--green-deep);
        font-size: 12px;
        font-weight: 900;
      }

      .schedule-note {
        display: flex;
        align-items: center;
        gap: 7px;
        margin-top: 4px;
        padding: 9px 10px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 6px;
        background: rgba(47,93,80,.08);
        color: var(--green-deep);
        font-size: 13px;
        font-weight: 900;
        line-height: 1.3;
      }

      .schedule-evidence::before,
      .schedule-slot::before {
        display: none;
      }

      .schedule-slot {
        grid-template-columns: 56px minmax(0, 1fr);
        gap: 10px;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.48);
      }

      .schedule-slot:first-child {
        border-top: 1px solid rgba(43,37,32,.1);
      }

      .schedule-slot.emphasis {
        margin-left: 0;
        padding-left: 10px;
        border-color: rgba(201,162,39,.34);
      }

      .evidence-card.compact .schedule-evidence {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .evidence-card.compact .schedule-note {
        grid-column: 1 / -1;
      }

      .schedule-time {
        font-size: 14px;
        text-align: left;
      }

      .schedule-detail strong {
        font-size: 14px;
      }

      .schedule-detail span {
        font-size: 12.5px;
      }

      .schedule-detail small {
        font-size: 11.5px;
      }

      .cctv-evidence {
        display: grid;
        gap: 9px;
        margin: 8px 20px 20px;
      }

      .cctv-signal {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        padding: 9px 10px;
        border: 1px solid rgba(17,21,18,.38);
        border-radius: 6px;
        color: #fff7e4;
        background:
          repeating-linear-gradient(0deg, rgba(255,255,255,.045) 0 1px, transparent 1px 5px),
          linear-gradient(135deg, #18221e, #0d1512);
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.06);
      }

      .cctv-signal span,
      .cctv-signal em {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: rgba(255,247,228,.76);
        font: 900 11px/1 "D2Coding", Consolas, monospace;
        letter-spacing: .04em;
        white-space: nowrap;
      }

      .cctv-signal span i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--red);
        box-shadow: 0 0 12px rgba(169,52,46,.9);
      }

      .cctv-signal strong {
        color: var(--gold-bright);
        font-size: 13px;
        line-height: 1.2;
        text-align: center;
        word-break: keep-all;
      }

      .cctv-log-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }

      .cctv-frame {
        position: relative;
        min-height: 84px;
        overflow: hidden;
        padding: 9px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background:
          linear-gradient(180deg, rgba(255,250,240,.72), rgba(238,225,200,.78)),
          repeating-linear-gradient(0deg, rgba(47,93,80,.06) 0 1px, transparent 1px 7px);
      }

      .cctv-frame::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(180deg, transparent, rgba(47,93,80,.08));
        mix-blend-mode: multiply;
      }

      .cctv-frame.clear {
        border-color: rgba(47,93,80,.28);
        background:
          linear-gradient(135deg, rgba(47,93,80,.12), rgba(255,250,240,.68)),
          repeating-linear-gradient(0deg, rgba(47,93,80,.07) 0 1px, transparent 1px 7px);
      }

      .cctv-frame.blackout {
        border-color: rgba(23,21,18,.32);
        color: #fff7e4;
        background:
          repeating-linear-gradient(0deg, rgba(255,255,255,.055) 0 1px, transparent 1px 6px),
          linear-gradient(135deg, #22211d, #111612);
      }

      .cctv-frame.alert {
        border-color: rgba(169,52,46,.32);
        background:
          linear-gradient(135deg, rgba(169,52,46,.14), rgba(255,250,240,.68)),
          repeating-linear-gradient(0deg, rgba(169,52,46,.06) 0 1px, transparent 1px 7px);
      }

      .cctv-frame__meta {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }

      .cctv-frame__meta time,
      .cctv-frame__meta span {
        font: 900 12px/1 "D2Coding", Consolas, monospace;
        font-variant-numeric: tabular-nums;
      }

      .cctv-frame__meta time {
        color: var(--green-deep);
      }

      .cctv-frame.blackout .cctv-frame__meta time {
        color: var(--gold-bright);
      }

      .cctv-frame__meta span {
        color: rgba(43,37,32,.58);
      }

      .cctv-frame.blackout .cctv-frame__meta span {
        color: rgba(255,247,228,.64);
      }

      .cctv-frame strong,
      .cctv-frame p {
        position: relative;
        z-index: 1;
      }

      .cctv-frame strong {
        display: block;
        color: #171512;
        font-size: 14px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .cctv-frame.blackout strong {
        color: #fff7e4;
      }

      .cctv-frame p {
        margin: 4px 0 0;
        padding: 0;
        color: #5a4e40;
        font-size: 12.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .cctv-frame.blackout p {
        color: rgba(255,247,228,.72);
      }

      .evidence-visual {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .evidence-visual__summary {
        display: grid;
        gap: 7px;
        padding: 12px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(47,93,80,.1), rgba(255,250,240,.6) 68%),
          rgba(255,250,240,.54);
      }

      .evidence-visual.priority .evidence-visual__summary {
        border-color: rgba(201,162,39,.42);
        background:
          linear-gradient(135deg, rgba(201,162,39,.2), rgba(255,250,240,.58) 68%),
          rgba(255,250,240,.6);
      }

      .evidence-visual__summary span,
      .visual-point span,
      .visual-doc-row span,
      .visual-panel span,
      .visual-object-chip span,
      .visual-event time,
      .visual-pair span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .evidence-visual__summary strong {
        color: #171512;
        font-size: 16px;
        line-height: 1.35;
        word-break: keep-all;
      }

      .visual-artifact {
        min-width: 0;
        overflow: hidden;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(0deg, rgba(47,93,80,.07) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(135deg, rgba(255,250,240,.76), rgba(235,222,197,.66));
      }

      .visual-artifact.route {
        position: relative;
        display: grid;
        gap: 14px;
        padding: 16px;
      }

      .visual-route-line {
        position: absolute;
        left: 34px;
        right: 34px;
        top: 42px;
        height: 2px;
        background: linear-gradient(90deg, rgba(62,124,89,.24), rgba(169,52,46,.42), rgba(201,162,39,.3));
      }

      .visual-route-nodes {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
        gap: 8px;
      }

      .visual-route-nodes span {
        display: grid;
        place-items: center;
        min-height: 48px;
        padding: 8px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 7px;
        color: #173b31;
        background: rgba(255,250,240,.82);
        font-size: 12px;
        font-weight: 900;
        line-height: 1.25;
        text-align: center;
        word-break: keep-all;
        box-shadow: 0 8px 18px rgba(43,37,32,.07);
      }

      .visual-route-nodes span.end {
        border-color: rgba(201,162,39,.38);
        background: rgba(255,245,214,.9);
      }

      .visual-route-markers {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 8px;
      }

      .visual-route-markers div,
      .visual-point,
      .visual-doc-row,
      .visual-panel,
      .visual-object-chip,
      .visual-event,
      .visual-pair > div {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.66);
      }

      .visual-route-markers span {
        display: inline-flex;
        margin-bottom: 7px;
        padding: 4px 7px;
        border-radius: 999px;
        color: #fffaf0;
        background: var(--green);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .visual-route-markers strong,
      .visual-point strong,
      .visual-doc-row strong,
      .visual-panel strong,
      .visual-object-chip strong,
      .visual-event strong,
      .visual-pair strong {
        display: block;
        margin-top: 8px;
        color: #171512;
        font-size: 13.5px;
        line-height: 1.28;
        word-break: keep-all;
      }

      .visual-route-markers small,
      .visual-point small,
      .visual-doc-row small,
      .visual-panel small,
      .visual-object-chip small,
      .visual-event small {
        display: block;
        margin-top: 4px;
        color: #675845;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .visual-artifact.object,
      .visual-artifact.comparison {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(136px, 1fr));
        gap: 8px;
        padding: 10px;
      }

      .visual-object-chip {
        position: relative;
        padding-top: 36px;
        background:
          linear-gradient(180deg, rgba(255,250,240,.72), rgba(240,226,201,.54));
      }

      .visual-object-chip::before {
        content: "";
        position: absolute;
        top: 11px;
        right: 12px;
        width: 24px;
        height: 24px;
        border: 2px solid rgba(201,162,39,.46);
        border-radius: 50%;
        background: radial-gradient(circle, rgba(201,162,39,.24), transparent 62%);
      }

      .visual-artifact.document {
        position: relative;
        padding: 36px 10px 10px;
        background:
          linear-gradient(90deg, rgba(169,52,46,.16) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, rgba(255,250,240,.92), rgba(238,224,199,.72));
      }

      .visual-paper-tab {
        position: absolute;
        top: 0;
        left: 18px;
        min-width: 112px;
        padding: 8px 12px;
        border-radius: 0 0 6px 6px;
        color: #fffaf0;
        background: var(--green);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .visual-document-rows {
        display: grid;
        gap: 7px;
      }

      .visual-doc-row {
        display: grid;
        grid-template-columns: auto minmax(0, .72fr) minmax(0, 1fr);
        align-items: center;
        gap: 9px;
      }

      .visual-doc-row.alert {
        border-color: rgba(201,162,39,.34);
        background: rgba(255,245,214,.75);
      }

      .visual-artifact.timeline,
      .visual-artifact.decision {
        display: grid;
        gap: 9px;
        padding: 10px;
      }

      .visual-signal-bar {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 9px;
        padding: 8px 10px;
        border: 1px solid rgba(17,21,18,.34);
        border-radius: 6px;
        color: #fff7e4;
        background:
          repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 1px, transparent 1px 5px),
          linear-gradient(135deg, #18221e, #0d1512);
      }

      .visual-signal-bar span {
        font: 900 11px/1 "D2Coding", Consolas, monospace;
        letter-spacing: .04em;
      }

      .visual-signal-bar i {
        height: 2px;
        background: linear-gradient(90deg, var(--gold-bright), transparent);
      }

      .visual-timeline {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
      }

      .visual-artifact.decision .visual-event {
        border-color: rgba(201,162,39,.28);
        background:
          linear-gradient(135deg, rgba(201,162,39,.16), rgba(255,250,240,.66));
      }

      .visual-panel {
        min-height: 112px;
        background:
          linear-gradient(135deg, rgba(255,250,240,.76), rgba(238,224,199,.64));
      }

      .evidence-visual.priority .visual-panel {
        border-color: rgba(201,162,39,.32);
      }

      .visual-artifact.contradiction {
        display: grid;
        gap: 8px;
        padding: 10px;
      }

      .visual-pair {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        gap: 8px;
        align-items: stretch;
      }

      .visual-pair svg {
        align-self: center;
        color: var(--red);
      }

      .visual-pair > div:first-child {
        background: rgba(169,52,46,.08);
      }

      .visual-pair > div:last-child {
        border-color: rgba(47,93,80,.18);
        background: rgba(47,93,80,.08);
      }

      .evidence-visual__points {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 8px;
      }

      .evidence-visual__body {
        margin: 0;
        padding: 12px;
        border: 1px dashed rgba(43,37,32,.16);
        border-radius: 7px;
        background: rgba(255,250,240,.5);
        color: #332d25;
        font-size: 13.5px;
        line-height: 1.65;
        word-break: keep-all;
      }

      .suspect-stage {
        grid-template-columns: 230px minmax(0, 1fr);
      }

      .suspect-tile {
        min-height: 120px;
        color: var(--ink);
        background: linear-gradient(180deg, #fffaf0, #ebdcc0);
        border-color: rgba(23,21,18,.1);
      }

      .suspect-tile.active {
        border-color: var(--gold);
        box-shadow: 0 0 0 3px rgba(215,183,101,.2);
      }

      .suspect-tile.cleared {
        filter: none;
        opacity: .72;
      }

      .interrogation {
        background:
          linear-gradient(90deg, rgba(169,52,46,.14) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #ead8bd);
      }

      .suspect-profile h2 {
        color: #171512;
      }

      .question-box {
        background: rgba(255,255,255,.34);
        border-color: rgba(16,61,49,.22);
      }

      .line-button {
        color: var(--green-deep);
        background: rgba(31,93,74,.11);
      }

      .log-entry {
        background: rgba(255,250,240,.72);
        border: 1px solid rgba(23,21,18,.08);
      }

      .suspect-brief {
        display: grid;
        gap: 10px;
        margin-bottom: 12px;
        padding: 12px;
        border: 1px solid rgba(23,21,18,.12);
        border-radius: 8px;
        background:
          linear-gradient(90deg, var(--suspect, var(--green)) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #ecdec4);
      }

      .suspect-brief__file {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        gap: 10px;
        align-items: center;
      }

      .suspect-brief__identity {
        display: grid;
        gap: 4px;
        min-width: 0;
      }

      .suspect-brief__identity strong {
        color: #171512;
        font-size: 18px;
        line-height: 1.2;
        word-break: keep-all;
      }

      .suspect-brief__identity > span:not(.statement-id),
      .suspect-brief__statement > span {
        color: var(--muted);
        font-weight: 800;
      }

      .suspect-brief__meta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
      }

      .suspect-brief__meta span,
      .suspect-brief__chips > span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
        word-break: keep-all;
      }

      .suspect-brief__statement {
        display: grid;
        gap: 7px;
        padding: 12px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(255,250,240,.72), rgba(240,226,201,.52));
      }

      .suspect-brief__statement p {
        margin: 0;
        color: #3c332b;
        font-size: 14px;
        font-weight: 800;
        line-height: 1.62;
        word-break: keep-all;
      }

      .suspect-brief__chips {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 8px;
        align-items: start;
        padding: 10px;
        border: 1px dashed rgba(47,93,80,.18);
        border-radius: 7px;
        background: rgba(47,93,80,.05);
      }

      .suspect-brief__chips strong {
        color: #4f4538;
        font-size: 12.5px;
        line-height: 1.45;
        word-break: keep-all;
      }

      .statement-id {
        display: inline-block;
        margin-bottom: 4px;
        color: var(--red);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .avatar {
        border-radius: 8px;
        box-shadow: inset 0 -7px 0 rgba(0,0,0,.14);
      }

      .board-layout {
        grid-template-columns: minmax(0, 1fr) minmax(300px, 370px);
      }

      .corkboard {
        min-height: 680px;
        border: 12px solid #704427;
        background:
          linear-gradient(45deg, rgba(255,255,255,.08) 25%, transparent 25% 50%, rgba(255,255,255,.08) 50% 75%, transparent 75%) 0 0 / 26px 26px,
          linear-gradient(180deg, #c4864e, #a9683b);
      }

      .mini-card {
        min-height: 116px;
        border: 1px solid rgba(23,21,18,.1);
        background: #fffaf0;
      }

      .mini-card.selected {
        outline: 0;
        border-color: var(--gold);
        box-shadow: 0 0 0 4px rgba(215,183,101,.6), 0 14px 22px rgba(0,0,0,.22);
      }

      .mini-card.solved {
        background:
          linear-gradient(90deg, rgba(31,93,74,.16) 0 5px, transparent 5px 100%),
          #fffaf0;
      }

      .mini-card.solved::after {
        content: "FILED";
        position: absolute;
        right: 8px;
        bottom: 8px;
        color: var(--green);
        font: 900 10px/1 "D2Coding", Consolas, monospace;
      }

      .thread-layer path {
        stroke: #8e1f1a;
        stroke-width: 1.1;
      }

      .insight-stack {
        color: var(--paper);
      }

      .insight-stack .empty-copy {
        color: rgba(242,234,216,.76);
      }

      .board-feedback {
        border: 1px solid rgba(215,183,101,.34);
        border-left: 5px solid var(--gold);
        background:
          linear-gradient(90deg, rgba(184,138,44,.18) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .board-feedback__head span,
      .board-feedback__row > span {
        color: #7a6040;
      }

      .board-feedback__head strong {
        color: #171512;
      }

      .board-feedback__row em {
        border: 1px solid rgba(31,93,74,.14);
        background: rgba(31,93,74,.08);
      }

      .board-feedback__row.focus em {
        border-color: rgba(16,61,49,.3);
        color: #fffaf0;
        background: linear-gradient(180deg, #2f775f, var(--green-deep));
      }

      .insight-card {
        color: var(--ink);
        background:
          linear-gradient(90deg, rgba(169,52,46,.12) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .insight-card.core {
        border-left-color: var(--gold);
      }

      .link-evidence {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 12px;
        padding-right: 74px;
      }

      .link-evidence span {
        color: #fffaf0;
        background: var(--green-deep);
        border-radius: 999px;
        padding: 5px 8px;
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .hint-card {
        color: var(--ink);
        background:
          linear-gradient(90deg, rgba(41,79,104,.14) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .hint-card.opened {
        background:
          linear-gradient(90deg, rgba(31,93,74,.18) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #f5f1e3, #dfe8d8);
      }

      .verdict-header,
      .reveal-card,
      .result-panel {
        color: var(--paper);
      }

      .verdict-header {
        padding: 26px;
        border: 1px solid rgba(215,183,101,.18);
        border-radius: 8px;
        background:
          linear-gradient(90deg, rgba(169,52,46,.5) 0 5px, transparent 5px 100%),
          rgba(17,23,19,.52);
        box-shadow: var(--shadow);
      }

      .verdict-header p {
        color: rgba(255,250,240,.75);
      }

      .verdict-block {
        background: linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .choice,
      .pick {
        border-radius: 7px;
        color: var(--green-deep);
      }

      .choice.active,
      .pick.active {
        border-color: var(--gold);
        background: rgba(215,183,101,.22);
        box-shadow: inset 0 0 0 1px rgba(184,138,44,.25);
      }

      .reveal-card,
      .result-panel {
        border: 1px solid rgba(215,183,101,.22);
        background:
          linear-gradient(90deg, rgba(169,52,46,.16) 0 6px, transparent 6px 100%),
          linear-gradient(180deg, #fffaf0, #e6d4b5);
        color: var(--ink);
      }

      .reveal-card .eyebrow,
      .result-panel .eyebrow {
        color: var(--red);
      }

      .reveal-card p,
      .result-panel p {
        color: #4f4538;
      }

      .result-stamp {
        display: inline-grid;
        place-items: center;
        gap: 8px;
        width: 150px;
        height: 150px;
        margin: 0 auto 16px;
        border: 3px solid var(--red);
        border-radius: 50%;
        color: var(--red);
        transform: rotate(-10deg);
      }

      .result-stamp span {
        font: 900 14px/1 "D2Coding", Consolas, monospace;
      }

      .score-ring {
        background: conic-gradient(var(--green) var(--score), rgba(23,21,18,.12) 0);
      }

      .modal-backdrop {
        background: rgba(9, 13, 11, .68);
      }

      .modal-sheet {
        border: 1px solid rgba(215,183,101,.24);
        background:
          linear-gradient(90deg, rgba(169,52,46,.14) 0 5px, transparent 5px 100%),
          #fffaf0;
      }

      .toast {
        border: 1px solid rgba(215,183,101,.26);
        background: var(--green-deep);
      }

      .investigation-compass {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) 220px minmax(300px, .9fr) auto;
        gap: 14px;
        align-items: stretch;
        padding: 16px;
        border: 1px solid rgba(215,183,101,.22);
        border-radius: 8px;
        color: var(--paper);
        background:
          linear-gradient(90deg, rgba(215,183,101,.24) 0 4px, transparent 4px 100%),
          linear-gradient(135deg, rgba(13,19,16,.84), rgba(30,53,45,.78));
        box-shadow: var(--shadow);
      }

      .compass-main,
      .compass-metrics,
      .candidate-card,
      .compass-actions {
        min-width: 0;
      }

      .compass-main {
        display: grid;
        align-content: center;
        gap: 8px;
      }

      .compass-kicker,
      .status-pill,
      .map-node em {
        font: 900 11px/1 "D2Coding", Consolas, monospace;
        letter-spacing: 0;
      }

      .compass-kicker {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        color: var(--gold-bright);
      }

      .compass-main h2 {
        margin: 0;
        font-size: clamp(24px, 3vw, 36px);
        line-height: 1.08;
        word-break: keep-all;
      }

      .compass-main p {
        margin: 0;
        color: rgba(255,250,240,.76);
        line-height: 1.62;
      }

      .compass-progress {
        height: 7px;
        overflow: hidden;
        border-radius: 999px;
        background: rgba(242,234,216,.14);
      }

      .compass-progress span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--gold), var(--sage));
      }

      .compass-metrics {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .compass-metrics span {
        display: grid;
        place-items: center;
        min-height: 86px;
        padding: 10px 8px;
        border: 1px solid rgba(242,234,216,.13);
        border-radius: 8px;
        color: rgba(255,250,240,.72);
        text-align: center;
        background: rgba(242,234,216,.08);
        font-weight: 800;
      }

      .compass-metrics strong {
        color: #fffaf0;
        font-size: 30px;
        line-height: 1;
      }

      .compass-candidates {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        scrollbar-width: none;
      }

      .compass-candidates::-webkit-scrollbar {
        display: none;
      }

      .candidate-card {
        position: relative;
        display: grid;
        justify-items: start;
        gap: 7px;
        min-height: 118px;
        padding: 13px;
        border: 1px solid rgba(242,234,216,.16);
        border-radius: 8px;
        color: var(--paper);
        text-align: left;
        background: rgba(242,234,216,.08);
      }

      .candidate-card.primary {
        border-color: rgba(227,181,5,.72);
        background:
          linear-gradient(90deg, rgba(201,162,39,.2) 0 4px, transparent 4px 100%),
          rgba(242,234,216,.1);
        box-shadow: inset 0 0 0 1px rgba(227,181,5,.18);
      }

      .candidate-card.empty {
        grid-column: 1 / -1;
        cursor: default;
      }

      .candidate-card strong {
        color: #fffaf0;
        line-height: 1.25;
        word-break: keep-all;
      }

      .candidate-card small {
        color: rgba(255,250,240,.68);
        line-height: 1.45;
      }

      .status-pill {
        display: inline-flex;
        align-items: center;
        min-height: 22px;
        padding: 4px 7px;
        border-radius: 999px;
        color: #171512;
        background: var(--gold-bright);
      }

      .compass-actions {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 8px;
      }

      .investigation-compass .secondary-action {
        color: #171512;
        background: rgba(255,250,240,.86);
      }

      .investigation-compass .secondary-action:hover {
        background: #fffaf0;
      }

      .rail-panel.direction {
        background:
          linear-gradient(90deg, rgba(201,162,39,.26) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #e7d2ad);
      }

      .map-node {
        isolation: isolate;
      }

      .map-node.available {
        border-color: rgba(201,162,39,.56);
        box-shadow: 0 16px 26px rgba(43,37,32,.18), inset 0 0 0 1px rgba(201,162,39,.2);
      }

      .map-node.complete,
      .map-node.visited {
        border-color: var(--green);
        background: linear-gradient(180deg, #edf5ed, #d8e5d7);
      }

      .map-node.complete::after,
      .map-node.visited::after {
        background: var(--green);
      }

      .map-node.next {
        border-color: var(--gold-bright);
        transform: translate(-50%, -50%);
        box-shadow: 0 22px 34px rgba(43,37,32,.22), 0 0 0 4px rgba(227,181,5,.18);
      }

      .map-node.next:hover {
        transform: translate(-50%, -50%);
      }

      .map-node.next::before {
        content: "";
        position: absolute;
        inset: -4px;
        z-index: -1;
        border: 1px solid rgba(227,181,5,.42);
        border-radius: 12px;
        pointer-events: none;
      }

      .map-node.locked::after {
        background: rgba(23,21,18,.34);
      }

      .map-node em {
        display: inline-flex;
        align-items: center;
        min-height: 20px;
        padding: 4px 6px;
        border-radius: 999px;
        color: #fffaf0;
        background: var(--green-deep);
        font-style: normal;
      }

      .map-node.next em {
        color: #171512;
        background: var(--gold-bright);
      }

      .map-node.locked em {
        background: rgba(23,21,18,.45);
      }

      .map-notes span {
        display: grid;
        gap: 5px;
      }

      .map-notes span strong {
        color: var(--gold-bright);
        font: 900 11px/1 "D2Coding", Consolas, monospace;
      }

      .map-notes .available {
        border-color: rgba(227,181,5,.26);
        background: rgba(201,162,39,.12);
      }

      @media (max-width: 1040px) {
        .setup-screen {
          grid-template-columns: 1fr;
        }

        .setup-visual {
          min-height: 54svh;
        }

        .dossier-desk {
          min-height: 520px;
        }

        .dossier-art-frame {
          min-height: auto;
          width: min(720px, 100%);
        }

        .hub,
        .hub-header,
        .investigation-compass,
        .suspect-stage,
        .board-layout {
          grid-template-columns: 1fr;
        }

        .hub-rail {
          position: static;
          order: -1;
        }

        .hub-header {
          order: -3;
        }

        .tabbar {
          order: -2;
        }

        .investigation-compass {
          order: -2;
        }

        .compass-actions {
          flex-direction: row;
          justify-content: flex-start;
          flex-wrap: wrap;
        }

        .briefing-dossier {
          justify-self: start;
        }
      }

      @media (max-width: 680px) {
        .page-pad {
          padding: 116px 12px 30px;
        }

        .topbar {
          min-height: auto;
        }

        .topbar__stats span,
        .topbar__stats button {
          min-height: 40px;
        }

        .setup-panel::before,
        .setup-panel::after {
          display: none;
        }

        .setup-panel h1 {
          font-size: clamp(42px, 15vw, 62px);
        }

        .dossier-desk {
          min-height: 420px;
        }

        .dossier-art-frame {
          min-height: auto;
          width: 100%;
        }

        .dossier-art-caption {
          left: 14px;
          right: 14px;
          bottom: 14px;
          align-items: flex-end;
        }

        .dossier-art-caption strong {
          max-width: 62%;
          font-size: 17px;
        }

        .file-back {
          left: 2%;
          width: 52%;
        }

        .desk-photo {
          right: 0;
          width: 42%;
        }

        .file-main {
          left: 12%;
          width: 72%;
          min-height: 46%;
          padding: 42px 22px 22px;
        }

        .file-main h2 {
          font-size: 32px;
        }

        .file-main h2 span {
          white-space: normal;
        }

        .desk-evidence {
          width: 136px;
          min-height: 84px;
          padding: 12px;
        }

        .case-seal {
          width: 84px;
          height: 84px;
          right: 8%;
        }

        .briefing-hero {
          grid-template-columns: 1fr;
        }

        .briefing-dossier {
          width: 150px;
        }

        .hub-header,
        .investigation-compass,
        .panel-section,
        .map-stage,
        .suspect-stage,
        .board-stage,
        .briefing-list {
          padding: 14px;
        }

        .case-overview {
          margin: 8px 14px 16px;
        }

        .case-overview__hero {
          grid-template-columns: 1fr;
        }

        .case-trophy-mark {
          width: 42px;
        }

        .case-metric-grid,
        .case-flow {
          grid-template-columns: 1fr;
        }

        .case-flow::before {
          left: 18px;
          right: auto;
          top: 16px;
          bottom: 16px;
          width: 1px;
          height: auto;
        }

        .case-flow-step {
          padding: 10px 10px 10px 58px;
        }

        .case-flow-step > span {
          top: 10px;
          left: 10px;
        }

        .lock-evidence {
          margin: 8px 14px 16px;
        }

        .lock-scene,
        .lock-finding-grid,
        .key-compare-grid {
          grid-template-columns: 1fr;
        }

        .display-case-diagram {
          min-height: 128px;
        }

        .lock-summary {
          padding: 12px;
        }

        .key-card {
          padding-left: 36px;
        }

        .floor-evidence {
          margin: 8px 14px 16px;
        }

        .floor-scene,
        .floor-finding-grid {
          grid-template-columns: 1fr;
        }

        .lobby-floor-map {
          min-height: 142px;
        }

        .floor-display-case {
          right: 16px;
          width: 96px;
        }

        .floor-distance {
          right: 20px;
          min-width: 100px;
          font-size: 10px;
        }

        .footprint-trail {
          left: 58px;
          right: 88px;
          gap: 3px;
        }

        .glove-marker {
          left: 14px;
          bottom: 9px;
        }

        .schedule-evidence {
          margin: 8px 14px 16px;
        }

        .schedule-evidence::before {
          left: 62px;
        }

        .schedule-slot {
          grid-template-columns: 54px minmax(0, 1fr);
          gap: 18px;
          padding-right: 0;
        }

        .schedule-slot::before {
          left: 58px;
        }

        .schedule-slot.emphasis {
          margin-left: -6px;
          padding-left: 6px;
        }

        .schedule-time {
          font-size: 13px;
        }

        .schedule-detail strong {
          font-size: 14px;
        }

        .evidence-card.compact .schedule-evidence {
          grid-template-columns: 1fr;
        }

        .schedule-slot {
          gap: 12px;
          padding: 9px;
        }

        .cctv-evidence {
          margin: 8px 14px 16px;
        }

        .cctv-signal {
          grid-template-columns: 1fr;
          justify-items: start;
          gap: 7px;
        }

        .cctv-signal strong {
          text-align: left;
        }

        .cctv-log-grid {
          grid-template-columns: 1fr;
        }

        .evidence-visual {
          margin: 8px 14px 16px;
        }

        .evidence-visual__summary strong {
          font-size: 14px;
        }

        .visual-route-line {
          left: 24px;
          right: 24px;
          top: 38px;
        }

        .visual-route-nodes,
        .visual-route-markers,
        .visual-artifact.object,
        .visual-artifact.comparison,
        .visual-timeline,
        .evidence-visual__points {
          grid-template-columns: 1fr;
        }

        .visual-doc-row {
          grid-template-columns: 1fr;
          align-items: start;
        }

        .visual-pair {
          grid-template-columns: 1fr;
        }

        .visual-pair svg {
          justify-self: center;
          transform: rotate(90deg);
        }

        .suspect-brief__file {
          grid-template-columns: auto minmax(0, 1fr);
        }

        .suspect-brief__meta {
          grid-column: 1 / -1;
          flex-direction: row;
          align-items: center;
          flex-wrap: wrap;
          justify-content: flex-start;
        }

        .suspect-brief__chips {
          grid-template-columns: 1fr;
        }

        .compass-main h2 {
          font-size: 27px;
        }

        .compass-main p {
          font-size: 14px;
          line-height: 1.55;
        }

        .compass-metrics {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 6px;
        }

        .compass-metrics span {
          min-height: 64px;
          padding: 8px 5px;
          font-size: 12px;
        }

        .compass-metrics strong {
          font-size: 24px;
        }

        .compass-candidates {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 3px;
          scroll-snap-type: x proximity;
        }

        .candidate-card {
          flex: 0 0 168px;
          min-height: 112px;
          scroll-snap-align: start;
        }

        .candidate-card.empty {
          flex-basis: 100%;
        }

        .map-board {
          min-height: 760px;
        }

        .map-node {
          width: 134px;
          min-height: 96px;
          padding: 9px;
        }

        .evidence-grid {
          grid-template-columns: 1fr;
        }

        .evidence-card {
          transform: none;
        }

        .evidence-card__head {
          display: grid;
        }

        .tag-row {
          justify-content: flex-start;
        }

        .corkboard {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          min-height: 620px;
          padding: 12px;
        }

        .mini-card {
          min-height: 122px;
        }

        .link-evidence {
          padding-right: 0;
        }
      }
    `})}(0,Ce.createRoot)(document.getElementById(`root`)).render((0,A.jsx)(S.StrictMode,{children:(0,A.jsx)(st,{})}));