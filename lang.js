/* NOVA Chinese — interface language: English ⇄ 中文 */
(()=>{
const K='novazh-lang';let LANG='en';try{LANG=localStorage.getItem(K)||'en'}catch(e){}
const D={
'Home':'首页','Lessons':'课程','Situations':'情景','Characters':'汉字','Speaking':'口语',
'One step a day · 一天一步':'一天一步','Pinyin: on':'拼音：开','Pinyin: off':'拼音：关',
'Welcome back':'欢迎回来','You finished every lesson. 太棒了！ Keep practising below.':'所有课程都完成了。太棒了！继续练习吧。',
'Continue learning':'继续学习','Review lessons':'复习课程','course done':'课程进度',
'Situation drills':'情景练习','Characters known':'认识的汉字','Days studied':'学习天数',
'Today’s plan':'今日计划','1 · Lesson':'1 · 课程','2 · Situation':'2 · 情景','3 · Characters':'3 · 汉字',
'All lessons done':'全部课程已完成','Review any lesson':'复习任意一课','Learn, listen and speak the phrases':'学习、听、说这些句子',
'Character of the day':'今日汉字','Hear it':'听一听','Stroke order':'笔顺',
'Voice':'声音','Who reads the Chinese to you':'给你读中文的声音','Mandarin':'普通话','Man · Mandarin':'男声 · 普通话','Woman · Mandarin':'女声 · 普通话',
'No Mandarin voice on this device yet. Open the app in Microsoft Edge or Chrome for natural Chinese voices.':'这台设备还没有普通话语音。请用 Microsoft Edge 或 Chrome 打开，就有自然的中文声音。',
'Stage 1':'第一阶段','Stage 2':'第二阶段','Stage 3':'第三阶段','Sounds & tones':'发音和声调','First grammar':'基础语法','Everyday grammar':'日常语法',
'Done ✓':'已完成 ✓','Next lesson':'下一课','Explanation':'讲解','Result':'结果','The rule':'规则','Examples · tap to hear':'例句 · 点击收听',
'Start the questions →':'开始答题 →','Correct ✓':'正确 ✓','Next →':'下一个 →','See result →':'看结果 →',
'Great job! Lesson complete 🎉':'太棒了！这一课完成了 🎉','Try again':'再试一次','All lessons':'全部课程',
'Daily situations':'日常情景','Real phrases for China: learn them, listen, then say them yourself':'在中国用得上的句子：先学，再听，然后自己说',
'📖 Learn':'📖 学习','👂 Listen':'👂 听力','🎙️ Speak':'🎙️ 口语',
'Tap a phrase to hear it. Read the pinyin, then try to read only the characters.':'点击句子听发音。先看拼音，再试着只看汉字。',
'I’ve learned these ✓':'我学会了 ✓','Saved ✓ Now try Listen':'已保存 ✓ 现在试试听力','What did you hear?':'你听到了什么？',
'Play':'播放','🐢 Slow':'🐢 慢速','Your ears are getting sharp 👂✓':'你的耳朵越来越灵了 👂✓','Listen to the phrases again and retry':'再听一遍这些句子，然后重试',
'Again':'再来一次','Go to Speak →':'去练口语 →','Say it in Chinese':'用中文说','Slow':'慢','Normal':'正常','Fast':'快',
'Record yourself':'录音','Record again':'再录一次','Stop':'停止','Next phrase →':'下一句 →','Finish →':'完成 →','All situations':'全部情景',
'Couldn’t open the microphone. Allow mic access in your browser and try again.':'打不开麦克风。请在浏览器里允许使用麦克风，然后再试。',
'Your browser can’t check speech, but you can record and play it back to compare.':'你的浏览器不能检查发音，不过你可以录音再回放对比。',
'🃏 Flashcards':'🃏 闪卡','✍️ Write them all':'✍️ 全部写一遍','Flashcards':'闪卡','Strokes':'笔画','Write it':'写一写','Hear':'听',
'Mark as known':'标记为认识','✓ I know this one (tap to undo)':'✓ 我认识这个（点击撤销）','← Previous':'← 上一个',
'Write the character with your finger or mouse ✍️':'用手指或鼠标写这个字 ✍️','Not quite, follow the hint':'不太对，跟着提示写',
'Perfect! 太好了！ 🎉':'完美！太好了！🎉','Stroke order couldn’t load.':'笔顺加载失败。','No stroke data for this character.':'没有这个字的笔顺数据。',
'Do you know it?':'你认识吗？','Tap to flip':'点击翻面','✗ Not yet':'✗ 还不会','✓ I knew it':'✓ 我认识','Shuffle again':'重新洗牌','Back to the set':'返回这一组',
'Train your ear for the tones, then copy real phrases out loud':'先练耳朵听声调，再大声模仿真实的句子','Tone trainer':'声调训练','Shadowing':'跟读',
'Pick a situation, hear each phrase, say it right after, and see which characters you got right.':'选一个情景，听每一句，马上跟着说，看看哪些字说对了。',
'Tips for speaking Mandarin':'说普通话的小技巧',
'Exaggerate the tones at the start. Natural speech will soften them later.':'刚开始要把声调说得夸张一点，以后自然就会柔和。',
'The 3rd tone is usually said low only (without rising) in the middle of a sentence.':'在句子中间，第三声通常只读低的部分，不上扬。',
'Record yourself and compare with the voice, it shows mistakes you can’t hear while speaking.':'录下自己的声音和示范对比，能发现说话时听不出的错误。',
'Speech checking works best in Chrome or Edge with a good internet connection.':'在 Chrome 或 Edge 里、网络好的时候，发音检查效果最好。',
'Which tone do you hear?':'你听到的是第几声？','Play again':'再来一次','Great ear! 耳朵很好！ 🎧':'耳朵很好！🎧','Good, keep training':'不错，继续练习','Tones are hard at first, try again':'声调一开始很难，再试一次',
'Stroke-order data: Make Me a Hanzi (Arphic Public License) via Hanzi Writer · Lessons and phrases written for NOVA Chinese':'笔顺数据：Make Me a Hanzi（Arphic Public License），通过 Hanzi Writer · 课程和句子为 NOVA 中文编写'
};
const P=[
[/^Your next lesson: (.+)$/,'下一课：$1'],[/^(.+) · about 10 minutes$/,'$1 · 约10分钟'],
[/^Pinyin, tones and grammar, explained in English · (\d+) lessons$/,'拼音、声调和语法，用英语讲解 · 共$1课'],
[/^Pinyin · (\d+ \/ \d+)$/,'拼音 · $1'],[/^(\d+) questions$/,'$1 道题'],[/^Question (\d+) of (\d+)$/,'第$1题 / 共$2题'],
[/^The answer is: (.+)$/,'答案是：$1'],[/^Almost! You need (\d+) of (\d+) to finish the lesson$/,'差一点！要答对 $1/$2 题才能完成'],
[/^Next: (.+) →$/,'下一课：$1 →'],[/^(\d+) phrases · (\d+ \/ 3) drills$/,'$1 句 · $2 项练习'],
[/^You said all the phrases of “(.+)” 🎉$/,'“$1”的句子你都说完了 🎉'],
[/^I heard: (.*?)  ✓ Perfect!$/,'我听到：$1  ✓ 完美！'],[/^I heard: (.*)$/,'我听到：$1'],
[/^The (\d+) most useful first characters · stroke order, writing practice and flashcards · (\d+) known$/,'最常用的 $1 个入门汉字 · 笔顺、书写练习和闪卡 · 已认识 $2 个'],
[/^(\d+ \/ \d+) known$/,'已认识 $1'],[/^(.+)  ·  tone (\d)$/,'$1  ·  第$2声'],[/^(.+)  ·  tone neutral$/,'$1  ·  轻声'],
[/^Stroke (\d+) ✓$/,'第$1笔 ✓'],[/^Done with (\d+) mistakes? 👍$/,'完成，错了 $1 次 👍'],
[/^You knew (\d+) of (\d+) characters$/,'$2 个字里你认识 $1 个'],
[/^Hear a character and pick its tone\. Tones change the meaning, so this is the most important skill at the start\.( Best: (\d+) \/ 10)?$/,(m,a,b)=>'听一个字，选出它的声调。声调会改变意思，所以这是入门最重要的技能。'+(b?'最好成绩：'+b+' / 10':'')],
[/^Tone (\d)$/,'第$1声'],[/^It was tone (\d) ·$/,'是第$1声 ·'],
[/^(\d\d:\d\d) AM$/,'上午 $1'],[/^(\d\d:\d\d) PM$/,'下午 $1']
];
const tr=s=>{const t=s.trim();if(!t)return null;if(D[t])return s.replace(t,D[t]);for(const[r,f]of P){if(r.test(t))return s.replace(t,t.replace(r,f))}return null};
const ORIG=new Map();
function walk(root){if(LANG!=='zh')return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const p=n.parentElement;if(!p||p.closest('script,style,#langBtn'))continue;const o=ORIG.has(n)?ORIG.get(n):n.nodeValue;const r=tr(o);if(r!=null&&r!==n.nodeValue){ORIG.set(n,o);n.nodeValue=r}}}
function restore(){for(const[n,o]of ORIG){if(n.isConnected)n.nodeValue=o}ORIG.clear()}
new MutationObserver(ms=>{if(LANG!=='zh')return;for(const m of ms)m.addedNodes.forEach(x=>{if(x.nodeType===3){const p=x.parentNode;if(p)walk(p)}else if(x.nodeType===1)walk(x)})}).observe(document.body,{childList:true,subtree:true});
const btn=document.getElementById('langBtn');
function apply(){document.documentElement.lang=LANG==='zh'?'zh-CN':'en';btn.querySelector('b').textContent=LANG==='zh'?'English':'中文';btn.title=LANG==='zh'?'Switch the interface to English':'把界面换成中文';
 document.title=LANG==='zh'?'NOVA 中文':'NOVA Chinese';if(LANG==='zh')walk(document.body);else restore()}
btn.onclick=()=>{LANG=LANG==='zh'?'en':'zh';try{localStorage.setItem(K,LANG)}catch(e){}apply()};
apply();
})();
