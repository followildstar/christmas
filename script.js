'use strict';
const GIFT_CODE = CONFIG.giftCode;
const images = CONFIG.images;
const OLD_KEY='christmas-code-2026-v1';
const PRIOR_KEY='christmas-code-2026-v2';
const KEY='christmas-code-2026-v3-'+images.memory.length;
const app=document.querySelector('#app');
const games=[{name:'틀린 그림 찾기',en:'Spot the Difference',rule:'두 그림에서 다른 부분 '+CONFIG.differences.length+'개를 찾으세요.'},{name:'페페도쿠',en:'Pepe’s Puzzle',rule:'페페자리찾기'},{name:'기억력 카드',en:'Memory Match',rule:'카드를 두 장씩 뒤집어 같은 그림 '+images.memory.length+'쌍을 찾아줘!.'},{name:'슬라이딩 퍼즐',en:'Sliding Puzzle',rule:'빈칸 옆 조각을 눌러 원래 그림을 완성시키면 돼'}];
let done=[false,false,false,false];try{const a=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(a)&&a.length===4)done=a.map(Boolean);else{const prior=JSON.parse(localStorage.getItem(PRIOR_KEY));const old=JSON.parse(localStorage.getItem(OLD_KEY));if(Array.isArray(prior)&&prior.length===4){done=prior.map(Boolean);done[2]=false;localStorage.setItem(KEY,JSON.stringify(done))}else if(Array.isArray(old)&&old.length===4){done=old.map(Boolean);done[1]=false;done[2]=false;localStorage.setItem(KEY,JSON.stringify(done))}}}catch{}
const COLOR_KEY = KEY + '-colors';

let giftSelection = [-1, -1];

try {
  const saved = JSON.parse(localStorage.getItem(COLOR_KEY));

  if (Array.isArray(saved) && saved.length === 2) {
    giftSelection = saved;
  }
} catch {}

const hasGiftColors = () =>
  giftSelection.every((n, i) =>
    Number.isInteger(n) &&
    n >= 0 &&
    n < CONFIG.giftColors[i].length
  );

if (!hasGiftColors()) {
  giftSelection = [-1, -1];
  done[3] = false;
}
let active=-1,token=0;
const count=()=>done.filter(Boolean).length;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(done));
    localStorage.setItem(COLOR_KEY, JSON.stringify(giftSelection));
  } catch {}
};
const $=s=>document.querySelector(s);
const render=(html,dark=false)=>{token++;app.innerHTML='<section class="screen '+(dark?'dark':'')+'">'+html+'</section>';window.scrollTo(0,0)};
const header=(back,right='')=>'<header class="top">'+(back?'<button class="back" id="back"> ← 게임 목록</button>':'<a href="./index.html" class="mark">Prsent game</a>')+'<span class="label">'+right+'</span></header>';;
const button=(label,id,cls='')=>'<button class="btn '+cls+'" id="'+id+'">'+label+'</button>';
const bind=(sel,fn)=>$(sel).addEventListener('click',fn);
const digits = () => {
  const numbers = done.slice(0, 3).map((d, i) =>
    '<div class="digit ' + (d ? 'done' : '') + '">' +
    (d ? GIFT_CODE[i] : '?') +
    '</div>'
  ).join('');

  const colors = CONFIG.giftColors.map((group, i) => {
    const c = done[3] ? group[giftSelection[i]] : null;

    return '<div class="gift-result">' +
      '<span class="gift-swatch" style="background:' +
      (c ? c.color : '#f5f5f5') + '"></span>' +
      '<span>' + (c ? c.name : '?') + '</span>' +
      '</div>';
  }).join('');

  return '<div class="code">' + numbers + colors + '</div>';
};
const image=images.main;
const slideImage=images.puzzle;
const icons=images.memory;
const preloadedImages = icons.map(src => {
  const img = new Image();
  img.src = src;
  return img;
});
function home(){active=-1;render(header(false,CONFIG.date)+'<div class="content"><img class="hero-art" src="'+image+'" alt="크리스마스 트리와 고양이가 있는 따뜻한 방"><div class="hero-copy"><span class="label">A CHRISTMAS GAME FOR YOU</span><h1 class="title-english">'+CONFIG.title+'</h1><p class="desc">'+CONFIG.intro+'</p></div></div><div class="foot">'+button(count()?'이어서 하기':'게임 시작하기','start','green')+'</div>');bind('#start',menu)}
function menu(){active=-1;render(header(false,'CHRISTMAS '+CONFIG.year)+'<div class="content topcontent"><div class="game-head"><h1>PASSWORD</h1><p>게임을 하나씩 완료해 숫자를 모으면 돼.</p></div>'+digits()+'<div class="progress"><span>게임 진행률</span><span>'+count()+' / 4</span></div><div class="bar"><span style="width:'+count()*25+'%"></span></div><div class="game-list">'+games.map((g,i)=>'<button class="game-card '+(done[i]?'completed':'')+'" data-game="'+i+'"><img src="'+(i===1?images.pepe:(icons[[0,1,2,3][i]]||images.main))+'" alt=""><span><strong>'+g.name+'</strong><small>'+g.en+'</small></span><span class="status">'+(done[i]?'완료':'시작')+'</span></button>').join('')+'</div></div><div class="foot">'+button('최종 번호 확인','final','green')+'<button class="textbtn" id="reset">진행 초기화</button></div>');$('#final').disabled=count()!==4;bind('#final',final);document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>start(Number(b.dataset.game)));bind('#reset',()=>confirmReset())}
function confirmReset(){const d=$('#dialog');$('#dialog-content').innerHTML='<h2>다시 시작할까요?</h2><p>모은 비밀번호와 완료 기록이 지워집니다.</p>'+button('초기화','yes')+button('취소','no','secondary');d.showModal();bind('#yes',()=>{done.fill(false);
giftSelection = [-1, -1];
save();d.close();menu()});bind('#no',()=>d.close())}
function gameFrame(i,body){active=i;render(header(true,'GAME 0'+(i+1)+' / 04')+'<div class="game-head"><span class="label">'+games[i].en.toUpperCase()+'</span><h1>'+games[i].name+'</h1><p>'+games[i].rule+'</p></div>'+body);bind('#back',menu)}
function complete(i) {

  // GAME 04 완료 시 컬러 선택 팝업 호출
  if (i === 3) {
    chooseGiftColors();
    return;
  }

  // GAME 01~03 완료 시 비밀번호 표시
  done[i] = true;
  save();
  active = -1;

  render(
    header(true, 'GAME CLEAR') +
    '<div class="content reward">' +
      '<div class="seal">✓</div>' +
      '<span class="label">' + games[i].en.toUpperCase() + '</span>' +
      '<h1>해냈습니다.</h1>' +
      '<p>선물 상자의 ' + (i + 1) + '번째 숫자</p>' +
      '<div class="big-number">' + GIFT_CODE[i] + '</div>' +
      digits() +
    '</div>' +
    '<div class="foot">' +
      button(count() === 4 ? '최종 선물 확인' : '다음 게임', 'next') +
    '</div>', true
  );

  bind('#back', menu);
  bind('#next', count() === 4 ? final : menu);
}


// GAME 04 컬러 선택 팝업
function chooseGiftColors() {
  const d = $('#dialog');
  const selected = [...giftSelection];

  const rows = CONFIG.giftColors.map((group, i) =>
    '<div class="gift-group">' +
      '<p>' + (i === 0 ? '첫 번째 컬러' : '두 번째 컬러') + '</p>' +
      '<div class="gift-options" style="--cols:' + group.length + '">' +
        group.map((c, j) =>
          '<button class="gift-color" data-group="' + i +
          '" data-color="' + j + '" aria-pressed="false">' +
          '<span class="gift-swatch" style="background:' + c.color + '"></span>' +
          '<span>' + c.name + '</span>' +
          '</button>'
        ).join('') +
      '</div>' +
    '</div>'
  ).join('');

  $('#dialog-content').innerHTML =
    '<span class="label">GAME CLEAR</span>' +
    '<h2>Choose your colors.</h2>' +
    '<p>오... 어려웠을 텐데! 풀었네ㅎ 첫번째와 두번째, 컬러를 선택해줘! </p>' +
    rows +
    button('선택 완료', 'gift-confirm', 'green');

  function update() {
    document.querySelectorAll('.gift-color').forEach(b => {
      const isSelected =
        selected[Number(b.dataset.group)] === Number(b.dataset.color);

      b.classList.toggle('selected', isSelected);
      b.setAttribute('aria-pressed', isSelected);
    });

    $('#gift-confirm').disabled = selected.some(n => n < 0);
  }

  document.querySelectorAll('.gift-color').forEach(b => {
    b.onclick = () => {
      selected[Number(b.dataset.group)] = Number(b.dataset.color);
      update();
    };
  });

  bind('#gift-confirm', () => {
    giftSelection = [...selected];
    done[3] = true;
    save();

    d.oncancel = null;
    d.close();

    count() === 4 ? final() : menu();
  });

  update();

  d.oncancel = e => e.preventDefault();
  d.showModal();
}
function final(){if(count()!==4)return menu();render(header(true,'ALL GAMES CLEARED')+'<div class="content center"><img class="last-art" src="'+images.ending+'" alt="크리스마스 선물"><span class="label">THE FINAL REWARD</span><h1>이제 선물을<br>열어도 됩니다.</h1>'+digits()+'<p>'+CONFIG.ending+'</p></div><div class="foot">'+button('게임 목록','again')+'</div>',true);bind('#back',menu);bind('#again',menu)}
function start(i) {
  [difference, pepedoku, memory, sliding][i]();

  if (done[i]) {
    $('.screen').classList.add('review');
  }
}
// GAME 01: percent-based coordinates, independent of screen size.
function difference(){
 const targets = CONFIG.differences;  const found = new Set(   done[0] ? targets.map((_, i) => i) : [] );
 const picture=(label,src,id)=>'<div><div class="image-label">'+label+'</div><div class="difference-picture" id="'+id+'"><img class="puzzle-img" src="'+src+'" alt="'+label+'" draggable="false"><div class="difference-marks"></div></div></div>';
 gameFrame(0,'<div class="panel"><div class="statline"><span id="diffcount">0 / '+targets.length+' 발견</span><div class="dots" id="dots">'+targets.map(()=>'<i class="dot"></i>').join('')+'</div></div><div class="diff-pair">'+picture('A. ORIGINAL',images.differenceOriginal,'d1')+picture('B. FIND THE DIFFERENCES',images.differenceModified,'d2')+'</div></div><p class="message" id="msg" aria-live="polite">익숙한 사진이지? 다른 그림은 어디일까?</p>');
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
  if(k<0){$('#msg').textContent='다른 부분을 찾아봐! .';return}
  found.add(k);draw();$('#msg').textContent='굳!!!';
  if(found.size===targets.length)complete(0);
 }
 draw();  if (done[0]) {   $('#msg').textContent = 'Gooood Job J!'; } else {   $('#d1').onclick = $('#d2').onclick = tap; }
}

// GAME 02: original region-placement puzzle.
const PEPE_REGIONS=CONFIG.pepe.regions;
const PEPE_COLORS=CONFIG.pepe.colors;
const PEPE_NAMES=CONFIG.pepe.names;
function pepeConflict(a,b){
 return Math.floor(a/6)===Math.floor(b/6)||a%6===b%6||PEPE_REGIONS[a]===PEPE_REGIONS[b]||
 (Math.abs(Math.floor(a/6)-Math.floor(b/6))<=1&&Math.abs(a%6-b%6)<=1);
}
function pepedoku(){
 let board = Array(36).fill(0),     history = [],     errors = new Set();  if (done[1]) {   [2, 11, 13, 21, 24, 34].forEach(i => {     board[i] = 1;   }); }
 gameFrame(1,'<div class="pepe-rules"><span>가로줄 · 세로줄 · 색깔 구역마다 한 마리씩! </span><span> 규칙은 이미 알고 있지?</span></div><div class="panel pepe-panel"><div class="statline"><span>6 × 6</span><strong id="pepecount">0 / 6 마리</strong></div><div class="pepe-board" id="pepeboard" role="group" aria-label="페페도쿠 보드"></div><p class="pepe-help">칸을 선택하면 페페가 놓이고, 한번 더 누르면 없어져!</p></div><div class="pepe-actions"><button class="compact" id="undopepe">되돌리기</button><button class="compact" id="clearpepe">다시 하기</button></div><p class="message" id="msg" aria-live="polite"X표시 같은거 필요 없을거 같아서, 특별히 뺐어요~ </p>');
 function draw(){
  const n=board.filter(x=>x===1).length;
  $('#pepecount').textContent=n+' / 6 마리';
  $('#pepeboard').innerHTML=board.map((v,i)=>{
   const r=Math.floor(i/6),c=i%6,g=PEPE_REGIONS[i];
   const cls=['pepe-cell',errors.has(i)?'pepe-error':''].join(' ');
   const mark=v===1?'<span class="pepe-avatar"><img src="'+images.pepe+'" alt=""></span>':'';
   return '<button class="'+cls+'" style="--region:'+PEPE_COLORS[g]+'" data-pcell="'+i+'" aria-pressed="'+Boolean(v)+'" aria-label="'+(r+1)+'행 '+(c+1)+'열, '+PEPE_NAMES[g]+' 구역, '+(v===1?'페페':'빈칸')+'">'+mark+'</button>';
  }).join('');
  document.querySelectorAll('[data-pcell]').forEach(b=>b.onclick=()=>put(Number(b.dataset.pcell)));
  $('#undopepe').disabled=!history.length;
 }
 
 function validate(){
  const placed=board.flatMap((x,i)=>x===1?[i]:[]);errors=new Set();
  placed.forEach((a,j)=>placed.slice(j+1).forEach(b=>{if(pepeConflict(a,b)){errors.add(a);errors.add(b)}}));
  if(errors.size)$('#msg').textContent='페페 위치 거기 맞아?';
  else if(placed.length===6){complete(1);return true}
  else $('#msg').textContent=placed.length?'남은 페페 자리를 찾아줘.':'너무 쉽지요?^^ ';
  return false;
 }
 function put(i){
  history.push(board.slice());board[i]=board[i]?0:1;
  if(!validate())draw();
 }
 bind('#undopepe',()=>{if(!history.length)return;board=history.pop();if(!validate())draw()});
 bind('#clearpepe',()=>{history=[];board.fill(0);validate();draw()});
draw();

if (done[1]) {
  document.querySelectorAll('[data-pcell]').forEach(b => {
    b.disabled = true;
  });

  $('#undopepe').disabled = true;
  $('#clearpepe').disabled = true;
  $('#msg').textContent = '모든 페페의 자리를 찾았습니다.';
}
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function memory(){
 const pairCount=icons.length;
 if(!pairCount){gameFrame(2,'<p class="message">config.js의 images.memory에 이미지 경로를 추가해주세요.</p>');return}
 const columns=pairCount<=2?pairCount*2:pairCount<=8?4:pairCount<=15?5:6;
 const ids=Array.from({length:pairCount},(_,i)=>i);
const cards = shuffle([...ids, ...ids]);

const matched = new Set(
  done[2] ? cards.map((_, i) => i) : []
);
  let open=[],moves=0,busy=false;
 gameFrame(2,'<div class="panel"><div class="statline"><span id="pairs">0 / '+pairCount+' 쌍</span><span id="moves">0회 시도</span></div><div class="memory" id="cards" style="--memory-columns:'+columns+'"></div></div><p class="message" id="msg" aria-live="polite">여러가지 이미지들이 섞여 있어. 잘 기억해 보고 선택해 봐요~</p>');
 const current=token;
 function draw(){$('#pairs').textContent=matched.size/2+' / '+pairCount+' 쌍';$('#moves').textContent=moves+'회 시도';$('#cards').innerHTML=cards.map((n,i)=>{let visible=open.includes(i)||matched.has(i);return '<button data-card="'+i+'" '+(matched.has(i)?'disabled':'')+' class="'+(visible?'flipped ':'')+(matched.has(i)?'matched':'')+'" aria-label="카드 '+(i+1)+(visible?' 공개':'')+'">'+(visible?'<img src="'+icons[n]+'" alt="그림 '+(n+1)+'">':'+')+'</button>'}).join('');document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>flip(Number(b.dataset.card)))}
 function flip(i){if(busy||open.includes(i)||matched.has(i))return;open.push(i);draw();if(open.length===2){moves++;busy=true;let [a,b]=open;if(cards[a]===cards[b]){matched.add(a);matched.add(b);open=[];busy=false;draw();$('#msg').textContent='정답!!';if(matched.size===cards.length)complete(2)}else {$('#msg').textContent='다시 기억해 보셔.';draw();setTimeout(()=>{if(token!==current)return;open=[];busy=false;draw()},300)}}}
 draw();
  if (done[2]) {
  $('#msg').textContent = '모두 다 찾았어! 스고이!';
}
}

function sliding(){const goal=[0,1,2,3,4,5,6,7,8];let board=goal.slice(),blank=8,moves=0;
 const neighbors=i=>[i-3,i+3,...(i%3?[i-1]:[]),...(i%3<2?[i+1]:[])].filter(j=>j>=0&&j<9);
 let prev=-1;for(let i=0;i<30;i++){let ns=neighbors(blank).filter(j=>j!==prev),j=ns[Math.floor(Math.random()*ns.length)];[board[blank],board[j]]=[board[j],board[blank]];prev=blank;blank=j}if(board.every((n,i)=>n===i)){let j=neighbors(blank)[0];[board[blank],board[j]]=[board[j],board[blank]];blank=j}
                   if (done[3]) {
    board = goal.slice();
    blank = 8;
  }
 gameFrame(3,'<div class="panel"><div class="statline"><span>3 × 3</span><span id="moves">0번 이동</span></div><div class="slide" id="slide"></div></div><div class="preview-row"><img src="'+slideImage+'" alt="완성된 그림 참고"><p>완성 그림을 참고해<br>조각을 옮겨줘!</p></div><p class="message" aria-live="polite" id="msg"></p><button class="textbtn" id="shuffle">새로 섞기</button>');
 function draw(){$('#moves').textContent=moves+'번 이동';$('#slide').innerHTML=board.map((n,i)=>(n===8 && !done[3])?'<button class="blank" disabled aria-label="빈칸"></button>':'<button data-tile="'+i+'" style="background-image:url(&quot;'+slideImage+'&quot;);background-position:'+(n%3*50)+'% '+Math.floor(n/3)*50+'%" aria-label="그림 조각 '+(n+1)+'"></button>').join('');document.querySelectorAll('[data-tile]').forEach(b=>b.onclick=()=>move(Number(b.dataset.tile)))}
 function move(i){if(!neighbors(blank).includes(i)){$('#msg').textContent='빈칸과 맞닿은 조각만 이동 가능해.';return}[board[i],board[blank]]=[board[blank],board[i]];blank=i;moves++;$('#msg').textContent='';draw();if(board.every((n,i)=>n===i))complete(3)}
 draw();  if (done[3]) {   document.querySelectorAll('#slide button').forEach(b => {     b.disabled = true;   });    $('#shuffle').disabled = true;   $('#msg').textContent = '퍼즐을 완성했습니다.'; } else {   bind('#shuffle', sliding); }
}
home();
