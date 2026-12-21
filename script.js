'use strict';
const GIFT_CODE = CONFIG.giftCode;
const images = CONFIG.images;
const OLD_KEY='christmas-code-2026-v1';
const KEY='christmas-code-2026-v2';
const app=document.querySelector('#app');
const games=[{name:'틀린 그림 찾기',en:'Spot the Difference',rule:'두 그림에서 다른 부분 '+CONFIG.differences.length+'개를 찾으세요.'},{name:'페페도쿠',en:'Pepe’s Puzzle',rule:'여섯 마리의 페페에게 각자의 자리를 찾아주세요.'},{name:'기억력 카드',en:'Memory Match',rule:'카드를 두 장씩 뒤집어 같은 그림 6쌍을 찾으세요.'},{name:'슬라이딩 퍼즐',en:'Sliding Puzzle',rule:'빈칸 옆 조각을 눌러 원래 그림을 완성하세요.'}];
let done=[false,false,false,false];try{const a=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(a)&&a.length===4)done=a.map(Boolean);else{const old=JSON.parse(localStorage.getItem(OLD_KEY));if(Array.isArray(old)&&old.length===4){done=old.map(Boolean);done[1]=false;localStorage.setItem(KEY,JSON.stringify(done))}}}catch{}
let active=-1,token=0;
const count=()=>done.filter(Boolean).length;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(done))}catch{}};
const $=s=>document.querySelector(s);
const render=(html,dark=false)=>{token++;app.innerHTML='<section class="screen '+(dark?'dark':'')+'">'+html+'</section>';window.scrollTo(0,0)};
const header=(back,right='')=>'<header class="top">'+(back?'<button class="back" id="back">게임 목록</button>':'<span class="mark">OUR LITTLE ARCHIVE</span>')+'<span class="label">'+right+'</span></header>';
const button=(label,id,cls='')=>'<button class="btn '+cls+'" id="'+id+'">'+label+'</button>';
const bind=(sel,fn)=>$(sel).addEventListener('click',fn);
const digits=()=>'<div class="code" aria-label="획득한 비밀번호">'+done.map((d,i)=>'<div class="digit '+(d?'done':'')+'">'+(d?GIFT_CODE[i]:'?')+'</div>').join('')+'</div>';
// All image assets are stored in images/ and configured in config.js.
const image=images.main;
const slideImage=images.puzzle;
const icons=images.memory;
function home(){active=-1;render(header(false,CONFIG.date)+'<div class="content"><img class="hero-art" src="'+image+'" alt="크리스마스 트리와 고양이가 있는 따뜻한 방"><div class="hero-copy"><span class="label">A CHRISTMAS GAME FOR YOU</span><h1 class="title-english">'+CONFIG.title+'</h1><p class="desc">'+CONFIG.intro+'</p></div></div><div class="foot">'+button(count()?'이어서 하기':'게임 시작하기','start','green')+'</div>');bind('#start',menu)}
function menu(){active=-1;render(header(false,'CHRISTMAS '+CONFIG.year)+'<div class="content topcontent"><div class="game-head"><h1>선물의 비밀번호</h1><p>게임을 하나씩 완료해 숫자를 모으세요.</p></div>'+digits()+'<div class="progress"><span>게임 진행률</span><span>'+count()+' / 4</span></div><div class="bar"><span style="width:'+count()*25+'%"></span></div><div class="game-list">'+games.map((g,i)=>'<button class="game-card" data-game="'+i+'"><img src="'+(i===1?images.pepe:icons[[0,5,1,4][i]])+'" alt=""><span><strong>'+g.name+'</strong><small>'+g.en+'</small></span><span class="status">'+(done[i]?'완료':'시작')+'</span></button>').join('')+'</div></div><div class="foot">'+button('최종 선물 열기','final','green')+'<button class="textbtn" id="reset">진행 초기화</button></div>');$('#final').disabled=count()!==4;bind('#final',final);document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>start(Number(b.dataset.game)));bind('#reset',()=>confirmReset())}
function confirmReset(){const d=$('#dialog');$('#dialog-content').innerHTML='<h2>다시 시작할까요?</h2><p>모은 비밀번호와 완료 기록이 지워집니다.</p>'+button('초기화','yes')+button('취소','no','secondary');d.showModal();bind('#yes',()=>{done.fill(false);save();d.close();menu()});bind('#no',()=>d.close())}
function gameFrame(i,body){active=i;render(header(true,'GAME 0'+(i+1)+' / 04')+'<div class="game-head"><span class="label">'+games[i].en.toUpperCase()+'</span><h1>'+games[i].name+'</h1><p>'+games[i].rule+'</p></div>'+body);bind('#back',menu)}
function complete(i){done[i]=true;save();active=-1;render(header(true,'GAME CLEAR')+'<div class="content reward"><div class="seal">✓</div><span class="label">'+games[i].en.toUpperCase()+'</span><h1>해냈습니다.</h1><p>선물 상자의 '+(i+1)+'번째 숫자</p><div class="big-number">'+GIFT_CODE[i]+'</div>'+digits()+'</div><div class="foot">'+button(count()===4?'최종 선물 확인':'다음 게임','next')+'</div>',true);bind('#back',menu);bind('#next',count()===4?final:menu)}
function final(){if(count()!==4)return menu();render(header(true,'ALL GAMES CLEARED')+'<div class="content center"><img class="last-art" src="'+images.ending+'" alt="크리스마스 선물"><span class="label">THE FINAL REWARD</span><h1>이제 선물을<br>열어도 됩니다.</h1>'+digits()+'<p>'+CONFIG.ending+'</p></div><div class="foot">'+button('게임 목록','again')+'</div>',true);bind('#back',menu);bind('#again',menu)}
function start(i){[difference,pepedoku,memory,sliding][i]()}
// GAME 01: percent-based coordinates, independent of screen size.
function difference(){
 const targets=CONFIG.differences, found=new Set();
 const picture=(label,src,id)=>'<div><div class="image-label">'+label+'</div><div class="difference-picture" id="'+id+'"><img class="puzzle-img" src="'+src+'" alt="'+label+'" draggable="false"><div class="difference-marks"></div></div></div>';
 gameFrame(0,'<div class="panel"><div class="statline"><span id="diffcount">0 / '+targets.length+' 발견</span><div class="dots" id="dots">'+targets.map(()=>'<i class="dot"></i>').join('')+'</div></div><div class="diff-pair">'+picture('A. ORIGINAL',images.differenceOriginal,'d1')+picture('B. FIND THE DIFFERENCES',images.differenceModified,'d2')+'</div></div><p class="message" id="msg" aria-live="polite">달라진 부분을 어느 그림에서든 눌러보세요.</p><button class="textbtn" id="hint">힌트 보기</button>');
 function draw(){
  ['#d1','#d2'].forEach(s=>{
   const el=$(s);
   el.querySelector('.difference-marks').innerHTML=Array.from(found,k=>{
    const t=targets[k];
    return '<i class="difference-mark" style="left:'+t.x+'%;top:'+t.y+'%;width:'+2*t.radius+'%"></i>';
   }).join('');
  });
  $('#diffcount').textContent=found.size+' / '+targets.length+' 발견';
  $('#dots').innerHTML=targets.map((_,i)=>'<i class="dot '+(found.has(i)?'found':'')+'"></i>').join('');
 }
 function tap(e){
  const r=e.currentTarget.getBoundingClientRect();
  if(!r.width||!r.height)return;
  const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
  const k=targets.findIndex((t,i)=>!found.has(i)&&Math.hypot(x-t.x,(y-t.y)*r.height/r.width)<=t.radius);
  if(k<0){$('#msg').textContent='다른 부분을 찾아보세요.';return}
  found.add(k);draw();$('#msg').textContent='찾았습니다!';
  if(found.size===targets.length)complete(0);
 }
 draw();
 $('#d1').onclick=$('#d2').onclick=tap;
 bind('#hint',()=>{const target=targets.find((_,i)=>!found.has(i));if(target)$('#msg').textContent=target.hint+'을 자세히 보세요.'});
}

// GAME 02: original region-placement puzzle.
const PEPE_REGIONS=CONFIG.pepe.regions;
const PEPE_SOLUTION=CONFIG.pepe.solution;
const PEPE_COLORS=CONFIG.pepe.colors;
const PEPE_NAMES=CONFIG.pepe.names;
function pepeConflict(a,b){
 return Math.floor(a/6)===Math.floor(b/6)||a%6===b%6||PEPE_REGIONS[a]===PEPE_REGIONS[b]||
 (Math.abs(Math.floor(a/6)-Math.floor(b/6))<=1&&Math.abs(a%6-b%6)<=1);
}
function pepedoku(){
 let board=Array(36).fill(0),history=[],errors=new Set(),hint=-1;
 gameFrame(1,'<div class="pepe-rules"><span>가로줄 · 세로줄 · 색깔 구역마다 한 마리씩</span><span>페페끼리는 대각선으로도 닿으면 안 돼요.</span></div><div class="panel pepe-panel"><div class="statline"><span>6 × 6</span><strong id="pepecount">0 / 6 마리</strong></div><div class="pepe-board" id="pepeboard" role="group" aria-label="페페도쿠 보드"></div><p class="pepe-help">칸을 누르면 페페가 놓입니다. 다시 누르면 사라집니다.</p></div><div class="pepe-actions"><button class="compact" id="undopepe">되돌리기</button>'+(CONFIG.pepe.showHint?'<button class="compact" id="hintpepe">힌트 보기</button>':'')+'<button class="compact" id="clearpepe">다시 하기</button></div><p class="message" id="msg" aria-live="polite">어느 구역부터 풀 수 있을까요?</p>');
 function draw(){
  const n=board.filter(x=>x===1).length;
  $('#pepecount').textContent=n+' / 6 마리';
  $('#pepeboard').innerHTML=board.map((v,i)=>{
   const r=Math.floor(i/6),c=i%6,g=PEPE_REGIONS[i];
   const cls=['pepe-cell',errors.has(i)?'pepe-error':'',hint===i?'pepe-hint':''].join(' ');
   const mark=v===1?'<span class="pepe-avatar"><img src="'+images.pepe+'" alt=""></span>':'';
   return '<button class="'+cls+'" style="--region:'+PEPE_COLORS[g]+'" data-pcell="'+i+'" aria-pressed="'+Boolean(v)+'" aria-label="'+(r+1)+'행 '+(c+1)+'열, '+PEPE_NAMES[g]+' 구역, '+(v===1?'페페':'빈칸')+'">'+mark+'</button>';
  }).join('');
  document.querySelectorAll('[data-pcell]').forEach(b=>b.onclick=()=>put(Number(b.dataset.pcell)));
  $('#undopepe').disabled=!history.length;
 }
 function validate(){
  const placed=board.flatMap((x,i)=>x===1?[i]:[]);errors=new Set();
  placed.forEach((a,j)=>placed.slice(j+1).forEach(b=>{if(pepeConflict(a,b)){errors.add(a);errors.add(b)}}));
  if(errors.size)$('#msg').textContent='규칙에 맞지 않는 페페의 위치를 확인해주세요.';
  else if(placed.length===6){complete(1);return true}
  else $('#msg').textContent=placed.length?'남은 페페의 자리를 찾아보세요.':'어느 구역부터 풀 수 있을까요?';
  return false;
 }
 function put(i){
  history.push(board.slice());board[i]=board[i]?0:1;hint=-1;
  if(!validate())draw();
 }
 bind('#undopepe',()=>{if(!history.length)return;board=history.pop();hint=-1;if(!validate())draw()});
 bind('#clearpepe',()=>{history=[];board.fill(0);hint=-1;validate();draw()});
 if(CONFIG.pepe.showHint)bind('#hintpepe',()=>{
  const wrong=board.findIndex((v,i)=>v===1&&!PEPE_SOLUTION.includes(i));
  if(wrong>=0){hint=wrong;$('#msg').textContent='초록색 테두리 칸의 페페를 다시 생각해 보세요.'}
  else {hint=PEPE_SOLUTION.find(i=>board[i]!==1)??-1;$('#msg').textContent=hint>=0?'초록색 테두리 칸에 페페를 놓을 수 있어요.':'모든 페페를 찾아냈어요.'}
  draw();
 });
 draw();
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function memory(){const cards=shuffle([...Array(6).keys(),...Array(6).keys()]),matched=new Set();let open=[],moves=0,busy=false;
 gameFrame(2,'<div class="panel"><div class="statline"><span id="pairs">0 / 6 쌍</span><span id="moves">0회 시도</span></div><div class="memory" id="cards"></div></div><p class="message" id="msg" aria-live="polite">같은 그림의 위치를 기억하세요.</p>');
 const current=token;
 function draw(){$('#pairs').textContent=matched.size/2+' / 6 쌍';$('#moves').textContent=moves+'회 시도';$('#cards').innerHTML=cards.map((n,i)=>{let visible=open.includes(i)||matched.has(i);return '<button data-card="'+i+'" '+(matched.has(i)?'disabled':'')+' class="'+(visible?'flipped ':'')+(matched.has(i)?'matched':'')+'" aria-label="카드 '+(i+1)+(visible?' 공개':'')+'">'+(visible?'<img src="'+icons[n]+'" alt="그림 '+(n+1)+'">':'✳')+'</button>'}).join('');document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>flip(Number(b.dataset.card)))}
 function flip(i){if(busy||open.includes(i)||matched.has(i))return;open.push(i);draw();if(open.length===2){moves++;busy=true;let [a,b]=open;if(cards[a]===cards[b]){matched.add(a);matched.add(b);open=[];busy=false;draw();$('#msg').textContent='정답입니다!';if(matched.size===12)complete(2)}else {$('#msg').textContent='다시 기억해 보세요.';draw();setTimeout(()=>{if(token!==current)return;open=[];busy=false;draw()},850)}}}
 draw()
}
function sliding(){const goal=[0,1,2,3,4,5,6,7,8];let board=goal.slice(),blank=8,moves=0;
 const neighbors=i=>[i-3,i+3,...(i%3?[i-1]:[]),...(i%3<2?[i+1]:[])].filter(j=>j>=0&&j<9);
 let prev=-1;for(let i=0;i<30;i++){let ns=neighbors(blank).filter(j=>j!==prev),j=ns[Math.floor(Math.random()*ns.length)];[board[blank],board[j]]=[board[j],board[blank]];prev=blank;blank=j}if(board.every((n,i)=>n===i)){let j=neighbors(blank)[0];[board[blank],board[j]]=[board[j],board[blank]];blank=j}
 gameFrame(3,'<div class="panel"><div class="statline"><span>3 × 3</span><span id="moves">0번 이동</span></div><div class="slide" id="slide"></div></div><div class="preview-row"><img src="'+slideImage+'" alt="완성된 그림 참고"><p>완성 그림을 참고해<br>조각을 옮겨보세요.</p></div><p class="message" aria-live="polite" id="msg"></p><button class="textbtn" id="shuffle">새로 섞기</button>');
 function draw(){$('#moves').textContent=moves+'번 이동';$('#slide').innerHTML=board.map((n,i)=>n===8?'<button class="blank" disabled aria-label="빈칸"></button>':'<button data-tile="'+i+'" style="background-image:url(&quot;'+slideImage+'&quot;);background-position:'+(n%3*50)+'% '+Math.floor(n/3)*50+'%" aria-label="그림 조각 '+(n+1)+'"></button>').join('');document.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>move(Number(b.dataset.tile)))}
 function move(i){if(!neighbors(blank).includes(i)){$('#msg').textContent='빈칸과 맞닿은 조각만 이동할 수 있어요.';return}[board[i],board[blank]]=[board[blank],board[i]];blank=i;moves++;$('#msg').textContent='';draw();if(board.every((n,i)=>n===i))complete(3)}
 draw();bind('#shuffle',sliding)
}
home();
