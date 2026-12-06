// CV fayl havolasi: o'z saytingizga joylasangiz, masalan "cv.pdf" deb yozing. Bo'sh bo'lsa LinkedIn ochiladi.
var CV_URL="";
var LINKEDIN="https://www.linkedin.com/in/bekhruzbek-bexruzbek-odashev-718154388";
var SKILLS=["React","JavaScript","HTML","CSS","Python","PyQt6","Aiogram","Git","Telegram bots","CRM"];
var T={
uz:{n1:"Men haqimda",n2:"Koʻnikmalar",n3:"Tajriba va taʼlim",n4:"Loyihalar",n5:"Bogʻlanish",hi:"Salom, men",
sub:"Iqtisodiy tahlilni kod bilan birlashtirib, real muammolarni hal qiladigan ilovalar yarataman.",cta1:"Loyihalarni koʻrish →",cv:"CV / Rezyume",
about:"Men iqtisodchi va dasturchiman. Iqtisodiy fikrlash menga muammoni chuqur tushunishga, dasturlash esa uni tez va chiroyli hal qilishga yordam beradi. Veb-ilovalar, Telegram botlar va desktop dasturlar yarataman.",
s1:"loyiha",s2:"platforma: Web, Telegram, Desktop",s3:"yoʻnalish: iqtisod va kod",
e1t:"Iqtisodiyot yoʻnalishi talabasi",e1d:"Iqtisodiy tahlil, moliya va bank tizimini oʻrganaman.",
e2t:"Mustaqil dasturlash",e2d:"React, JavaScript va Python bilan oʻz loyihalarimni yarataman va Vercel’ga joylayman.",
e3t:"Botlar va CRM ishlab chiqish",e3d:"Telegram botlar (Aiogram) va PyQt6 asosida desktop CRM dasturlari.",
p1:"Til oʻrganish uchun veb-ilova.",p2:"Oflayn ishlaydigan musiqa pleyer.",p3:"Qulay onlayn kalkulyator.",p4:"Biznes uchun desktop CRM dasturi.",open:"Ochish ↗",
ctx:"Hamkorlik yoki savol boʻlsa, yozing — tez javob beraman!",roles:["iqtisodchi","dasturchi","bot yaratuvchi"]},
ru:{n1:"Обо мне",n2:"Навыки",n3:"Опыт и образование",n4:"Проекты",n5:"Контакты",hi:"Привет, я",
sub:"Соединяю экономический анализ и код, чтобы создавать приложения, решающие реальные задачи.",cta1:"Смотреть проекты →",cv:"CV / Резюме",
about:"Я экономист и разработчик. Экономическое мышление помогает глубоко понять проблему, а программирование — решить её быстро и красиво. Создаю веб-приложения, Telegram-ботов и десктоп-программы.",
s1:"проекта",s2:"платформы: Web, Telegram, Desktop",s3:"направления: экономика и код",
e1t:"Студент направления «Экономика»",e1d:"Изучаю экономический анализ, финансы и банковскую систему.",
e2t:"Самостоятельная разработка",e2d:"Создаю свои проекты на React, JavaScript и Python и публикую их на Vercel.",
e3t:"Разработка ботов и CRM",e3d:"Telegram-боты (Aiogram) и десктопные CRM-программы на PyQt6.",
p1:"Веб-приложение для изучения языков.",p2:"Музыкальный плеер, работающий офлайн.",p3:"Удобный онлайн-калькулятор.",p4:"Десктопная CRM-программа для бизнеса.",open:"Открыть ↗",
ctx:"Есть идея или вопрос? Пишите — отвечу быстро!",roles:["экономист","разработчик","создатель ботов"]},
en:{n1:"About",n2:"Skills",n3:"Experience & Education",n4:"Projects",n5:"Contact",hi:"Hi, I’m",
sub:"I combine economic analysis with code to build apps that solve real problems.",cta1:"See projects →",cv:"CV / Resume",
about:"I’m an economist and a developer. Economic thinking helps me understand a problem deeply, and programming lets me solve it fast and well. I build web apps, Telegram bots and desktop software.",
s1:"projects",s2:"platforms: Web, Telegram, Desktop",s3:"fields: economics & code",
e1t:"Economics student",e1d:"Studying economic analysis, finance and the banking system.",
e2t:"Self-driven development",e2d:"Building my own projects with React, JavaScript and Python and deploying them on Vercel.",
e3t:"Bots & CRM development",e3d:"Telegram bots (Aiogram) and desktop CRM apps built with PyQt6.",
p1:"A web app for learning languages.",p2:"A music player that works offline.",p3:"A handy online calculator.",p4:"A desktop CRM app for business.",open:"Open ↗",
ctx:"Got an idea or a question? Write to me — I reply fast!",roles:["economist","developer","bot builder"]}
};
var lang="uz",ri=0,rt;
try{var s=localStorage.getItem("lang");if(T[s])lang=s}catch(e){}
function setRole(){var r=T[lang].roles;var el=document.getElementById("role");el.textContent=r[ri%r.length];el.style.animation="none";void el.offsetWidth;el.style.animation=""}
function apply(){
  var d=T[lang];document.documentElement.lang=lang;
  document.querySelectorAll("[data-i]").forEach(function(n){n.textContent=d[n.getAttribute("data-i")]});
  document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l===lang)});
  setRole();
}
document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){
  lang=b.dataset.l;try{localStorage.setItem("lang",lang)}catch(e){}apply()})});
document.getElementById("sk").innerHTML=SKILLS.map(function(x){return"<span>"+x+"</span>"}).join("");
var m=SKILLS.concat(["Economics","Finance"]).map(function(x){return"<span>"+x+" ✦</span>"}).join("");
document.getElementById("mq").innerHTML=m+m;
var cv=document.getElementById("cv");cv.href=CV_URL||LINKEDIN;
setInterval(function(){ri++;setRole()},2400);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
apply();
