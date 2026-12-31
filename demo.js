/* 期末報告 Demo 前置區｜開源元件：Lucide(ISC)、AOS(MIT)、Noto Serif TC(OFL) */
(function(){
"use strict";
var css=document.createElement("link");css.rel="stylesheet";css.href="https://unpkg.com/aos@2.3.1/dist/aos.css";document.head.appendChild(css);
var font=document.createElement("link");font.rel="stylesheet";font.href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;700;900&display=swap";document.head.appendChild(font);
var st=document.createElement("style");st.textContent=[
".demo-front{margin:6px 0 30px;padding:54px 6% 46px;background:#fffdf9;border:1px solid #efe9df;border-radius:34px;box-shadow:0 18px 50px rgba(120,100,70,.10);overflow:hidden}",
".demo-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:44px;align-items:center}",
".demo-kicker{font-size:12px;letter-spacing:.22em;font-weight:800;color:#7d9b86}",
".demo-front h1{font-family:'Noto Serif TC',serif;font-size:clamp(34px,4.6vw,54px);line-height:1.22;margin:14px 0 16px;color:#33322d}",
".demo-front h1 em{font-style:normal;color:#668572;border-bottom:6px solid #f3e3b8}",
".demo-lead{font-size:16px;color:#6d6c64;max-width:560px;margin:0 0 22px}",
".demo-steps{border-top:1px solid #efe9df;margin:0 0 24px}",
".demo-step{display:flex;gap:14px;align-items:baseline;padding:11px 2px;border-bottom:1px solid #efe9df;font-size:14px;color:#55544c}",
".demo-step b{font-family:'Noto Serif TC',serif;color:#668572;font-size:15px;white-space:nowrap}",
".demo-step svg{width:17px;height:17px;flex:none;transform:translateY(3px);color:#7d9b86}",
".demo-actions{display:flex;gap:10px;flex-wrap:wrap}",
".demo-btn{border:0;border-radius:999px;padding:13px 24px;background:#668572;color:#fff;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 10px 24px rgba(102,133,114,.28)}",
".demo-btn:hover{background:#59755f}.demo-btn.light{background:#fff;color:#59755f;border:1px solid #dfe8e0;box-shadow:none}",
".demo-note{font-size:12px;color:#9a988d;margin-top:16px}",
".phone{width:min(360px,100%);margin:auto;background:#f4f1ea;border:1px solid #e7e0d2;border-radius:38px;padding:14px;box-shadow:0 24px 60px rgba(90,75,50,.16)}",
".phone-screen{background:#e9eef2;border-radius:28px;overflow:hidden}",
".phone-head{background:#fff;padding:14px 18px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #eee}",
".phone-ava{width:36px;height:36px;border-radius:50%;background:#e9f0ea;display:flex;align-items:center;justify-content:center;color:#668572}",
".phone-head b{font-size:15px;color:#333}.phone-head span{display:block;font-size:11px;color:#9a988d}",
".phone-body{height:430px;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}",
".msg{max-width:86%;padding:10px 13px;border-radius:16px;font-size:13.5px;line-height:1.65;white-space:pre-wrap;animation:msgin .35s ease}",
"@keyframes msgin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
".msg.me{align-self:flex-end;background:#b9df9e;color:#2f3a2a;border-bottom-right-radius:5px}",
".msg.bot{align-self:flex-start;background:#fff;color:#3a3a36;border-bottom-left-radius:5px;box-shadow:0 3px 10px rgba(0,0,0,.05)}",
".msg.sys{align-self:center;background:rgba(255,255,255,.75);color:#8b8a82;font-size:11.5px;padding:5px 12px;border-radius:999px}",
".msg .tagline{display:block;font-weight:800;color:#668572;margin-bottom:4px}",
".demo-tabs{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;padding:12px 10px 14px;background:#fff;border-top:1px solid #eee}",
".demo-tabs button{border:1px solid #dfe8e0;background:#fff;color:#59755f;border-radius:999px;padding:7px 13px;font-size:12.5px;font-weight:700;cursor:pointer}",
".demo-tabs button.on{background:#668572;color:#fff;border-color:#668572}",
".rewrite-opts{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}",
".rewrite-opts button{border:1px solid #cfe0d3;background:#f6faf6;color:#59755f;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:700;cursor:pointer}",
"@media(max-width:860px){.demo-grid{grid-template-columns:1fr;gap:30px}.demo-front{padding:38px 6% 34px}.phone-body{height:400px}}"
].join("\n");document.head.appendChild(st);

var home=document.getElementById("home");if(!home)return;
var sec=document.createElement("section");sec.className="page active";sec.id="demo";
sec.innerHTML=
'<div class="demo-grid"><div data-aos="fade-up">'+
'<div class="demo-kicker">期末報告 DEMO｜3分鐘看懂</div>'+
'<h1>討論很散，<br>就交給<em>共學外接大腦</em></h1>'+
'<p class="demo-lead">網站先幫大家認識ADHD與練習共學工具，LINE共學小幫手再進到真實小組群組，平常安靜記錄，被叫到才統整、排目錄、平均分工與潤詞</p>'+
'<div class="demo-steps">'+
'<div class="demo-step"><i data-lucide="messages-square"></i><b>統整</b><span>把散掉的討論收成結論與待辦</span></div>'+
'<div class="demo-step"><i data-lucide="list-ordered"></i><b>目錄</b><span>照討論內容排報告架構</span></div>'+
'<div class="demo-step"><i data-lucide="users"></i><b>分工</b><span>自動抓群組成員，平均分配並直接@負責人</span></div>'+
'<div class="demo-step"><i data-lucide="wand-sparkles"></i><b>潤詞</b><span>溫和、堅定、正式三版，點選就能複製</span></div>'+
'<div class="demo-step"><i data-lucide="moon"></i><b>安靜</b><span>一般聊天與待辦清單不跳出來吵</span></div>'+
'</div>'+
'<div class="demo-actions"><button class="demo-btn" id="demoPlay">開始Demo</button>'+
'<button class="demo-btn light" onclick="go(\'tools\')">試AI共學工具</button>'+
'<a class="demo-btn light" href="https://line.me/R/ti/p/@996nwhbv" target="_blank" rel="noopener">加LINE共學小幫手</a></div>'+

'</div><div data-aos="fade-up" data-aos-delay="120"><div class="phone"><div class="phone-screen">'+
'<div class="phone-head"><div class="phone-ava"><i data-lucide="brain"></i></div><div><b>共學小幫手</b><span>小組群組・平常安靜記錄</span></div></div>'+
'<div class="phone-body" id="demoChat"></div>'+
'<div class="demo-tabs" id="demoTabs"></div>'+
'</div></div></div></div>';
sec.querySelector(".demo-grid").classList.add("demo-front");
home.classList.remove("active");home.parentNode.insertBefore(sec,home);
var nav=document.getElementById("navlinks");
if(nav){nav.querySelectorAll("button").forEach(function(b){b.classList.remove("active")});
var nb=document.createElement("button");nb.textContent="Demo";nb.dataset.page="demo";nb.className="active";
nb.onclick=function(){if(window.go)go("demo")};nav.insertBefore(nb,nav.firstChild)}

var chat=document.getElementById("demoChat"),tabs=document.getElementById("demoTabs"),timers=[];
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function add(cls,html){var d=document.createElement("div");d.className="msg "+cls;d.innerHTML=html;chat.appendChild(d);chat.scrollTop=chat.scrollHeight;return d}
function play(seq,done){clearTimers();chat.innerHTML="";var t=250;
seq.forEach(function(m){timers.push(setTimeout(function(){add(m[0],m[1])},t));t+=m[2]||1150});
if(done)timers.push(setTimeout(done,t+200));return t}

var SCENES={
"統整":[["me","我們報告要講ADHD共學，先講大家為什麼不敢開口，再講網站三工具，最後放LINE分工，封面還沒做",1500],
["me","問卷那邊記得放N=13，不要用舊數字",1200],
["me","@共學小幫手 統整",900],
["bot","<span class='tagline'>討論統整</span>1、主題：ADHD共學與不敢開口的合作卡關\n2、工具：網站三工具加LINE共學小幫手\n3、證據：前期問卷N=13\n4、待辦：封面尚未完成",1600]],
"目錄":[["me","@共學小幫手 報告目錄",900],
["bot","<span class='tagline'>報告目錄</span>一、合作為什麼卡住\n二、認識ADHD與執行功能\n三、網站三工具\n四、LINE共學小幫手\n五、問卷證據與限制\n六、結論",1600]],
"分工":[["me","@共學小幫手 按照目錄平均分工",1000],
["bot","<span class='tagline'>分工好了</span>@小安 一、合作為什麼卡住\n@小宇 二、認識ADHD與執行功能\n@小安 三、網站三工具\n@小宇 四、LINE共學小幫手\n@小安 五、問卷證據與限制\n@小宇 六、結論",1800],
["sys","每人3項，數量平均，直接@負責人",1200]],
"潤詞":[["me","潤詞：你怎麼還沒做，害我們來不及",1100],
["bot","<span class='tagline'>選一版，點了只回那一句</span>溫和：我們先一起看卡在哪一塊，我陪你把下一步定下來\n堅定：這部分今天要定下來，你先告訴我目前進度與卡點\n正式：請於今日回覆目前進度，以便團隊安排後續工作<div class='rewrite-opts'><button data-r='我們先一起看卡在哪一塊，我陪你把下一步定下來'>溫和</button><button data-r='這部分今天要定下來，你先告訴我目前進度與卡點'>堅定</button><button data-r='請於今日回覆目前進度，以便團隊安排後續工作'>正式</button></div>",2000]],
"安靜":[["me","*最終企劃書\n*簡報\n還需要封面、頁碼、小組分工（貢獻度）",1500],
["sys","共學小幫手安靜記錄，沒有自行分工",1400],
["me","@共學小幫手 分工",900],
["bot","<span class='tagline'>收到明確指令才分工</span>@小安 最終企劃書\n@小宇 簡報\n@小安 封面與頁碼\n@小宇 小組分工（貢獻度）",1600]]
};
Object.keys(SCENES).forEach(function(name,i){
var b=document.createElement("button");b.textContent=name;if(i===0)b.className="on";
b.onclick=function(){tabs.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");play(SCENES[name])};
tabs.appendChild(b)});
chat.addEventListener("click",function(e){var b=e.target.closest("[data-r]");if(!b)return;
add("bot",b.dataset.r);if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.r).catch(function(){})});

document.getElementById("demoPlay").onclick=function(){
var names=Object.keys(SCENES),i=0;
function next(){if(i>=names.length)return;
tabs.querySelectorAll("button").forEach(function(x,j){x.classList.toggle("on",j===i)});
play(SCENES[names[i]],function(){i++;next()})}
next()};

play(SCENES["統整"]);

function load(src,cb){var s=document.createElement("script");s.src=src;s.onload=cb;document.head.appendChild(s)}
load("https://unpkg.com/lucide@latest/dist/umd/lucide.min.js",function(){if(window.lucide)lucide.createIcons()});
load("https://unpkg.com/aos@2.3.1/dist/aos.js",function(){if(window.AOS)AOS.init({duration:700,once:true,offset:40})});
})();
