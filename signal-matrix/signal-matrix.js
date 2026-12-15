const channels=[["a","Scene"],["b","Perimeter"],["c","Reference"]];
class VermilionMatrix extends HTMLElement{
 #mode="multi";#active=new Set(["a"]);#recent="a";#form;#options;#modeBox;#out;#graphic;#anim=0;
 #motion=matchMedia("(prefers-reduced-motion: reduce)");
 #resetArt=()=>{cancelAnimationFrame(this.#anim);this.#image(0)};
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#f5eadb;font:500 .96rem/1.5 system-ui,sans-serif}.deck{overflow:hidden;background:linear-gradient(145deg,#51493e,#323330 69%);border:1px solid #847568;border-radius:16px}svg{display:block;width:100%;height:auto;background:#383632}.panel{padding:1rem 1.12rem}h2{font:600 1.46rem/1.15 Georgia,serif;margin:0}p{color:#e9dbcb;margin:.35rem 0 .7rem}label{display:flex;align-items:center;gap:.45rem;min-height:44px;flex-wrap:wrap}select{font:inherit;color:#f4e8d6;background:#3e3932;border:1px solid #a6967b;border-radius:6px;min-height:44px;padding:.43rem .65rem}input{accent-color:#f0a88d}:is(select,input):focus-visible{outline:3px solid #f4b588;outline-offset:4px}fieldset{padding:0;margin:.8rem 0 .1rem;border:0;display:flex;gap:.44rem 1rem;flex-wrap:wrap}legend{color:#efd1b4;font-size:.87rem}.channels{display:contents}.status{font-size:.86rem;color:#efbf9f;min-height:1.4em;margin:.28rem 0 0}.conduct{opacity:.2;transition:opacity .35s ease}.conduct.on{opacity:1}.latch{transition:transform .35s cubic-bezier(.2,.8,.24,1),opacity .35s ease}.latch.on{transform:translateY(9px)}.contact{opacity:.26}.contact.on{opacity:1}@media(prefers-reduced-motion:reduce){.conduct,.latch{transition:none}}
  </style><article class="deck"><svg viewBox="0 0 720 326" aria-hidden="true">
  <defs><linearGradient id="deck" x2="0" y2="1"><stop stop-color="#63584b"/><stop offset="1" stop-color="#353833"/></linearGradient><linearGradient id="steel"><stop stop-color="#6c665b"/><stop offset=".39" stop-color="#b5ab96"/><stop offset=".57" stop-color="#8e8a78"/><stop offset="1" stop-color="#6f695d"/></linearGradient><radialGradient id="flare"><stop stop-color="#fb9978" stop-opacity=".75"/><stop offset="1" stop-color="#fb9978" stop-opacity="0"/></radialGradient><pattern id="grain" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M0 3h11m-8 6h13" stroke="#d0bba2" opacity=".19" stroke-width=".65"/><circle cx="4" cy="2" r=".85" fill="#342e26" opacity=".61"/></pattern></defs>
  <rect x="4" y="4" width="712" height="318" rx="17" fill="url(#deck)" stroke="#9b8c79" stroke-width="2"/><rect x="17" y="17" width="686" height="292" rx="11" fill="url(#grain)" stroke="#827669"/>
  <path d="M31 74V31h52m555 0h52v43m0 176v45h-52m-555 0H31v-45" fill="none" stroke="#bda28a" stroke-width="2"/>
  <text x="49" y="54" fill="#efd0ad" font-family="monospace" font-size="12" letter-spacing="2.4">VERMILION / SWITCHBOARD 73</text>
  <rect x="109" y="78" width="501" height="194" rx="13" fill="#383a34" stroke="url(#steel)" stroke-width="6"/><ellipse class="relay-flare" cx="461" cy="174" rx="119" ry="76" fill="url(#flare)"/>
  <path d="M461 115v118h93" fill="none" stroke="#747e67" stroke-width="6"/>
  ${channels.map(([id,label],i)=>{const y=118+i*49;return `<g data-channel="${id}"><path d="M158 ${y}h291l11 ${i===0?12:i===1?7:1}" stroke="#777564" stroke-width="6" fill="none"/><path class="conduct" d="M158 ${y}h291l11 ${i===0?12:i===1?7:1}" stroke="#edaa86" stroke-width="3.5" fill="none"/><rect x="245" y="${y-17}" width="73" height="32" rx="5" fill="#46473c" stroke="#8e8875"/><rect class="latch" x="269" y="${y-16}" width="26" height="15" rx="4" fill="url(#steel)" stroke="#c6b292"/><circle class="contact" cx="145" cy="${y}" r="8" fill="#f49a76" stroke="#e2a388"/><text x="175" y="${y-7}" fill="#e1d3b9" font-family="monospace" font-size="10" letter-spacing="1.3">${label.toUpperCase()}</text></g>`}).join("")}
  <rect x="547" y="212" width="43" height="37" rx="5" fill="url(#steel)" stroke="#b8a88c"/><circle cx="568.5" cy="230" r="7" fill="#b86953"/><text x="123" y="292" fill="#ddc9ae" font-family="monospace" font-size="11" letter-spacing="2">RELAY CONTACTS / A · B · C</text>
  </svg><div class="panel"><h2>Signal matrix</h2><p>Route multiple channels to the bus, or select exactly one in solo mode.</p><label>Routing mode <select><option value="multi">Multi</option><option value="solo">Solo</option></select></label><fieldset><legend>Channel routes</legend><div class="channels"></div></fieldset><p class="status" role="status"></p></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);
  this.#graphic=q("svg");this.#options=q(".channels");this.#modeBox=q("select");this.#out=q(".status");
  this.#modeBox.addEventListener("change",()=>this.#changeMode(this.#modeBox.value,true))
 }
 connectedCallback(){this.#motion.addEventListener("change",this.#resetArt);this.#render();this.#image(0)}
 disconnectedCallback(){this.#motion.removeEventListener("change",this.#resetArt);cancelAnimationFrame(this.#anim)}
 get mode(){return this.#mode}
 set mode(value){if(value==="multi"||value==="solo")this.#changeMode(value,false)}
 get value(){return channels.filter(([id])=>this.#active.has(id)).map(([id])=>id)}
 set value(raw){
  if(!Array.isArray(raw))return;
  this.#active=new Set(channels.map(([id])=>id).filter(id=>raw.includes(id)));
  this.#recent=this.value.at(-1)||this.#recent;
  this.#enforce();this.#sync();this.#image(0);
 }
 #enforce(){if(this.#mode==="solo"){const choice=this.#active.has(this.#recent)?this.#recent:this.value[0]||"a";this.#active=new Set([choice]);this.#recent=choice}}
 #changeMode(value,emit){
  const changed=this.#mode!==value;this.#mode=value;this.#enforce();this.#render();this.#pulse();
  if(emit&&changed)this.#event("mode");
 }
 #render(){
  this.#modeBox.value=this.#mode;
  this.#options.replaceChildren(...channels.map(([id,title])=>{
   const el=this.ownerDocument.createElement("input"),label=this.ownerDocument.createElement("label");
   el.type=this.#mode==="solo"?"radio":"checkbox";el.name=this.#mode==="solo"?"solo-channel":"channel-"+id;el.value=id;
   el.addEventListener("change",()=>this.#toggle(id,el.checked));
   label.append(el,this.ownerDocument.createTextNode(title));return label
  }));
  this.#sync()
 }
 #sync(){
  for(const el of this.#options.querySelectorAll("input"))el.checked=this.#active.has(el.value);
  const names=channels.filter(([id])=>this.#active.has(id)).map(([,n])=>n);
  this.#out.textContent=names.length?this.#mode.toUpperCase()+" · "+names.join(", "):"MULTI · NO ROUTE";
 }
 #toggle(id,checked){
  if(this.#mode==="solo"){if(!checked)return;this.#active=new Set([id])}
  else{if(checked)this.#active.add(id);else this.#active.delete(id)}
  if(checked)this.#recent=id;
  this.#sync();this.#pulse();this.#event("route")
 }
 #event(reason){this.dispatchEvent(new CustomEvent("vermilion-route-change",{bubbles:true,composed:true,detail:{mode:this.mode,channels:this.value,reason}}))}
 #image(light){for(const g of this.#graphic.querySelectorAll("[data-channel]"))for(const el of g.querySelectorAll(".conduct,.latch,.contact"))el.classList.toggle("on",this.#active.has(g.dataset.channel));this.#graphic.querySelector(".relay-flare").setAttribute("opacity",String(this.#active.size?.12+light:.06))}
 #pulse(){cancelAnimationFrame(this.#anim);this.#image(0);if(this.#motion.matches)return;const since=performance.now();
  const tick=now=>{const t=Math.max(0,Math.min(1,(now-since)/580));if(t===1){this.#image(0);return}this.#image(Math.sin(Math.PI*t)**2*.83);this.#anim=requestAnimationFrame(tick)};
  this.#anim=requestAnimationFrame(tick)
 }
}
if(!customElements.get("vermilion-matrix"))customElements.define("vermilion-matrix",VermilionMatrix);
export {VermilionMatrix};
