const $=id=>document.getElementById(id),gh='https://github.com/sohailahmad-techhub/',projects=[
['BrandForge AI','Web · AI','A brand planning assistant for entrepreneurs in Pakistan.','Next.js · TypeScript · FastAPI','Frontend developer · Team of four','I built the interface that turns a founder’s idea into a set of market research and pricing suggestions. I connected the Next.js frontend to the team’s FastAPI service and organized the JSON responses into a guided workflow.','Our team placed third out of 173 teams at the Generative AI Hackathon.',gh+'brandforgeAI','https://brandforgeai.vercel.app','#5945b9','<g fill="#291647" transform="translate(93 155)">'+Array.from({length:10},(_,i)=>'<ellipse rx="26" ry="54" cy="-21" transform="rotate('+i*36+')"/>').join('')+'</g><circle cx="93" cy="155" r="19" fill="#c1bafa"/><text x="183" y="175" font-size="56" letter-spacing="-4" fill="#271446">BrandForge</text>','3rd of 173 teams'],
['EmergiAI','AI · Web','A multilingual emergency guidance prototype with voice input.','Python · FastAPI · Next.js · Whisper','Application developer','I connected voice transcription to an emergency guidance interface with Urdu and Pashto support. It can display nearby hospitals and directions through Google Maps.','I validated structured responses and added a fallback for malformed output. This is a demonstration project, not a substitute for emergency services or medical advice.',gh+'EmergiAI','https://emergi-ai-delta.vercel.app','#b43527','<path d="M87 104v102M36 155h102" stroke="#fff9e9" stroke-width="42" stroke-linecap="round"/><path d="M45 155h25l11-20 13 40 10-20h25" stroke="#b43527" stroke-width="6" fill="none"/><text x="166" y="181" font-size="79" letter-spacing="-6" fill="#fff9e9">EmergiAI</text>','Voice + text'],
['PDF Assistant','AI','A document search tool that grounds answers in retrieved passages.','LangChain · FAISS · Gradio','AI application developer','I split PDF text into chunks and indexed their embeddings with FAISS. Each question retrieves the four closest passages, which are passed to Llama 3.1 through Groq.','I instructed the model to acknowledge missing evidence. I deployed the Gradio interface on Hugging Face Spaces.','https://huggingface.co/sohailahmad14',null,'#166457','<g transform="translate(175 42) rotate(-9 85 105)" stroke="#17372e" stroke-width="5"><rect width="170" height="214" rx="13" fill="#fffdf5"/><path d="M25 53h107M25 86h110M25 119h80M25 152h90"/><circle cx="145" cy="140" r="52" fill="#fcde62"/><path d="M180 178l47 47" stroke-width="18"/></g>','Document search'],
['MERN Storefront','Web','An online store with product filtering, admin tools and Stripe checkout.','React · MongoDB · Express · Node.js','Full-stack intern · DevelopersHub','I connected a React storefront to a REST API with Express and MongoDB. Customers can change the product layout, filter the catalog, add items to a cart and check out with Stripe.','I implemented authentication and an admin dashboard, tested requests in Postman and deployed the project with Render and Vercel.',gh+'e-com-full-stack','https://e-com-full-stack-pi.vercel.app','#98632d','<g transform="rotate(8 260 150)" stroke="#26221d" stroke-width="7"><path d="M172 96h176l19 163H153Z" fill="#fffdf4"/><path d="M219 128V78a41 41 0 0 1 82 0v50M220 175q40 63 80 0" fill="none"/></g>','E-commerce'],
['Sales & Revenue Dashboard','Data','A dashboard for comparing product sales and regional revenue.','SQL · Excel · Power BI','Data analyst · Academic project','I used Excel formulas and pivot tables to clean and explore sales data. I then joined relational tables in MySQL and created an interactive Power BI report.','The dashboard lets a viewer compare revenue over time and examine performance by product and region. The cover illustration uses no customer data.',null,null,'#2f549c','<g transform="translate(100 44)"><rect width="320" height="210" fill="#fdfcf9" rx="12"/><path d="M30 35h110" stroke="#253578" stroke-width="10"/>'+[44,86,63,99,74,122].map((h,i)=>'<rect x="'+(30+i*45)+'" y="'+(185-h)+'" width="32" height="'+h+'" rx="4" fill="#304eb1"/>').join('')+'</g>','Business intelligence']
];
const root=document.documentElement;
function updateTheme(){
 const mode=root.dataset.theme==='light'?'dark':'light';
 $('theme').title='Switch to '+mode+' mode';
 $('theme').setAttribute('aria-label',$('theme').title);
}
updateTheme();
$('theme').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
 try{localStorage.setItem('sohail-theme',root.dataset.theme)}catch{}
 updateTheme()
};
function render(f){
 $('cards').innerHTML=projects.map(([name,c,desc,tech,role,a,,,,bg,svg,tag],i)=>{
 if(f!=='All'&&!c.includes(f))return '';
 return `<div class="card" data-i="${i}" style="--bg:${bg}">
 <div class="turn"><div class="rotor">
 <button class="poster front" aria-label="Flip ${name}" aria-expanded="false">
 <div class="tag">${tag}</div><svg aria-hidden="true" viewBox="0 0 520 300" font-family="dm" font-weight="700">${svg}</svg>
 <div class="flip-label">Flip card</div></button>
 <div class="poster reverse" inert><strong>${role}</strong><p>${a}</p><div class="backActions"><button class="read">View project</button><button class="reset">Flip back</button></div></div>
 </div></div>
 <h3><button class="read" aria-label="Read about ${name}">${name}</button></h3><p>${desc}</p><small>${tech}</small></div>`
 }).join('')
}
function flip(card,on){
 const front=card.querySelector('.front'),back=card.querySelector('.reverse');
 card.classList.toggle('turned',on);
 front.setAttribute('aria-expanded',on);
 front.inert=on;back.inert=!on;
 (on?back.querySelector('.read'):front).focus({preventScroll:true})
}
$('cards').onkeydown=e=>{if(e.key==='Escape'&&e.target.closest('.turned'))flip(e.target.closest('.card'),false)};
for(const f of ['All','Web','AI','Data']){let button=document.createElement('button');button.textContent=f;button.setAttribute('aria-pressed',f==='All');button.onclick=()=>{for(let e of $('filters').children)e.setAttribute('aria-pressed',e===button);render(f)};$('filters').append(button)}
render('All');
$('cards').onclick=e=>{const card=e.target.closest('.card');if(!card)return;if(e.target.closest('.front,.reset'))return flip(card,!!e.target.closest('.front'));if(!e.target.closest('.read'))return;const [name,,,stack,role,a,b,src,live]=projects[card.dataset.i];$('inside').innerHTML='<small>'+role+'</small><h2 id="title">'+name+'</h2><b>'+stack+'</b><p>'+a+'</p><p>'+b+'</p>'+(src?'<a href="'+src+'">'+(src.startsWith(gh)?'View code':'Hugging Face profile')+'</a>':'')+(live?'<a href="'+live+'">'+(name==='BrandForge AI'?'Explore wizard':name==='EmergiAI'?'Preview interface':'Live demo')+'</a>' :'');$('detail').showModal()};
$('close').onclick=()=>$('detail').close();$('detail').onclick=e=>{if(e.target===$('detail'))$('detail').close()};
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'));$('links').onclick=()=>{if($('links').classList.contains('open'))$('menu').click()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('sohailarman030837@gmail.com');$('copy').textContent='Copied!';setTimeout(()=>$('copy').textContent='Copy email',1800)}catch{window.prompt('Copy email','sohailarman030837@gmail.com')}};
function clock(){$('clock').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,30000)
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
const hero=document.querySelector('.hero'),art=document.querySelector('.art');
hero.onpointermove=e=>{const r=hero.getBoundingClientRect();art.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*19+'deg');art.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*14+'deg')};
hero.onpointerleave=()=>art.removeAttribute('style')
}

document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('links').classList.contains('open')){$('menu').click();$('menu').focus()}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('nav')&&$('links').classList.contains('open'))$('menu').click()
});
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.remove('waiting');reveal.unobserve(entry.target)
  }
 },{rootMargin:'0px 0px 40px'});
 document.querySelectorAll('.card,.block article,#about>div').forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');reveal.observe(el)}
 })
}
