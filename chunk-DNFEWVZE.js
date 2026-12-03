import{a as u2,c as U1,d as W1,g as j1,h as q1,k as G1,n as V1}from"./chunk-AHPXNVAQ.js";import{A as _1,C as T1,Ea as O1,Ga as g,I as F1,J as E1,Ka as B1,L as D1,La as A,O as S,P as F,Qa as V,R as M2,Ra as E,Sa as Y,T as P1,U as p,Ua as P2,Z as n2,Za as I2,_a as D,ab as R2,bb as u,cb as C,db as t2,h as w1,ha as E2,hb as H1,k as v1,ka as D2,lb as O2,mb as d2,nb as p2,oa as I1,qa as R1,rb as N,s as F2,t as A1,tb as K,v as k1}from"./chunk-RSYXOPTJ.js";var B2;try{B2=typeof Intl<"u"&&Intl.v8BreakIterator}catch{B2=!1}var C2=(()=>{class c{_platformId=p(I1);isBrowser=this._platformId?q1(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||B2)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(e){return new(e||c)};static \u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})}return c})();function H2(c){return Array.isArray(c)?c:[c]}var Y1=new Set,$,b4=(()=>{class c{_platform=p(C2);_nonce=p(R1,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):S4}matchMedia(l){return(this._platform.WEBKIT||this._platform.BLINK)&&y4(l,this._nonce),this._matchMedia(l)}static \u0275fac=function(e){return new(e||c)};static \u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})}return c})();function y4(c,s){if(!Y1.has(c))try{$||($=document.createElement("style"),s&&$.setAttribute("nonce",s),$.setAttribute("type","text/css"),document.head.appendChild($)),$.sheet&&($.sheet.insertRule(`@media ${c} {body{ }}`,0),Y1.add(c))}catch(l){console.error(l)}}function S4(c){return{matches:c==="all"||c==="",media:c,addListener:()=>{},removeListener:()=>{}}}var $1=(()=>{class c{_mediaMatcher=p(b4);_zone=p(E2);_queries=new Map;_destroySubject=new v1;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(l){return K1(H2(l)).some(a=>this._registerQuery(a).mql.matches)}observe(l){let a=K1(H2(l)).map(t=>this._registerQuery(t).observable),n=A1(a);return n=k1(n.pipe(T1(1)),n.pipe(F1(1),_1(0))),n.pipe(F2(t=>{let o={matches:!1,breakpoints:{}};return t.forEach(({matches:m,query:f})=>{o.matches=o.matches||m,o.breakpoints[f]=m}),o}))}_registerQuery(l){if(this._queries.has(l))return this._queries.get(l);let e=this._mediaMatcher.matchMedia(l),n={observable:new w1(t=>{let o=m=>this._zone.run(()=>t.next(m));return e.addListener(o),()=>{e.removeListener(o)}}).pipe(E1(e),F2(({matches:t})=>({query:l,matches:t})),D1(this._destroySubject)),mql:e};return this._queries.set(l,n),n}static \u0275fac=function(e){return new(e||c)};static \u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})}return c})();function K1(c){return c.map(s=>s.split(",")).reduce((s,l)=>s.concat(l)).map(s=>s.trim())}var H=function(c){return c[c.NONE=0]="NONE",c[c.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",c[c.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",c}(H||{}),X1="cdk-high-contrast-black-on-white",Q1="cdk-high-contrast-white-on-black",U2="cdk-high-contrast-active",W2=(()=>{class c{_platform=p(C2);_hasCheckedHighContrastMode;_document=p(u2);_breakpointSubscription;constructor(){this._breakpointSubscription=p($1).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return H.NONE;let l=this._document.createElement("div");l.style.backgroundColor="rgb(1,2,3)",l.style.position="absolute",this._document.body.appendChild(l);let e=this._document.defaultView||window,a=e&&e.getComputedStyle?e.getComputedStyle(l):null,n=(a&&a.backgroundColor||"").replace(/ /g,"");switch(l.remove(),n){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return H.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return H.BLACK_ON_WHITE}return H.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let l=this._document.body.classList;l.remove(U2,X1,Q1),this._hasCheckedHighContrastMode=!0;let e=this.getHighContrastMode();e===H.BLACK_ON_WHITE?l.add(U2,X1):e===H.WHITE_ON_BLACK&&l.add(U2,Q1)}}static \u0275fac=function(e){return new(e||c)};static \u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})}return c})();var j2=(()=>{class c{static \u0275fac=function(e){return new(e||c)};static \u0275mod=E({type:c});static \u0275inj=F({})}return c})();var q2=(()=>{class c{constructor(){p(W2)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(e){return new(e||c)};static \u0275mod=E({type:c});static \u0275inj=F({imports:[j2,j2]})}return c})();var w4=["*"];var v4=new M2("MAT_CARD_CONFIG"),Z1=(()=>{class c{appearance;constructor(){let l=p(v4,{optional:!0});this.appearance=l?.appearance||"raised"}static \u0275fac=function(e){return new(e||c)};static \u0275cmp=V({type:c,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:4,hostBindings:function(e,a){e&2&&R2("mat-mdc-card-outlined",a.appearance==="outlined")("mdc-card--outlined",a.appearance==="outlined")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:w4,decls:1,vars:0,template:function(e,a){e&1&&(d2(),p2(0))},styles:[`.mat-mdc-card{display:flex;flex-direction:column;box-sizing:border-box;position:relative;border-style:solid;border-width:0;background-color:var(--mdc-elevated-card-container-color, var(--mat-sys-surface-container-low));border-color:var(--mdc-elevated-card-container-color, var(--mat-sys-surface-container-low));border-radius:var(--mdc-elevated-card-container-shape, var(--mat-sys-corner-medium));box-shadow:var(--mdc-elevated-card-container-elevation, var(--mat-sys-level1))}.mat-mdc-card::after{position:absolute;top:0;left:0;width:100%;height:100%;border:solid 1px rgba(0,0,0,0);content:"";display:block;pointer-events:none;box-sizing:border-box;border-radius:var(--mdc-elevated-card-container-shape, var(--mat-sys-corner-medium))}.mat-mdc-card-outlined{background-color:var(--mdc-outlined-card-container-color, var(--mat-sys-surface));border-radius:var(--mdc-outlined-card-container-shape, var(--mat-sys-corner-medium));border-width:var(--mdc-outlined-card-outline-width, 1px);border-color:var(--mdc-outlined-card-outline-color, var(--mat-sys-outline-variant));box-shadow:var(--mdc-outlined-card-container-elevation, var(--mat-sys-level0))}.mat-mdc-card-outlined::after{border:none}.mdc-card__media{position:relative;box-sizing:border-box;background-repeat:no-repeat;background-position:center;background-size:cover}.mdc-card__media::before{display:block;content:""}.mdc-card__media:first-child{border-top-left-radius:inherit;border-top-right-radius:inherit}.mdc-card__media:last-child{border-bottom-left-radius:inherit;border-bottom-right-radius:inherit}.mat-mdc-card-actions{display:flex;flex-direction:row;align-items:center;box-sizing:border-box;min-height:52px;padding:8px}.mat-mdc-card-title{font-family:var(--mat-card-title-text-font, var(--mat-sys-title-large-font));line-height:var(--mat-card-title-text-line-height, var(--mat-sys-title-large-line-height));font-size:var(--mat-card-title-text-size, var(--mat-sys-title-large-size));letter-spacing:var(--mat-card-title-text-tracking, var(--mat-sys-title-large-tracking));font-weight:var(--mat-card-title-text-weight, var(--mat-sys-title-large-weight))}.mat-mdc-card-subtitle{color:var(--mat-card-subtitle-text-color, var(--mat-sys-on-surface));font-family:var(--mat-card-subtitle-text-font, var(--mat-sys-title-medium-font));line-height:var(--mat-card-subtitle-text-line-height, var(--mat-sys-title-medium-line-height));font-size:var(--mat-card-subtitle-text-size, var(--mat-sys-title-medium-size));letter-spacing:var(--mat-card-subtitle-text-tracking, var(--mat-sys-title-medium-tracking));font-weight:var(--mat-card-subtitle-text-weight, var(--mat-sys-title-medium-weight))}.mat-mdc-card-title,.mat-mdc-card-subtitle{display:block;margin:0}.mat-mdc-card-avatar~.mat-mdc-card-header-text .mat-mdc-card-title,.mat-mdc-card-avatar~.mat-mdc-card-header-text .mat-mdc-card-subtitle{padding:16px 16px 0}.mat-mdc-card-header{display:flex;padding:16px 16px 0}.mat-mdc-card-content{display:block;padding:0 16px}.mat-mdc-card-content:first-child{padding-top:16px}.mat-mdc-card-content:last-child{padding-bottom:16px}.mat-mdc-card-title-group{display:flex;justify-content:space-between;width:100%}.mat-mdc-card-avatar{height:40px;width:40px;border-radius:50%;flex-shrink:0;margin-bottom:16px;object-fit:cover}.mat-mdc-card-avatar~.mat-mdc-card-header-text .mat-mdc-card-subtitle,.mat-mdc-card-avatar~.mat-mdc-card-header-text .mat-mdc-card-title{line-height:normal}.mat-mdc-card-sm-image{width:80px;height:80px}.mat-mdc-card-md-image{width:112px;height:112px}.mat-mdc-card-lg-image{width:152px;height:152px}.mat-mdc-card-xl-image{width:240px;height:240px}.mat-mdc-card-subtitle~.mat-mdc-card-title,.mat-mdc-card-title~.mat-mdc-card-subtitle,.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,.mat-mdc-card-title-group .mat-mdc-card-title,.mat-mdc-card-title-group .mat-mdc-card-subtitle{padding-top:0}.mat-mdc-card-content>:last-child:not(.mat-mdc-card-footer){margin-bottom:0}.mat-mdc-card-actions-align-end{justify-content:flex-end}
`],encapsulation:2,changeDetection:0})}return c})(),J1=(()=>{class c{static \u0275fac=function(e){return new(e||c)};static \u0275dir=Y({type:c,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return c})();var c3=(()=>{class c{static \u0275fac=function(e){return new(e||c)};static \u0275dir=Y({type:c,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return c})();var l3=(()=>{class c{static \u0275fac=function(e){return new(e||c)};static \u0275mod=E({type:c});static \u0275inj=F({imports:[q2,q2]})}return c})();function k4(c,s,l){return(s=T4(s))in c?Object.defineProperty(c,s,{value:l,enumerable:!0,configurable:!0,writable:!0}):c[s]=l,c}function s3(c,s){var l=Object.keys(c);if(Object.getOwnPropertySymbols){var e=Object.getOwnPropertySymbols(c);s&&(e=e.filter(function(a){return Object.getOwnPropertyDescriptor(c,a).enumerable})),l.push.apply(l,e)}return l}function i(c){for(var s=1;s<arguments.length;s++){var l=arguments[s]!=null?arguments[s]:{};s%2?s3(Object(l),!0).forEach(function(e){k4(c,e,l[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(c,Object.getOwnPropertyDescriptors(l)):s3(Object(l)).forEach(function(e){Object.defineProperty(c,e,Object.getOwnPropertyDescriptor(l,e))})}return c}function _4(c,s){if(typeof c!="object"||!c)return c;var l=c[Symbol.toPrimitive];if(l!==void 0){var e=l.call(c,s||"default");if(typeof e!="object")return e;throw new TypeError("@@toPrimitive must return a primitive value.")}return(s==="string"?String:Number)(c)}function T4(c){var s=_4(c,"string");return typeof s=="symbol"?s:s+""}var e3=()=>{},L1={},k3={},_3=null,T3={mark:e3,measure:e3};try{typeof window<"u"&&(L1=window),typeof document<"u"&&(k3=document),typeof MutationObserver<"u"&&(_3=MutationObserver),typeof performance<"u"&&(T3=performance)}catch{}var{userAgent:a3=""}=L1.navigator||{},W=L1,d=k3,n3=_3,h2=T3,j8=!!W.document,R=!!d.documentElement&&!!d.head&&typeof d.addEventListener=="function"&&typeof d.createElement=="function",F3=~a3.indexOf("MSIE")||~a3.indexOf("Trident/"),F4=/fa(s|r|l|t|d|dr|dl|dt|b|k|kd|ss|sr|sl|st|sds|sdr|sdl|sdt)?[\-\ ]/,E4=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit)?.*/i,E3={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"}},D4={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},D3=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],h="classic",S2="duotone",P4="sharp",I4="sharp-duotone",P3=[h,S2,P4,I4],R4={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"}},O4={"Font Awesome 6 Free":{900:"fas",400:"far"},"Font Awesome 6 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 6 Brands":{400:"fab",normal:"fab"},"Font Awesome 6 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 6 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 6 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"}},B4=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}]]),H4={classic:{solid:"fas",regular:"far",light:"fal",thin:"fat",brands:"fab"},duotone:{solid:"fad",regular:"fadr",light:"fadl",thin:"fadt"},sharp:{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"},"sharp-duotone":{solid:"fasds",regular:"fasdr",light:"fasdl",thin:"fasdt"}},U4=["fak","fa-kit","fakd","fa-kit-duotone"],t3={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},W4=["kit"],j4={kit:{"fa-kit":"fak"},"kit-duotone":{"fa-kit-duotone":"fakd"}},q4=["fak","fakd"],G4={kit:{fak:"fa-kit"},"kit-duotone":{fakd:"fa-kit-duotone"}},o3={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},g2={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},V4=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone"],Y4=["fak","fa-kit","fakd","fa-kit-duotone"],K4={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},$4={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"}},X4={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"]},X2={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"}},Q4=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands"],Q2=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt",...V4,...Q4],Z4=["solid","regular","light","thin","duotone","brands"],I3=[1,2,3,4,5,6,7,8,9,10],J4=I3.concat([11,12,13,14,15,16,17,18,19,20]),c0=[...Object.keys(X4),...Z4,"2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",g2.GROUP,g2.SWAP_OPACITY,g2.PRIMARY,g2.SECONDARY].concat(I3.map(c=>"".concat(c,"x"))).concat(J4.map(c=>"w-".concat(c))),l0={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},P="___FONT_AWESOME___",Z2=16,R3="fa",O3="svg-inline--fa",Q="data-fa-i2svg",J2="data-fa-pseudo-element",s0="data-fa-pseudo-element-pending",M1="data-prefix",d1="data-icon",i3="fontawesome-i2svg",e0="async",a0=["HTML","HEAD","STYLE","SCRIPT"],B3=(()=>{try{return!0}catch{return!1}})();function z2(c){return new Proxy(c,{get(s,l){return l in s?s[l]:s[h]}})}var H3=i({},E3);H3[h]=i(i(i(i({},{"fa-duotone":"duotone"}),E3[h]),t3.kit),t3["kit-duotone"]);var n0=z2(H3),c1=i({},H4);c1[h]=i(i(i(i({},{duotone:"fad"}),c1[h]),o3.kit),o3["kit-duotone"]);var r3=z2(c1),l1=i({},X2);l1[h]=i(i({},l1[h]),G4.kit);var p1=z2(l1),s1=i({},$4);s1[h]=i(i({},s1[h]),j4.kit);var q8=z2(s1),t0=F4,U3="fa-layers-text",o0=E4,i0=i({},R4),G8=z2(i0),r0=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],G2=D4,f0=[...W4,...c0],i2=W.FontAwesomeConfig||{};function m0(c){var s=d.querySelector("script["+c+"]");if(s)return s.getAttribute(c)}function z0(c){return c===""?!0:c==="false"?!1:c==="true"?!0:c}d&&typeof d.querySelector=="function"&&[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]].forEach(s=>{let[l,e]=s,a=z0(m0(l));a!=null&&(i2[e]=a)});var W3={styleDefault:"solid",familyDefault:h,cssPrefix:R3,replacementClass:O3,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};i2.familyPrefix&&(i2.cssPrefix=i2.familyPrefix);var e2=i(i({},W3),i2);e2.autoReplaceSvg||(e2.observeMutations=!1);var r={};Object.keys(W3).forEach(c=>{Object.defineProperty(r,c,{enumerable:!0,set:function(s){e2[c]=s,r2.forEach(l=>l(r))},get:function(){return e2[c]}})});Object.defineProperty(r,"familyPrefix",{enumerable:!0,set:function(c){e2.cssPrefix=c,r2.forEach(s=>s(r))},get:function(){return e2.cssPrefix}});W.FontAwesomeConfig=r;var r2=[];function L0(c){return r2.push(c),()=>{r2.splice(r2.indexOf(c),1)}}var U=Z2,k={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function M0(c){if(!c||!R)return;let s=d.createElement("style");s.setAttribute("type","text/css"),s.innerHTML=c;let l=d.head.childNodes,e=null;for(let a=l.length-1;a>-1;a--){let n=l[a],t=(n.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(t)>-1&&(e=n)}return d.head.insertBefore(s,e),c}var d0="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function f2(){let c=12,s="";for(;c-- >0;)s+=d0[Math.random()*62|0];return s}function a2(c){let s=[];for(let l=(c||[]).length>>>0;l--;)s[l]=c[l];return s}function u1(c){return c.classList?a2(c.classList):(c.getAttribute("class")||"").split(" ").filter(s=>s)}function j3(c){return"".concat(c).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function p0(c){return Object.keys(c||{}).reduce((s,l)=>s+"".concat(l,'="').concat(j3(c[l]),'" '),"").trim()}function w2(c){return Object.keys(c||{}).reduce((s,l)=>s+"".concat(l,": ").concat(c[l].trim(),";"),"")}function C1(c){return c.size!==k.size||c.x!==k.x||c.y!==k.y||c.rotate!==k.rotate||c.flipX||c.flipY}function u0(c){let{transform:s,containerWidth:l,iconWidth:e}=c,a={transform:"translate(".concat(l/2," 256)")},n="translate(".concat(s.x*32,", ").concat(s.y*32,") "),t="scale(".concat(s.size/16*(s.flipX?-1:1),", ").concat(s.size/16*(s.flipY?-1:1),") "),o="rotate(".concat(s.rotate," 0 0)"),m={transform:"".concat(n," ").concat(t," ").concat(o)},f={transform:"translate(".concat(e/2*-1," -256)")};return{outer:a,inner:m,path:f}}function C0(c){let{transform:s,width:l=Z2,height:e=Z2,startCentered:a=!1}=c,n="";return a&&F3?n+="translate(".concat(s.x/U-l/2,"em, ").concat(s.y/U-e/2,"em) "):a?n+="translate(calc(-50% + ".concat(s.x/U,"em), calc(-50% + ").concat(s.y/U,"em)) "):n+="translate(".concat(s.x/U,"em, ").concat(s.y/U,"em) "),n+="scale(".concat(s.size/U*(s.flipX?-1:1),", ").concat(s.size/U*(s.flipY?-1:1),") "),n+="rotate(".concat(s.rotate,"deg) "),n}var h0=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Free";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Free";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Pro";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Pro";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-regular: normal 400 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-light: normal 300 1em/1 "Font Awesome 6 Duotone";
  --fa-font-duotone-thin: normal 100 1em/1 "Font Awesome 6 Duotone";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-duotone-solid: normal 900 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-regular: normal 400 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-light: normal 300 1em/1 "Font Awesome 6 Sharp Duotone";
  --fa-font-sharp-duotone-thin: normal 100 1em/1 "Font Awesome 6 Sharp Duotone";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    animation-delay: -1ms;
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-delay: 0s;
    transition-duration: 0s;
  }
}
@keyframes fa-beat {
  0%, 90% {
    transform: scale(1);
  }
  45% {
    transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
  }
  10% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    transform: scale(1, 1) translateY(0);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-flip {
  50% {
    transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(-15deg);
  }
  4% {
    transform: rotate(15deg);
  }
  8%, 24% {
    transform: rotate(-18deg);
  }
  12%, 28% {
    transform: rotate(18deg);
  }
  16% {
    transform: rotate(-22deg);
  }
  20% {
    transform: rotate(22deg);
  }
  32% {
    transform: rotate(-12deg);
  }
  36% {
    transform: rotate(12deg);
  }
  40%, 100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}`;function q3(){let c=R3,s=O3,l=r.cssPrefix,e=r.replacementClass,a=h0;if(l!==c||e!==s){let n=new RegExp("\\.".concat(c,"\\-"),"g"),t=new RegExp("\\--".concat(c,"\\-"),"g"),o=new RegExp("\\.".concat(s),"g");a=a.replace(n,".".concat(l,"-")).replace(t,"--".concat(l,"-")).replace(o,".".concat(e))}return a}var f3=!1;function V2(){r.autoAddCss&&!f3&&(M0(q3()),f3=!0)}var g0={mixout(){return{dom:{css:q3,insertCss:V2}}},hooks(){return{beforeDOMElementCreation(){V2()},beforeI2svg(){V2()}}}},I=W||{};I[P]||(I[P]={});I[P].styles||(I[P].styles={});I[P].hooks||(I[P].hooks={});I[P].shims||(I[P].shims=[]);var _=I[P],G3=[],V3=function(){d.removeEventListener("DOMContentLoaded",V3),b2=1,G3.map(c=>c())},b2=!1;R&&(b2=(d.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(d.readyState),b2||d.addEventListener("DOMContentLoaded",V3));function x0(c){R&&(b2?setTimeout(c,0):G3.push(c))}function L2(c){let{tag:s,attributes:l={},children:e=[]}=c;return typeof c=="string"?j3(c):"<".concat(s," ").concat(p0(l),">").concat(e.map(L2).join(""),"</").concat(s,">")}function m3(c,s,l){if(c&&c[s]&&c[s][l])return{prefix:s,iconName:l,icon:c[s][l]}}var N0=function(s,l){return function(e,a,n,t){return s.call(l,e,a,n,t)}},Y2=function(s,l,e,a){var n=Object.keys(s),t=n.length,o=a!==void 0?N0(l,a):l,m,f,z;for(e===void 0?(m=1,z=s[n[0]]):(m=0,z=e);m<t;m++)f=n[m],z=o(z,s[f],f,s);return z};function b0(c){let s=[],l=0,e=c.length;for(;l<e;){let a=c.charCodeAt(l++);if(a>=55296&&a<=56319&&l<e){let n=c.charCodeAt(l++);(n&64512)==56320?s.push(((a&1023)<<10)+(n&1023)+65536):(s.push(a),l--)}else s.push(a)}return s}function e1(c){let s=b0(c);return s.length===1?s[0].toString(16):null}function y0(c,s){let l=c.length,e=c.charCodeAt(s),a;return e>=55296&&e<=56319&&l>s+1&&(a=c.charCodeAt(s+1),a>=56320&&a<=57343)?(e-55296)*1024+a-56320+65536:e}function z3(c){return Object.keys(c).reduce((s,l)=>{let e=c[l];return!!e.icon?s[e.iconName]=e.icon:s[l]=e,s},{})}function a1(c,s){let l=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},{skipHooks:e=!1}=l,a=z3(s);typeof _.hooks.addPack=="function"&&!e?_.hooks.addPack(c,z3(s)):_.styles[c]=i(i({},_.styles[c]||{}),a),c==="fas"&&a1("fa",s)}var{styles:m2,shims:S0}=_,Y3=Object.keys(p1),w0=Y3.reduce((c,s)=>(c[s]=Object.keys(p1[s]),c),{}),h1=null,K3={},$3={},X3={},Q3={},Z3={};function v0(c){return~f0.indexOf(c)}function A0(c,s){let l=s.split("-"),e=l[0],a=l.slice(1).join("-");return e===c&&a!==""&&!v0(a)?a:null}var J3=()=>{let c=e=>Y2(m2,(a,n,t)=>(a[t]=Y2(n,e,{}),a),{});K3=c((e,a,n)=>(a[3]&&(e[a[3]]=n),a[2]&&a[2].filter(o=>typeof o=="number").forEach(o=>{e[o.toString(16)]=n}),e)),$3=c((e,a,n)=>(e[n]=n,a[2]&&a[2].filter(o=>typeof o=="string").forEach(o=>{e[o]=n}),e)),Z3=c((e,a,n)=>{let t=a[2];return e[n]=n,t.forEach(o=>{e[o]=n}),e});let s="far"in m2||r.autoFetchSvg,l=Y2(S0,(e,a)=>{let n=a[0],t=a[1],o=a[2];return t==="far"&&!s&&(t="fas"),typeof n=="string"&&(e.names[n]={prefix:t,iconName:o}),typeof n=="number"&&(e.unicodes[n.toString(16)]={prefix:t,iconName:o}),e},{names:{},unicodes:{}});X3=l.names,Q3=l.unicodes,h1=v2(r.styleDefault,{family:r.familyDefault})};L0(c=>{h1=v2(c.styleDefault,{family:r.familyDefault})});J3();function g1(c,s){return(K3[c]||{})[s]}function k0(c,s){return($3[c]||{})[s]}function X(c,s){return(Z3[c]||{})[s]}function c4(c){return X3[c]||{prefix:null,iconName:null}}function _0(c){let s=Q3[c],l=g1("fas",c);return s||(l?{prefix:"fas",iconName:l}:null)||{prefix:null,iconName:null}}function j(){return h1}var l4=()=>({prefix:null,iconName:null,rest:[]});function T0(c){let s=h,l=Y3.reduce((e,a)=>(e[a]="".concat(r.cssPrefix,"-").concat(a),e),{});return P3.forEach(e=>{(c.includes(l[e])||c.some(a=>w0[e].includes(a)))&&(s=e)}),s}function v2(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{family:l=h}=s,e=n0[l][c];if(l===S2&&!c)return"fad";let a=r3[l][c]||r3[l][e],n=c in _.styles?c:null;return a||n||null}function F0(c){let s=[],l=null;return c.forEach(e=>{let a=A0(r.cssPrefix,e);a?l=a:e&&s.push(e)}),{iconName:l,rest:s}}function L3(c){return c.sort().filter((s,l,e)=>e.indexOf(s)===l)}function A2(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{skipLookups:l=!1}=s,e=null,a=Q2.concat(Y4),n=L3(c.filter(M=>a.includes(M))),t=L3(c.filter(M=>!Q2.includes(M))),o=n.filter(M=>(e=M,!D3.includes(M))),[m=null]=o,f=T0(n),z=i(i({},F0(t)),{},{prefix:v2(m,{family:f})});return i(i(i({},z),I0({values:c,family:f,styles:m2,config:r,canonical:z,givenPrefix:e})),E0(l,e,z))}function E0(c,s,l){let{prefix:e,iconName:a}=l;if(c||!e||!a)return{prefix:e,iconName:a};let n=s==="fa"?c4(a):{},t=X(e,a);return a=n.iconName||t||a,e=n.prefix||e,e==="far"&&!m2.far&&m2.fas&&!r.autoFetchSvg&&(e="fas"),{prefix:e,iconName:a}}var D0=P3.filter(c=>c!==h||c!==S2),P0=Object.keys(X2).filter(c=>c!==h).map(c=>Object.keys(X2[c])).flat();function I0(c){let{values:s,family:l,canonical:e,givenPrefix:a="",styles:n={},config:t={}}=c,o=l===S2,m=s.includes("fa-duotone")||s.includes("fad"),f=t.familyDefault==="duotone",z=e.prefix==="fad"||e.prefix==="fa-duotone";if(!o&&(m||f||z)&&(e.prefix="fad"),(s.includes("fa-brands")||s.includes("fab"))&&(e.prefix="fab"),!e.prefix&&D0.includes(l)&&(Object.keys(n).find(L=>P0.includes(L))||t.autoFetchSvg)){let L=B4.get(l).defaultShortPrefixId;e.prefix=L,e.iconName=X(e.prefix,e.iconName)||e.iconName}return(e.prefix==="fa"||a==="fa")&&(e.prefix=j()||"fas"),e}var n1=class{constructor(){this.definitions={}}add(){for(var s=arguments.length,l=new Array(s),e=0;e<s;e++)l[e]=arguments[e];let a=l.reduce(this._pullDefinitions,{});Object.keys(a).forEach(n=>{this.definitions[n]=i(i({},this.definitions[n]||{}),a[n]),a1(n,a[n]);let t=p1[h][n];t&&a1(t,a[n]),J3()})}reset(){this.definitions={}}_pullDefinitions(s,l){let e=l.prefix&&l.iconName&&l.icon?{0:l}:l;return Object.keys(e).map(a=>{let{prefix:n,iconName:t,icon:o}=e[a],m=o[2];s[n]||(s[n]={}),m.length>0&&m.forEach(f=>{typeof f=="string"&&(s[n][f]=o)}),s[n][t]=o}),s}},M3=[],l2={},s2={},R0=Object.keys(s2);function O0(c,s){let{mixoutsTo:l}=s;return M3=c,l2={},Object.keys(s2).forEach(e=>{R0.indexOf(e)===-1&&delete s2[e]}),M3.forEach(e=>{let a=e.mixout?e.mixout():{};if(Object.keys(a).forEach(n=>{typeof a[n]=="function"&&(l[n]=a[n]),typeof a[n]=="object"&&Object.keys(a[n]).forEach(t=>{l[n]||(l[n]={}),l[n][t]=a[n][t]})}),e.hooks){let n=e.hooks();Object.keys(n).forEach(t=>{l2[t]||(l2[t]=[]),l2[t].push(n[t])})}e.provides&&e.provides(s2)}),l}function t1(c,s){for(var l=arguments.length,e=new Array(l>2?l-2:0),a=2;a<l;a++)e[a-2]=arguments[a];return(l2[c]||[]).forEach(t=>{s=t.apply(null,[s,...e])}),s}function Z(c){for(var s=arguments.length,l=new Array(s>1?s-1:0),e=1;e<s;e++)l[e-1]=arguments[e];(l2[c]||[]).forEach(n=>{n.apply(null,l)})}function q(){let c=arguments[0],s=Array.prototype.slice.call(arguments,1);return s2[c]?s2[c].apply(null,s):void 0}function o1(c){c.prefix==="fa"&&(c.prefix="fas");let{iconName:s}=c,l=c.prefix||j();if(s)return s=X(l,s)||s,m3(s4.definitions,l,s)||m3(_.styles,l,s)}var s4=new n1,B0=()=>{r.autoReplaceSvg=!1,r.observeMutations=!1,Z("noAuto")},H0={i2svg:function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return R?(Z("beforeI2svg",c),q("pseudoElements2svg",c),q("i2svg",c)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{autoReplaceSvgRoot:s}=c;r.autoReplaceSvg===!1&&(r.autoReplaceSvg=!0),r.observeMutations=!0,x0(()=>{W0({autoReplaceSvgRoot:s}),Z("watch",c)})}},U0={icon:c=>{if(c===null)return null;if(typeof c=="object"&&c.prefix&&c.iconName)return{prefix:c.prefix,iconName:X(c.prefix,c.iconName)||c.iconName};if(Array.isArray(c)&&c.length===2){let s=c[1].indexOf("fa-")===0?c[1].slice(3):c[1],l=v2(c[0]);return{prefix:l,iconName:X(l,s)||s}}if(typeof c=="string"&&(c.indexOf("".concat(r.cssPrefix,"-"))>-1||c.match(t0))){let s=A2(c.split(" "),{skipLookups:!0});return{prefix:s.prefix||j(),iconName:X(s.prefix,s.iconName)||s.iconName}}if(typeof c=="string"){let s=j();return{prefix:s,iconName:X(s,c)||c}}}},y={noAuto:B0,config:r,dom:H0,parse:U0,library:s4,findIconDefinition:o1,toHtml:L2},W0=function(){let c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},{autoReplaceSvgRoot:s=d}=c;(Object.keys(_.styles).length>0||r.autoFetchSvg)&&R&&r.autoReplaceSvg&&y.dom.i2svg({node:s})};function k2(c,s){return Object.defineProperty(c,"abstract",{get:s}),Object.defineProperty(c,"html",{get:function(){return c.abstract.map(l=>L2(l))}}),Object.defineProperty(c,"node",{get:function(){if(!R)return;let l=d.createElement("div");return l.innerHTML=c.html,l.children}}),c}function j0(c){let{children:s,main:l,mask:e,attributes:a,styles:n,transform:t}=c;if(C1(t)&&l.found&&!e.found){let{width:o,height:m}=l,f={x:o/m/2,y:.5};a.style=w2(i(i({},n),{},{"transform-origin":"".concat(f.x+t.x/16,"em ").concat(f.y+t.y/16,"em")}))}return[{tag:"svg",attributes:a,children:s}]}function q0(c){let{prefix:s,iconName:l,children:e,attributes:a,symbol:n}=c,t=n===!0?"".concat(s,"-").concat(r.cssPrefix,"-").concat(l):n;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:i(i({},a),{},{id:t}),children:e}]}]}function x1(c){let{icons:{main:s,mask:l},prefix:e,iconName:a,transform:n,symbol:t,title:o,maskId:m,titleId:f,extra:z,watchable:M=!1}=c,{width:L,height:x}=l.found?l:s,O=q4.includes(e),G=[r.replacementClass,a?"".concat(r.cssPrefix,"-").concat(a):""].filter(c2=>z.classes.indexOf(c2)===-1).filter(c2=>c2!==""||!!c2).concat(z.classes).join(" "),w={children:[],attributes:i(i({},z.attributes),{},{"data-prefix":e,"data-icon":a,class:G,role:z.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(L," ").concat(x)})},T=O&&!~z.classes.indexOf("fa-fw")?{width:"".concat(L/x*16*.0625,"em")}:{};M&&(w.attributes[Q]=""),o&&(w.children.push({tag:"title",attributes:{id:w.attributes["aria-labelledby"]||"title-".concat(f||f2())},children:[o]}),delete w.attributes.title);let b=i(i({},w),{},{prefix:e,iconName:a,main:s,mask:l,maskId:m,transform:n,symbol:t,styles:i(i({},T),z.styles)}),{children:v,attributes:J}=l.found&&s.found?q("generateAbstractMask",b)||{children:[],attributes:{}}:q("generateAbstractIcon",b)||{children:[],attributes:{}};return b.children=v,b.attributes=J,t?q0(b):j0(b)}function d3(c){let{content:s,width:l,height:e,transform:a,title:n,extra:t,watchable:o=!1}=c,m=i(i(i({},t.attributes),n?{title:n}:{}),{},{class:t.classes.join(" ")});o&&(m[Q]="");let f=i({},t.styles);C1(a)&&(f.transform=C0({transform:a,startCentered:!0,width:l,height:e}),f["-webkit-transform"]=f.transform);let z=w2(f);z.length>0&&(m.style=z);let M=[];return M.push({tag:"span",attributes:m,children:[s]}),n&&M.push({tag:"span",attributes:{class:"sr-only"},children:[n]}),M}function G0(c){let{content:s,title:l,extra:e}=c,a=i(i(i({},e.attributes),l?{title:l}:{}),{},{class:e.classes.join(" ")}),n=w2(e.styles);n.length>0&&(a.style=n);let t=[];return t.push({tag:"span",attributes:a,children:[s]}),l&&t.push({tag:"span",attributes:{class:"sr-only"},children:[l]}),t}var{styles:K2}=_;function i1(c){let s=c[0],l=c[1],[e]=c.slice(4),a=null;return Array.isArray(e)?a={tag:"g",attributes:{class:"".concat(r.cssPrefix,"-").concat(G2.GROUP)},children:[{tag:"path",attributes:{class:"".concat(r.cssPrefix,"-").concat(G2.SECONDARY),fill:"currentColor",d:e[0]}},{tag:"path",attributes:{class:"".concat(r.cssPrefix,"-").concat(G2.PRIMARY),fill:"currentColor",d:e[1]}}]}:a={tag:"path",attributes:{fill:"currentColor",d:e}},{found:!0,width:s,height:l,icon:a}}var V0={found:!1,width:512,height:512};function Y0(c,s){!B3&&!r.showMissingIcons&&c&&console.error('Icon with name "'.concat(c,'" and prefix "').concat(s,'" is missing.'))}function r1(c,s){let l=s;return s==="fa"&&r.styleDefault!==null&&(s=j()),new Promise((e,a)=>{if(l==="fa"){let n=c4(c)||{};c=n.iconName||c,s=n.prefix||s}if(c&&s&&K2[s]&&K2[s][c]){let n=K2[s][c];return e(i1(n))}Y0(c,s),e(i(i({},V0),{},{icon:r.showMissingIcons&&c?q("missingIconAbstract")||{}:{}}))})}var p3=()=>{},f1=r.measurePerformance&&h2&&h2.mark&&h2.measure?h2:{mark:p3,measure:p3},o2='FA "6.7.2"',K0=c=>(f1.mark("".concat(o2," ").concat(c," begins")),()=>e4(c)),e4=c=>{f1.mark("".concat(o2," ").concat(c," ends")),f1.measure("".concat(o2," ").concat(c),"".concat(o2," ").concat(c," begins"),"".concat(o2," ").concat(c," ends"))},N1={begin:K0,end:e4},x2=()=>{};function u3(c){return typeof(c.getAttribute?c.getAttribute(Q):null)=="string"}function $0(c){let s=c.getAttribute?c.getAttribute(M1):null,l=c.getAttribute?c.getAttribute(d1):null;return s&&l}function X0(c){return c&&c.classList&&c.classList.contains&&c.classList.contains(r.replacementClass)}function Q0(){return r.autoReplaceSvg===!0?N2.replace:N2[r.autoReplaceSvg]||N2.replace}function Z0(c){return d.createElementNS("http://www.w3.org/2000/svg",c)}function J0(c){return d.createElement(c)}function a4(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{ceFn:l=c.tag==="svg"?Z0:J0}=s;if(typeof c=="string")return d.createTextNode(c);let e=l(c.tag);return Object.keys(c.attributes||[]).forEach(function(n){e.setAttribute(n,c.attributes[n])}),(c.children||[]).forEach(function(n){e.appendChild(a4(n,{ceFn:l}))}),e}function c6(c){let s=" ".concat(c.outerHTML," ");return s="".concat(s,"Font Awesome fontawesome.com "),s}var N2={replace:function(c){let s=c[0];if(s.parentNode)if(c[1].forEach(l=>{s.parentNode.insertBefore(a4(l),s)}),s.getAttribute(Q)===null&&r.keepOriginalSource){let l=d.createComment(c6(s));s.parentNode.replaceChild(l,s)}else s.remove()},nest:function(c){let s=c[0],l=c[1];if(~u1(s).indexOf(r.replacementClass))return N2.replace(c);let e=new RegExp("".concat(r.cssPrefix,"-.*"));if(delete l[0].attributes.id,l[0].attributes.class){let n=l[0].attributes.class.split(" ").reduce((t,o)=>(o===r.replacementClass||o.match(e)?t.toSvg.push(o):t.toNode.push(o),t),{toNode:[],toSvg:[]});l[0].attributes.class=n.toSvg.join(" "),n.toNode.length===0?s.removeAttribute("class"):s.setAttribute("class",n.toNode.join(" "))}let a=l.map(n=>L2(n)).join(`
`);s.setAttribute(Q,""),s.innerHTML=a}};function C3(c){c()}function n4(c,s){let l=typeof s=="function"?s:x2;if(c.length===0)l();else{let e=C3;r.mutateApproach===e0&&(e=W.requestAnimationFrame||C3),e(()=>{let a=Q0(),n=N1.begin("mutate");c.map(a),n(),l()})}}var b1=!1;function t4(){b1=!0}function m1(){b1=!1}var y2=null;function h3(c){if(!n3||!r.observeMutations)return;let{treeCallback:s=x2,nodeCallback:l=x2,pseudoElementsCallback:e=x2,observeMutationsRoot:a=d}=c;y2=new n3(n=>{if(b1)return;let t=j();a2(n).forEach(o=>{if(o.type==="childList"&&o.addedNodes.length>0&&!u3(o.addedNodes[0])&&(r.searchPseudoElements&&e(o.target),s(o.target)),o.type==="attributes"&&o.target.parentNode&&r.searchPseudoElements&&e(o.target.parentNode),o.type==="attributes"&&u3(o.target)&&~r0.indexOf(o.attributeName))if(o.attributeName==="class"&&$0(o.target)){let{prefix:m,iconName:f}=A2(u1(o.target));o.target.setAttribute(M1,m||t),f&&o.target.setAttribute(d1,f)}else X0(o.target)&&l(o.target)})}),R&&y2.observe(a,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}function l6(){y2&&y2.disconnect()}function s6(c){let s=c.getAttribute("style"),l=[];return s&&(l=s.split(";").reduce((e,a)=>{let n=a.split(":"),t=n[0],o=n.slice(1);return t&&o.length>0&&(e[t]=o.join(":").trim()),e},{})),l}function e6(c){let s=c.getAttribute("data-prefix"),l=c.getAttribute("data-icon"),e=c.innerText!==void 0?c.innerText.trim():"",a=A2(u1(c));return a.prefix||(a.prefix=j()),s&&l&&(a.prefix=s,a.iconName=l),a.iconName&&a.prefix||(a.prefix&&e.length>0&&(a.iconName=k0(a.prefix,c.innerText)||g1(a.prefix,e1(c.innerText))),!a.iconName&&r.autoFetchSvg&&c.firstChild&&c.firstChild.nodeType===Node.TEXT_NODE&&(a.iconName=c.firstChild.data)),a}function a6(c){let s=a2(c.attributes).reduce((a,n)=>(a.name!=="class"&&a.name!=="style"&&(a[n.name]=n.value),a),{}),l=c.getAttribute("title"),e=c.getAttribute("data-fa-title-id");return r.autoA11y&&(l?s["aria-labelledby"]="".concat(r.replacementClass,"-title-").concat(e||f2()):(s["aria-hidden"]="true",s.focusable="false")),s}function n6(){return{iconName:null,title:null,titleId:null,prefix:null,transform:k,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function g3(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},{iconName:l,prefix:e,rest:a}=e6(c),n=a6(c),t=t1("parseNodeAttributes",{},c),o=s.styleParser?s6(c):[];return i({iconName:l,title:c.getAttribute("title"),titleId:c.getAttribute("data-fa-title-id"),prefix:e,transform:k,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:a,styles:o,attributes:n}},t)}var{styles:t6}=_;function o4(c){let s=r.autoReplaceSvg==="nest"?g3(c,{styleParser:!1}):g3(c);return~s.extra.classes.indexOf(U3)?q("generateLayersText",c,s):q("generateSvgReplacementMutation",c,s)}function o6(){return[...U4,...Q2]}function x3(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!R)return Promise.resolve();let l=d.documentElement.classList,e=z=>l.add("".concat(i3,"-").concat(z)),a=z=>l.remove("".concat(i3,"-").concat(z)),n=r.autoFetchSvg?o6():D3.concat(Object.keys(t6));n.includes("fa")||n.push("fa");let t=[".".concat(U3,":not([").concat(Q,"])")].concat(n.map(z=>".".concat(z,":not([").concat(Q,"])"))).join(", ");if(t.length===0)return Promise.resolve();let o=[];try{o=a2(c.querySelectorAll(t))}catch{}if(o.length>0)e("pending"),a("complete");else return Promise.resolve();let m=N1.begin("onTree"),f=o.reduce((z,M)=>{try{let L=o4(M);L&&z.push(L)}catch(L){B3||L.name==="MissingIcon"&&console.error(L)}return z},[]);return new Promise((z,M)=>{Promise.all(f).then(L=>{n4(L,()=>{e("active"),e("complete"),a("pending"),typeof s=="function"&&s(),m(),z()})}).catch(L=>{m(),M(L)})})}function i6(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;o4(c).then(l=>{l&&n4([l],s)})}function r6(c){return function(s){let l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},e=(s||{}).icon?s:o1(s||{}),{mask:a}=l;return a&&(a=(a||{}).icon?a:o1(a||{})),c(e,i(i({},l),{},{mask:a}))}}var f6=function(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{transform:l=k,symbol:e=!1,mask:a=null,maskId:n=null,title:t=null,titleId:o=null,classes:m=[],attributes:f={},styles:z={}}=s;if(!c)return;let{prefix:M,iconName:L,icon:x}=c;return k2(i({type:"icon"},c),()=>(Z("beforeDOMElementCreation",{iconDefinition:c,params:s}),r.autoA11y&&(t?f["aria-labelledby"]="".concat(r.replacementClass,"-title-").concat(o||f2()):(f["aria-hidden"]="true",f.focusable="false")),x1({icons:{main:i1(x),mask:a?i1(a.icon):{found:!1,width:null,height:null,icon:{}}},prefix:M,iconName:L,transform:i(i({},k),l),symbol:e,title:t,maskId:n,titleId:o,extra:{attributes:f,styles:z,classes:m}})))},m6={mixout(){return{icon:r6(f6)}},hooks(){return{mutationObserverCallbacks(c){return c.treeCallback=x3,c.nodeCallback=i6,c}}},provides(c){c.i2svg=function(s){let{node:l=d,callback:e=()=>{}}=s;return x3(l,e)},c.generateSvgReplacementMutation=function(s,l){let{iconName:e,title:a,titleId:n,prefix:t,transform:o,symbol:m,mask:f,maskId:z,extra:M}=l;return new Promise((L,x)=>{Promise.all([r1(e,t),f.iconName?r1(f.iconName,f.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(O=>{let[G,w]=O;L([s,x1({icons:{main:G,mask:w},prefix:t,iconName:e,transform:o,symbol:m,maskId:z,title:a,titleId:n,extra:M,watchable:!0})])}).catch(x)})},c.generateAbstractIcon=function(s){let{children:l,attributes:e,main:a,transform:n,styles:t}=s,o=w2(t);o.length>0&&(e.style=o);let m;return C1(n)&&(m=q("generateAbstractTransformGrouping",{main:a,transform:n,containerWidth:a.width,iconWidth:a.width})),l.push(m||a.icon),{children:l,attributes:e}}}},z6={mixout(){return{layer(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{classes:l=[]}=s;return k2({type:"layer"},()=>{Z("beforeDOMElementCreation",{assembler:c,params:s});let e=[];return c(a=>{Array.isArray(a)?a.map(n=>{e=e.concat(n.abstract)}):e=e.concat(a.abstract)}),[{tag:"span",attributes:{class:["".concat(r.cssPrefix,"-layers"),...l].join(" ")},children:e}]})}}}},L6={mixout(){return{counter(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{title:l=null,classes:e=[],attributes:a={},styles:n={}}=s;return k2({type:"counter",content:c},()=>(Z("beforeDOMElementCreation",{content:c,params:s}),G0({content:c.toString(),title:l,extra:{attributes:a,styles:n,classes:["".concat(r.cssPrefix,"-layers-counter"),...e]}})))}}}},M6={mixout(){return{text(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},{transform:l=k,title:e=null,classes:a=[],attributes:n={},styles:t={}}=s;return k2({type:"text",content:c},()=>(Z("beforeDOMElementCreation",{content:c,params:s}),d3({content:c,transform:i(i({},k),l),title:e,extra:{attributes:n,styles:t,classes:["".concat(r.cssPrefix,"-layers-text"),...a]}})))}}},provides(c){c.generateLayersText=function(s,l){let{title:e,transform:a,extra:n}=l,t=null,o=null;if(F3){let m=parseInt(getComputedStyle(s).fontSize,10),f=s.getBoundingClientRect();t=f.width/m,o=f.height/m}return r.autoA11y&&!e&&(n.attributes["aria-hidden"]="true"),Promise.resolve([s,d3({content:s.innerHTML,width:t,height:o,transform:a,title:e,extra:n,watchable:!0})])}}},d6=new RegExp('"',"ug"),N3=[1105920,1112319],b3=i(i(i(i({},{FontAwesome:{normal:"fas",400:"fas"}}),O4),l0),K4),z1=Object.keys(b3).reduce((c,s)=>(c[s.toLowerCase()]=b3[s],c),{}),p6=Object.keys(z1).reduce((c,s)=>{let l=z1[s];return c[s]=l[900]||[...Object.entries(l)][0][1],c},{});function u6(c){let s=c.replace(d6,""),l=y0(s,0),e=l>=N3[0]&&l<=N3[1],a=s.length===2?s[0]===s[1]:!1;return{value:e1(a?s[0]:s),isSecondary:e||a}}function C6(c,s){let l=c.replace(/^['"]|['"]$/g,"").toLowerCase(),e=parseInt(s),a=isNaN(e)?"normal":e;return(z1[l]||{})[a]||p6[l]}function y3(c,s){let l="".concat(s0).concat(s.replace(":","-"));return new Promise((e,a)=>{if(c.getAttribute(l)!==null)return e();let t=a2(c.children).filter(L=>L.getAttribute(J2)===s)[0],o=W.getComputedStyle(c,s),m=o.getPropertyValue("font-family"),f=m.match(o0),z=o.getPropertyValue("font-weight"),M=o.getPropertyValue("content");if(t&&!f)return c.removeChild(t),e();if(f&&M!=="none"&&M!==""){let L=o.getPropertyValue("content"),x=C6(m,z),{value:O,isSecondary:G}=u6(L),w=f[0].startsWith("FontAwesome"),T=g1(x,O),b=T;if(w){let v=_0(O);v.iconName&&v.prefix&&(T=v.iconName,x=v.prefix)}if(T&&!G&&(!t||t.getAttribute(M1)!==x||t.getAttribute(d1)!==b)){c.setAttribute(l,b),t&&c.removeChild(t);let v=n6(),{extra:J}=v;J.attributes[J2]=s,r1(T,x).then(c2=>{let x4=x1(i(i({},v),{},{icons:{main:c2,mask:l4()},prefix:x,iconName:b,extra:J,watchable:!0})),T2=d.createElementNS("http://www.w3.org/2000/svg","svg");s==="::before"?c.insertBefore(T2,c.firstChild):c.appendChild(T2),T2.outerHTML=x4.map(N4=>L2(N4)).join(`
`),c.removeAttribute(l),e()}).catch(a)}else e()}else e()})}function h6(c){return Promise.all([y3(c,"::before"),y3(c,"::after")])}function g6(c){return c.parentNode!==document.head&&!~a0.indexOf(c.tagName.toUpperCase())&&!c.getAttribute(J2)&&(!c.parentNode||c.parentNode.tagName!=="svg")}function S3(c){if(R)return new Promise((s,l)=>{let e=a2(c.querySelectorAll("*")).filter(g6).map(h6),a=N1.begin("searchPseudoElements");t4(),Promise.all(e).then(()=>{a(),m1(),s()}).catch(()=>{a(),m1(),l()})})}var x6={hooks(){return{mutationObserverCallbacks(c){return c.pseudoElementsCallback=S3,c}}},provides(c){c.pseudoElements2svg=function(s){let{node:l=d}=s;r.searchPseudoElements&&S3(l)}}},w3=!1,N6={mixout(){return{dom:{unwatch(){t4(),w3=!0}}}},hooks(){return{bootstrap(){h3(t1("mutationObserverCallbacks",{}))},noAuto(){l6()},watch(c){let{observeMutationsRoot:s}=c;w3?m1():h3(t1("mutationObserverCallbacks",{observeMutationsRoot:s}))}}}},v3=c=>{let s={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return c.toLowerCase().split(" ").reduce((l,e)=>{let a=e.toLowerCase().split("-"),n=a[0],t=a.slice(1).join("-");if(n&&t==="h")return l.flipX=!0,l;if(n&&t==="v")return l.flipY=!0,l;if(t=parseFloat(t),isNaN(t))return l;switch(n){case"grow":l.size=l.size+t;break;case"shrink":l.size=l.size-t;break;case"left":l.x=l.x-t;break;case"right":l.x=l.x+t;break;case"up":l.y=l.y-t;break;case"down":l.y=l.y+t;break;case"rotate":l.rotate=l.rotate+t;break}return l},s)},b6={mixout(){return{parse:{transform:c=>v3(c)}}},hooks(){return{parseNodeAttributes(c,s){let l=s.getAttribute("data-fa-transform");return l&&(c.transform=v3(l)),c}}},provides(c){c.generateAbstractTransformGrouping=function(s){let{main:l,transform:e,containerWidth:a,iconWidth:n}=s,t={transform:"translate(".concat(a/2," 256)")},o="translate(".concat(e.x*32,", ").concat(e.y*32,") "),m="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),f="rotate(".concat(e.rotate," 0 0)"),z={transform:"".concat(o," ").concat(m," ").concat(f)},M={transform:"translate(".concat(n/2*-1," -256)")},L={outer:t,inner:z,path:M};return{tag:"g",attributes:i({},L.outer),children:[{tag:"g",attributes:i({},L.inner),children:[{tag:l.icon.tag,children:l.icon.children,attributes:i(i({},l.icon.attributes),L.path)}]}]}}}},$2={x:0,y:0,width:"100%",height:"100%"};function A3(c){let s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return c.attributes&&(c.attributes.fill||s)&&(c.attributes.fill="black"),c}function y6(c){return c.tag==="g"?c.children:[c]}var S6={hooks(){return{parseNodeAttributes(c,s){let l=s.getAttribute("data-fa-mask"),e=l?A2(l.split(" ").map(a=>a.trim())):l4();return e.prefix||(e.prefix=j()),c.mask=e,c.maskId=s.getAttribute("data-fa-mask-id"),c}}},provides(c){c.generateAbstractMask=function(s){let{children:l,attributes:e,main:a,mask:n,maskId:t,transform:o}=s,{width:m,icon:f}=a,{width:z,icon:M}=n,L=u0({transform:o,containerWidth:z,iconWidth:m}),x={tag:"rect",attributes:i(i({},$2),{},{fill:"white"})},O=f.children?{children:f.children.map(A3)}:{},G={tag:"g",attributes:i({},L.inner),children:[A3(i({tag:f.tag,attributes:i(i({},f.attributes),L.path)},O))]},w={tag:"g",attributes:i({},L.outer),children:[G]},T="mask-".concat(t||f2()),b="clip-".concat(t||f2()),v={tag:"mask",attributes:i(i({},$2),{},{id:T,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[x,w]},J={tag:"defs",children:[{tag:"clipPath",attributes:{id:b},children:y6(M)},v]};return l.push(J,{tag:"rect",attributes:i({fill:"currentColor","clip-path":"url(#".concat(b,")"),mask:"url(#".concat(T,")")},$2)}),{children:l,attributes:e}}}},w6={provides(c){let s=!1;W.matchMedia&&(s=W.matchMedia("(prefers-reduced-motion: reduce)").matches),c.missingIconAbstract=function(){let l=[],e={fill:"currentColor"},a={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};l.push({tag:"path",attributes:i(i({},e),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});let n=i(i({},a),{},{attributeName:"opacity"}),t={tag:"circle",attributes:i(i({},e),{},{cx:"256",cy:"364",r:"28"}),children:[]};return s||t.children.push({tag:"animate",attributes:i(i({},a),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:i(i({},n),{},{values:"1;0;1;1;0;1;"})}),l.push(t),l.push({tag:"path",attributes:i(i({},e),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:s?[]:[{tag:"animate",attributes:i(i({},n),{},{values:"1;0;0;0;0;1;"})}]}),s||l.push({tag:"path",attributes:i(i({},e),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:i(i({},n),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:l}}}},v6={hooks(){return{parseNodeAttributes(c,s){let l=s.getAttribute("data-fa-symbol"),e=l===null?!1:l===""?!0:l;return c.symbol=e,c}}}},A6=[g0,m6,z6,L6,M6,x6,N6,b6,S6,w6,v6];O0(A6,{mixoutsTo:y});var V8=y.noAuto,i4=y.config,Y8=y.library,r4=y.dom,f4=y.parse,K8=y.findIconDefinition,$8=y.toHtml,m4=y.icon,X8=y.layer,k6=y.text,_6=y.counter;var T6=["*"],F6=c=>{throw new Error(`Could not find icon with iconName=${c.iconName} and prefix=${c.prefix} in the icon library.`)},E6=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")},L4=c=>c!=null&&(c===90||c===180||c===270||c==="90"||c==="180"||c==="270"),D6=c=>{let s=L4(c.rotate),l={[`fa-${c.animation}`]:c.animation!=null&&!c.animation.startsWith("spin"),"fa-spin":c.animation==="spin"||c.animation==="spin-reverse","fa-spin-pulse":c.animation==="spin-pulse"||c.animation==="spin-pulse-reverse","fa-spin-reverse":c.animation==="spin-reverse"||c.animation==="spin-pulse-reverse","fa-pulse":c.animation==="spin-pulse"||c.animation==="spin-pulse-reverse","fa-fw":c.fixedWidth,"fa-border":c.border,"fa-inverse":c.inverse,"fa-layers-counter":c.counter,"fa-flip-horizontal":c.flip==="horizontal"||c.flip==="both","fa-flip-vertical":c.flip==="vertical"||c.flip==="both",[`fa-${c.size}`]:c.size!==null,[`fa-rotate-${c.rotate}`]:s,"fa-rotate-by":c.rotate!=null&&!s,[`fa-pull-${c.pull}`]:c.pull!==null,[`fa-stack-${c.stackItemSize}`]:c.stackItemSize!=null};return Object.keys(l).map(e=>l[e]?e:null).filter(e=>e)},y1=new WeakSet,z4="fa-auto-css";function P6(c,s){if(!s.autoAddCss||y1.has(c))return;if(c.getElementById(z4)!=null){s.autoAddCss=!1,y1.add(c);return}let l=c.createElement("style");l.setAttribute("type","text/css"),l.setAttribute("id",z4),l.innerHTML=r4.css();let e=c.head.childNodes,a=null;for(let n=e.length-1;n>-1;n--){let t=e[n],o=t.nodeName.toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(a=t)}c.head.insertBefore(l,a),s.autoAddCss=!1,y1.add(c)}var I6=c=>c.prefix!==void 0&&c.iconName!==void 0,R6=(c,s)=>I6(c)?c:Array.isArray(c)&&c.length===2?{prefix:c[0],iconName:c[1]}:{prefix:s,iconName:c},O6=(()=>{class c{constructor(){this.defaultPrefix="fas",this.fallbackIcon=null,this._autoAddCss=!0}set autoAddCss(l){i4.autoAddCss=l,this._autoAddCss=l}get autoAddCss(){return this._autoAddCss}static{this.\u0275fac=function(e){return new(e||c)}}static{this.\u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),S1=(()=>{class c{constructor(){this.definitions={}}addIcons(...l){for(let e of l){e.prefix in this.definitions||(this.definitions[e.prefix]={}),this.definitions[e.prefix][e.iconName]=e;for(let a of e.icon[2])typeof a=="string"&&(this.definitions[e.prefix][a]=e)}}addIconPacks(...l){for(let e of l){let a=Object.keys(e).map(n=>e[n]);this.addIcons(...a)}}getIconDefinition(l,e){return l in this.definitions&&e in this.definitions[l]?this.definitions[l][e]:null}static{this.\u0275fac=function(e){return new(e||c)}}static{this.\u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})}}return c})(),B6=(()=>{class c{constructor(){this.stackItemSize="1x"}ngOnChanges(l){if("size"in l)throw new Error('fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.')}static{this.\u0275fac=function(e){return new(e||c)}}static{this.\u0275dir=Y({type:c,selectors:[["fa-icon","stackItemSize",""],["fa-duotone-icon","stackItemSize",""]],inputs:{stackItemSize:"stackItemSize",size:"size"},features:[n2]})}}return c})(),H6=(()=>{class c{constructor(l,e){this.renderer=l,this.elementRef=e}ngOnInit(){this.renderer.addClass(this.elementRef.nativeElement,"fa-stack")}ngOnChanges(l){"size"in l&&(l.size.currentValue!=null&&this.renderer.addClass(this.elementRef.nativeElement,`fa-${l.size.currentValue}`),l.size.previousValue!=null&&this.renderer.removeClass(this.elementRef.nativeElement,`fa-${l.size.previousValue}`))}static{this.\u0275fac=function(e){return new(e||c)(A(B1),A(D2))}}static{this.\u0275cmp=V({type:c,selectors:[["fa-stack"]],inputs:{size:"size"},features:[n2],ngContentSelectors:T6,decls:1,vars:0,template:function(e,a){e&1&&(d2(),p2(0))},encapsulation:2})}}return c})(),M4=(()=>{class c{constructor(l,e,a,n,t){this.sanitizer=l,this.config=e,this.iconLibrary=a,this.stackItem=n,this.document=p(u2),t!=null&&n==null&&console.error('FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x"></fa-icon>.')}ngOnChanges(l){if(this.icon==null&&this.config.fallbackIcon==null){E6();return}if(l){let e=this.findIconDefinition(this.icon??this.config.fallbackIcon);if(e!=null){let a=this.buildParams();P6(this.document,this.config);let n=m4(e,a);this.renderedIconHTML=this.sanitizer.bypassSecurityTrustHtml(n.html.join(`
`))}}}render(){this.ngOnChanges({})}findIconDefinition(l){let e=R6(l,this.config.defaultPrefix);if("icon"in e)return e;let a=this.iconLibrary.getIconDefinition(e.prefix,e.iconName);return a??(F6(e),null)}buildParams(){let l={flip:this.flip,animation:this.animation,border:this.border,inverse:this.inverse,size:this.size||null,pull:this.pull||null,rotate:this.rotate||null,fixedWidth:typeof this.fixedWidth=="boolean"?this.fixedWidth:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize:null},e=typeof this.transform=="string"?f4.transform(this.transform):this.transform,a={};return l.rotate!=null&&!L4(l.rotate)&&(a["--fa-rotate-angle"]=`${l.rotate}`),{title:this.title,transform:e,classes:D6(l),mask:this.mask!=null?this.findIconDefinition(this.mask):null,symbol:this.symbol,attributes:{role:this.a11yRole},styles:a}}static{this.\u0275fac=function(e){return new(e||c)(A(V1),A(O6),A(S1),A(B6,8),A(H6,8))}}static{this.\u0275cmp=V({type:c,selectors:[["fa-icon"]],hostAttrs:[1,"ng-fa-icon"],hostVars:2,hostBindings:function(e,a){e&2&&(H1("innerHTML",a.renderedIconHTML,O1),I2("title",a.title))},inputs:{icon:"icon",title:"title",animation:"animation",mask:"mask",flip:"flip",size:"size",pull:"pull",border:"border",inverse:"inverse",symbol:"symbol",rotate:"rotate",fixedWidth:"fixedWidth",transform:"transform",a11yRole:"a11yRole"},features:[n2],decls:0,vars:0,template:function(e,a){},encapsulation:2})}}return c})();var d4=(()=>{class c{static{this.\u0275fac=function(e){return new(e||c)}}static{this.\u0275mod=E({type:c})}static{this.\u0275inj=F({})}}return c})();var p4={prefix:"fas",iconName:"temperature-high",icon:[512,512,[],"f769","M416 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm0 128A96 96 0 1 0 416 0a96 96 0 1 0 0 192zM96 112c0-26.5 21.5-48 48-48s48 21.5 48 48l0 164.5c0 17.3 7.1 31.9 15.3 42.5C217.8 332.6 224 349.5 224 368c0 44.2-35.8 80-80 80s-80-35.8-80-80c0-18.5 6.2-35.4 16.7-48.9C88.9 308.4 96 293.8 96 276.5L96 112zM144 0C82.1 0 32 50.2 32 112l0 164.4c0 .1-.1 .3-.2 .6c-.2 .6-.8 1.6-1.7 2.8C11.2 304.2 0 334.8 0 368c0 79.5 64.5 144 144 144s144-64.5 144-144c0-33.2-11.2-63.8-30.1-88.1c-.9-1.2-1.5-2.2-1.7-2.8c-.1-.3-.2-.5-.2-.6L256 112C256 50.2 205.9 0 144 0zm0 416c26.5 0 48-21.5 48-48c0-20.9-13.4-38.7-32-45.3L160 112c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 210.7c-18.6 6.6-32 24.4-32 45.3c0 26.5 21.5 48 48 48z"]};var u4={prefix:"fas",iconName:"cloud-rain",icon:[512,512,[127783,9926],"f73d","M96 320c-53 0-96-43-96-96c0-42.5 27.6-78.6 65.9-91.2C64.7 126.1 64 119.1 64 112C64 50.1 114.1 0 176 0c43.1 0 80.5 24.3 99.2 60c14.7-17.1 36.5-28 60.8-28c44.2 0 80 35.8 80 80c0 5.5-.6 10.8-1.6 16c.5 0 1.1 0 1.6 0c53 0 96 43 96 96s-43 96-96 96L96 320zm-6.8 52c1.3-2.5 3.9-4 6.8-4s5.4 1.5 6.8 4l35.1 64.6c4.1 7.5 6.2 15.8 6.2 24.3l0 3c0 26.5-21.5 48-48 48s-48-21.5-48-48l0-3c0-8.5 2.1-16.9 6.2-24.3L89.2 372zm160 0c1.3-2.5 3.9-4 6.8-4s5.4 1.5 6.8 4l35.1 64.6c4.1 7.5 6.2 15.8 6.2 24.3l0 3c0 26.5-21.5 48-48 48s-48-21.5-48-48l0-3c0-8.5 2.1-16.9 6.2-24.3L249.2 372zm124.9 64.6L409.2 372c1.3-2.5 3.9-4 6.8-4s5.4 1.5 6.8 4l35.1 64.6c4.1 7.5 6.2 15.8 6.2 24.3l0 3c0 26.5-21.5 48-48 48s-48-21.5-48-48l0-3c0-8.5 2.1-16.9 6.2-24.3z"]};var C4={prefix:"fas",iconName:"sun",icon:[512,512,[9728],"f185","M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"]};var h4={prefix:"fas",iconName:"wind",icon:[512,512,[],"f72e","M288 32c0 17.7 14.3 32 32 32l32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128c-17.7 0-32 14.3-32 32s14.3 32 32 32l320 0c53 0 96-43 96-96s-43-96-96-96L320 0c-17.7 0-32 14.3-32 32zm64 352c0 17.7 14.3 32 32 32l32 0c53 0 96-43 96-96s-43-96-96-96L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32zM128 512l32 0c53 0 96-43 96-96s-43-96-96-96L32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32z"]};var _2=class c{constructor(s){this.http=s}apiUrl="https://goweather.herokuapp.com/weather/Curitiba";getWeatherData(){return this.http.get(this.apiUrl)}static \u0275fac=function(l){return new(l||c)(P1(G1))};static \u0275prov=S({token:c,factory:c.\u0275fac,providedIn:"root"})};function j6(c,s){if(c&1&&(u(0,"mat-card",4)(1,"mat-card-title"),N(2,"Current Weather"),C(),u(3,"mat-card-content")(4,"div",5)(5,"div",6),t2(6,"fa-icon",7),u(7,"strong"),N(8,"Temperature:"),C(),N(9),C(),u(10,"div",6),t2(11,"fa-icon",7),u(12,"strong"),N(13,"Wind:"),C(),N(14),C(),u(15,"div",6),t2(16,"fa-icon",7),u(17,"strong"),N(18,"Description:"),C(),N(19),C()()()()),c&2){let l=O2();g(6),D("icon","temperature-high"),g(3),K(" ",l.weatherData.temperature," "),g(2),D("icon","wind"),g(3),K(" ",l.weatherData.wind," "),g(2),D("icon","cloud-rain"),g(3),K(" ",l.weatherData.description," ")}}function q6(c,s){if(c&1&&(u(0,"div",11),t2(1,"fa-icon",7),u(2,"strong"),N(3),C(),u(4,"p"),N(5),C(),u(6,"p"),N(7),C()()),c&2){let l=s.$implicit;g(),D("icon","sun"),g(2),K("Day ",l.day,""),g(2),K("Temperature: ",l.temperature,""),g(2),K("Wind: ",l.wind,"")}}function G6(c,s){if(c&1&&(u(0,"mat-card",8)(1,"mat-card-title"),N(2,"Forecast"),C(),u(3,"mat-card-content")(4,"div",9),P2(5,q6,8,4,"div",10),C()()()),c&2){let l=O2();g(5),D("ngForOf",l.weatherData.forecast)}}function V6(c,s){c&1&&(u(0,"mat-card",12)(1,"mat-card-content"),N(2,"Loading weather data... Please wait!"),C()())}var g4=class c{constructor(s,l){this.weatherService=s;l.addIcons(h4,p4,C4,u4)}weatherData;ngOnInit(){this.weatherService.getWeatherData().subscribe({next:s=>{console.log("Weather Data:",s),this.weatherData=s},error:s=>{console.error("Error fetching weather data:",s)}})}static \u0275fac=function(l){return new(l||c)(A(_2),A(S1))};static \u0275cmp=V({type:c,selectors:[["app-home"]],decls:6,vars:3,consts:[[1,"weather-container"],["class","weather-card",4,"ngIf"],["class","forecast-card",4,"ngIf"],["class","loading-card",4,"ngIf"],[1,"weather-card"],[1,"weather-info"],[1,"weather-info-item"],[1,"icon",3,"icon"],[1,"forecast-card"],[1,"forecast-grid"],["class","forecast-item",4,"ngFor","ngForOf"],[1,"forecast-item"],[1,"loading-card"]],template:function(l,e){l&1&&(u(0,"div",0)(1,"h1"),N(2,"Coritiba"),C(),P2(3,j6,20,6,"mat-card",1)(4,G6,6,1,"mat-card",2)(5,V6,3,0,"mat-card",3),C()),l&2&&(g(3),D("ngIf",e.weatherData),g(),D("ngIf",e.weatherData),g(),D("ngIf",!e.weatherData))},dependencies:[j1,U1,W1,l3,Z1,c3,J1,d4,M4],styles:["body[_ngcontent-%COMP%], h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], p[_ngcontent-%COMP%], ul[_ngcontent-%COMP%]{margin:0;padding:0;font-family:Arial,sans-serif}h1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%]{text-align:center;color:#4a90e2}p[_ngcontent-%COMP%], li[_ngcontent-%COMP%]{font-size:1rem;color:#555}.container[_ngcontent-%COMP%], .weather-container[_ngcontent-%COMP%]{max-width:800px;margin:20px auto;padding:1rem;background-color:#f9f9f9;border-radius:8px;box-shadow:0 2px 5px #0000001a}mat-card[_ngcontent-%COMP%]{margin:1rem auto;padding:1rem;border-radius:8px;box-shadow:0 2px 5px #0000001a}mat-card-title[_ngcontent-%COMP%]{font-size:1.2rem;font-weight:700;color:#333;margin-bottom:1rem}mat-card-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:.5rem 0}.icon[_ngcontent-%COMP%]{color:#ff9800;font-size:2rem;margin-bottom:.5rem}.weather-info[_ngcontent-%COMP%]{display:flex;justify-content:space-around;align-items:center;gap:1rem;text-align:center}.weather-info-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center}.forecast-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1rem}.forecast-item[_ngcontent-%COMP%]{background:#fff;border-radius:8px;padding:1rem;text-align:center;box-shadow:0 2px 4px #0000001a;transition:transform .2s,box-shadow .2s}.forecast-item[_ngcontent-%COMP%]:hover{transform:translateY(-5px);box-shadow:0 4px 8px #00000026}@media screen and (max-width: 768px){.forecast-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media screen and (max-width: 480px){.forecast-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.weather-info[_ngcontent-%COMP%]{flex-direction:column;gap:.5rem}}"]})};export{g4 as HomeComponent};
