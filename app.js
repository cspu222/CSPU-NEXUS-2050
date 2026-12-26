const $ = id => document.getElementById(id);
let lastAnswer = "नमस्ते! मुझसे सवाल पूछो।";
const facts = [
 {keys:["how many planets","number of planets","planets","ग्रह कितने","कितने ग्रह"],en:"There are 8 recognized planets in our Solar System: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.",hi:"हमारे सौरमंडल में 8 मान्यता प्राप्त ग्रह हैं: बुध, शुक्र, पृथ्वी, मंगल, बृहस्पति, शनि, अरुण और वरुण।"},
 {keys:["father of nation","father of the nation","राष्ट्रपिता","गांधी"],en:"Mahatma Gandhi is widely known in India as the Father of the Nation. This is an honorific title.",hi:"महात्मा गांधी को भारत में व्यापक रूप से राष्ट्रपिता कहा जाता है। यह एक सम्मानसूचक उपाधि है।"},
 {keys:["capital of india","india capital","भारत की राजधानी"],en:"New Delhi is the capital of India.",hi:"नई दिल्ली भारत की राजधानी है।"},
 {keys:["president of china","china president","चीन के राष्ट्रपति"],en:"Xi Jinping is the President of China. For a current office-holder, verify with a live source because political offices can change.",hi:"शी जिनपिंग चीन के राष्ट्रपति हैं। वर्तमान पदाधिकारी की पुष्टि ताज़ा स्रोत से करें, क्योंकि पद बदल सकते हैं।"},
 {keys:["sun","सूर्य"],en:"The Sun is a star at the centre of our Solar System. Earth and the other planets orbit it.",hi:"सूर्य हमारे सौरमंडल के केंद्र में स्थित एक तारा है। पृथ्वी और अन्य ग्रह इसकी परिक्रमा करते हैं।"},
 {keys:["water formula","chemical formula of water","पानी का सूत्र"],en:"The chemical formula of water is H₂O: each molecule has two hydrogen atoms and one oxygen atom.",hi:"पानी का रासायनिक सूत्र H₂O है। इसके एक अणु में हाइड्रोजन के दो और ऑक्सीजन का एक परमाणु होता है।"},
 {keys:["speed of light","प्रकाश की गति"],en:"The speed of light in a vacuum is about 299,792,458 metres per second.",hi:"निर्वात में प्रकाश की गति लगभग 299,792,458 मीटर प्रति सेकंड होती है।"},
 {keys:["largest planet","सबसे बड़ा ग्रह"],en:"Jupiter is the largest planet in our Solar System.",hi:"बृहस्पति हमारे सौरमंडल का सबसे बड़ा ग्रह है।"},
 {keys:["html","एचटीएमएल"],en:"HTML (HyperText Markup Language) defines the structure and content of web pages.",hi:"HTML (HyperText Markup Language) वेब पेज का ढाँचा और सामग्री तय करता है।"},
 {keys:["javascript","जावास्क्रिप्ट"],en:"JavaScript is a programming language commonly used to make websites interactive.",hi:"JavaScript एक प्रोग्रामिंग भाषा है जिसका उपयोग वेबसाइट को interactive बनाने में होता है।"},
 {keys:["python","पाइथन"],en:"Python is a general-purpose programming language used in education, automation, data science and AI.",hi:"Python एक सामान्य उपयोग की programming language है, जिसका इस्तेमाल शिक्षा, automation, data science और AI में होता है।"},
 {keys:["esp32"],en:"ESP32 is a family of microcontrollers with integrated Wi-Fi and Bluetooth on many variants.",hi:"ESP32 microcontroller की एक family है। इसके कई variants में Wi-Fi और Bluetooth built-in होते हैं।"},
 {keys:["ai","artificial intelligence","कृत्रिम बुद्धिमत्ता"],en:"Artificial intelligence is a field of computing that builds systems able to perform tasks such as recognizing patterns, understanding language or making predictions.",hi:"Artificial Intelligence कंप्यूटिंग का क्षेत्र है जिसमें ऐसे सिस्टम बनाए जाते हैं जो भाषा समझने, पैटर्न पहचानने और अनुमान लगाने जैसे काम कर सकें।"},
 {keys:["earth","पृथ्वी"],en:"Earth is the third planet from the Sun and the only world currently known to support life.",hi:"पृथ्वी सूर्य से तीसरा ग्रह है और अभी तक ज्ञात जीवन वाला एकमात्र ग्रह है।"},
 {keys:["moon","चंद्रमा"],en:"The Moon is Earth's natural satellite. It takes about 27.3 days to orbit Earth relative to distant stars.",hi:"चंद्रमा पृथ्वी का प्राकृतिक उपग्रह है। दूर के तारों के सापेक्ष यह लगभग 27.3 दिनों में पृथ्वी की परिक्रमा करता है।"}
];

function clean(s){return s.toLowerCase().replace(/[?!.,'"]/g," ").replace(/\s+/g," ").trim()}
function findOffline(q,lang){
 const text=clean(q);
 const found=facts.find(f=>f.keys.some(k=>text.includes(clean(k))));
 if(!found) return null;
 if(lang==="hi") return found.hi;
 if(lang==="en") return found.en;
 return /[\u0900-\u097F]/.test(q)?found.hi:found.en;
}
function showAnswer(text,source){
 lastAnswer=text;
 $("answer").textContent="NEXUS: "+text;
 $("source").textContent="Source: "+source;
}
async function wikiSearch(q,lang){
 const endpoint="https://"+(lang==="hi"?"hi":"en")+".wikipedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(q)+"&gsrlimit=1&prop=extracts&exintro=1&explaintext=1&format=json&origin=*";
 const response=await fetch(endpoint);
 if(!response.ok) throw new Error("Search service unavailable");
 const data=await response.json();
 const pages=data.query?.pages;
 if(!pages) throw new Error("No matching article found");
 const page=Object.values(pages)[0];
 const extract=(page.extract||"").trim();
 if(!extract) throw new Error("No summary available");
 return {text:extract.slice(0,1200),title:page.title,url:"https://"+(lang==="hi"?"hi":"en")+".wikipedia.org/wiki/"+encodeURIComponent(page.title.replace(/ /g,"_"))};
}
async function ask(){
 const q=$("question").value.trim();
 if(!q){showAnswer("पहले अपना सवाल लिखो।","Input check");return}
 const lang=$("language").value==="auto"?(/[\u0900-\u097F]/.test(q)?"hi":"en"):$("language").value;
 const local=findOffline(q,lang);
 if(local){showAnswer(local,"Built-in offline knowledge base");return}
 if(!$("webToggle").checked){showAnswer("इस सवाल का जवाब offline database में नहीं मिला। Internet search चालू करो या offline database में यह topic जोड़ो।","Offline mode");return}
 showAnswer("Internet पर जानकारी खोजी जा रही है…","Wikipedia search");
 try{
  const result=await wikiSearch(q,lang);
  showAnswer(result.text,"Wikipedia: "+result.title+" — "+result.url);
 }catch(e){
  showAnswer("Internet search अभी उपलब्ध नहीं है या connection नहीं मिला। कृपया internet जाँचो। Offline mode में पहले से शामिल सवालों के जवाब फिर भी काम करते हैं।","Offline fallback");
 }
}
$("askBtn").addEventListener("click",ask);
$("question").addEventListener("keydown",e=>{if(e.key==="Enter")ask()});
$("speakBtn").addEventListener("click",()=>{
 if(!("speechSynthesis" in window)){alert("इस browser में text-to-speech उपलब्ध नहीं है।");return}
 const u=new SpeechSynthesisUtterance(lastAnswer);u.lang=$("language").value==="hi"?"hi-IN":"en-IN";speechSynthesis.cancel();speechSynthesis.speak(u);
});
$("copyBtn").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(lastAnswer);$("copyBtn").textContent="COPIED"}catch(e){alert("Copy सुविधा इस browser में उपलब्ध नहीं है।")}});
document.querySelectorAll("[data-target]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.target).scrollIntoView({behavior:"smooth"})));
function clock(){ $("clock").textContent=new Date().toLocaleTimeString(); }
setInterval(clock,1000);clock();
$("connection").textContent=navigator.onLine?"INTERNET AVAILABLE":"OFFLINE READY";
window.addEventListener("online",()=>{$("connection").textContent="INTERNET AVAILABLE"});
window.addEventListener("offline",()=>{$("connection").textContent="OFFLINE READY"});

const out=$("labOutput");
document.querySelectorAll("[data-lab]").forEach(b=>b.addEventListener("click",()=>openLab(b.dataset.lab)));
function openLab(name){
 if(name==="system"){
  out.innerHTML=`<b>System Monitor</b><p>App: CSPU NEXUS 2050<br>Browser: ${escapeText(navigator.userAgent.slice(0,100))}<br>Network: ${navigator.onLine?"Online":"Offline"}<br>Local knowledge: Ready</p>`;
 }else if(name==="security"){
  out.innerHTML=`<b>Cyber Safety Lab</b><p>Educational safety checklist:</p><ul><li>Use unique passwords and a password manager.</li><li>Enable two-step verification.</li><li>Do not open unknown links or files.</li><li>Never share OTPs or passwords.</li><li>Keep apps and your device updated.</li></ul><p>This is a learning module, not a device security scan.</p>`;
 }else if(name==="robot"){
  out.innerHTML=`<b>Virtual Robot Simulator</b><div class="robot" id="robot">🤖</div><p id="robotState">Robot is stationary.</p><div class="robot-controls"><button class="ghost" data-move="FORWARD">↑ Forward</button><button class="ghost" data-move="LEFT">← Left</button><button class="ghost" data-move="STOP">Stop</button><button class="ghost" data-move="RIGHT">Right →</button><button class="ghost" data-move="BACKWARD">↓ Backward</button></div><p>यह screen-based simulation है, real motor movement नहीं।</p>`;
  out.querySelectorAll("[data-move]").forEach(btn=>btn.addEventListener("click",()=>{const m=btn.dataset.move;$("robotState").textContent="Virtual robot command: "+m; $("robot").style.transform=m==="LEFT"?"rotate(-15deg)":m==="RIGHT"?"rotate(15deg)":m==="FORWARD"?"translateY(-8px)":m==="BACKWARD"?"translateY(8px)":"none";}));
 }else if(name==="physics"){
  out.innerHTML=`<b>Physics Lab — Gravity Calculator</b><p>Weight = mass × gravitational acceleration (Earth: 9.81 m/s²)</p><label>Mass in kilograms</label><input id="mass" type="number" min="0" step="any" placeholder="e.g. 5"><button class="primary" id="calc">CALCULATE WEIGHT</button><p id="physicsResult">Enter a mass to calculate its weight.</p>`;
  $("calc").addEventListener("click",()=>{const m=Number($("mass").value);$("physicsResult").textContent=Number.isFinite(m)&&m>=0?"Weight = "+(m*9.81).toFixed(2)+" newtons (N)":"Please enter a valid non-negative mass.";});
 }else if(name==="library"){
  out.innerHTML=`<b>Offline Digital Library</b><p>Built-in topics:</p><ul>${facts.map(f=>"<li>"+escapeText(f.keys[0])+"</li>").join("")}</ul><p>ये facts app के अंदर stored हैं और बिना internet काम करते हैं।</p>`;
 }else{
  out.innerHTML=`<b>About CSPU NEXUS 2050</b><p>A phone-based IT and science exhibition prototype by CSPU Official.</p><p>Technologies: HTML, CSS, JavaScript, browser APIs and optional Wikipedia search.</p><p>Offline knowledge and simulators work without internet. Online lookup requires internet.</p>`;
 }
 out.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
