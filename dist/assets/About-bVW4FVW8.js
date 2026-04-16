import{a as z,f as E,b as T,u as R}from"./index-CQVp30zT.js";import{B as I,c as y,o as p,m as M,d as h,u as N,y as d,O as A,K as P,t as C,r as O,_ as X,E as x,I as L,J as V,N as _,G as D,l as f,b as v,P as b,C as J}from"./index-Gv-ouy5e.js";var U=`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`,j={root:{position:"relative"}},K={root:function(e){var i=e.props;return["p-skeleton p-component",{"p-skeleton-circle":i.shape==="circle","p-skeleton-animation-none":i.animation==="none"}]}},G=I.extend({name:"skeleton",style:U,classes:K,inlineStyles:j}),H={name:"BaseSkeleton",extends:z,props:{shape:{type:String,default:"rectangle"},size:{type:String,default:null},width:{type:String,default:"100%"},height:{type:String,default:"1rem"},borderRadius:{type:String,default:null},animation:{type:String,default:"wave"}},style:G,provide:function(){return{$pcSkeleton:this,$parentInstance:this}}};function m(t){"@babel/helpers - typeof";return m=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},m(t)}function W(t,e,i){return(e=F(e))in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function F(t){var e=Q(t,"string");return m(e)=="symbol"?e:e+""}function Q(t,e){if(m(t)!="object"||!t)return t;var i=t[Symbol.toPrimitive];if(i!==void 0){var n=i.call(t,e);if(m(n)!="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}var B={name:"Skeleton",extends:H,inheritAttrs:!1,computed:{containerStyle:function(){return this.size?{width:this.size,height:this.size,borderRadius:this.borderRadius}:{width:this.width,height:this.height,borderRadius:this.borderRadius}},dataP:function(){return E(W({},this.shape,this.shape))}}},Y=["data-p"];function Z(t,e,i,n,s,a){return p(),y("div",M({class:t.cx("root"),style:[t.sx("root"),a.containerStyle],"aria-hidden":"true"},t.ptmi("root"),{"data-p":a.dataP}),null,16,Y)}B.render=Z;const ee=h({__name:"BackButton",props:{origin:{type:String,default:"/"}},setup(t){const e=A(),i=t,n=()=>window.history.state.back?e.back():e.replace(i.origin||"/");return(s,a)=>(p(),N(d(T),{class:"back-btn",label:"Back",severity:"secondary",icon:"mdi mdi-chevron-left",size:"small",onClick:n}))}}),te=h({__name:"Sensitive",setup(t){const e=P(!0),i=()=>{e.value=!e.value};return(n,s)=>(p(),y("span",{class:C(["sensitive-text",{sensitive:e.value}]),onClick:i},[O(n.$slots,"default",{},void 0,!0)],2))}}),ne=X(te,[["__scopeId","data-v-cff72ae0"]]);function ie(t,e){let i;return(...n)=>new Promise((a,c)=>{clearTimeout(i),i=setTimeout(()=>{try{const l=t(...n);a(l)}catch(l){l instanceof Error&&c(l),c(new Error(`An error has occurred:${l}`))}},e)})}const o=P([]),g=x(0);function re(t,e=1e4){const i=[],n=x(e);for(let r=1;r<=t;r++)i.push(r);const s=()=>{const r=new Date().getTime();o.value.length===t&&o.value.shift(),o.value.push(Math.min(e,r-g.value)),g.value=r,a()},a=()=>{const r=i.slice(-1*o.value.length),[k,q]=r.reduce((u,S,w)=>(o.value[w]&&(u[0]=u[0]+o.value[w]*S,u[1]=u[1]+S),u),[0,0]);n.value=Math.max(1,Math.trunc(k/q))},c=r=>{document.documentElement.style.setProperty("--dynamic-animation-unit",String(r))},$=ie(()=>{localStorage.setItem("clicksTiming",JSON.stringify(o.value))},700);return L(()=>{g.value=new Date().getTime(),localStorage.getItem("clicksTiming")&&(o.value=JSON.parse(localStorage.getItem("clicksTiming")||"[]").slice(-1*t),a()),c(300),document.addEventListener("mousedown",s)}),V(()=>{document.removeEventListener("mousedown",s)}),_(n,r=>c(r)),_(o,$,{deep:!0}),{unit:D(n)}}const se=h({__name:"About",setup(t){const{openModal:e}=R();return re(12,1e3),(i,n)=>(p(),y("div",null,[f(ee),n[4]||(n[4]=v("h1",null,"About page",-1)),v("p",null,[n[2]||(n[2]=b(" Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed modi sint autem dolorem distinctio. Inventore molestias beatae perspiciatis quam deserunt libero voluptatibus quaerat. Blanditiis quidem tempore architecto, numquam necessitatibus at neque, a doloribus, adipisci cupiditate ")),f(ne,null,{default:J(()=>n[1]||(n[1]=[b("delectus")])),_:1,__:[1]}),n[3]||(n[3]=b(" consectetur ipsam culpa sunt! "))]),n[5]||(n[5]=v("p",null," Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis vitae mollitia a dolorum culpa laborum voluptatibus, exercitationem qui quibusdam, odio excepturi libero! Autem excepturi amet labore, rem accusamus aperiam odio quis, blanditiis culpa inventore architecto, mollitia sed ad facere! Ratione! ",-1)),f(d(T),{icon:"mdi mdi-apple",label:"Open Modal",size:"small",severity:"secondary",onClick:n[0]||(n[0]=s=>d(e)(d(B),{width:"20rem",height:"12rem"},"Title"))})]))}});export{se as default};
