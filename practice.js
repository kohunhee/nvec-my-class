/* 메인교재 미션 안에 교재 음원 고르기 + 듣기와 녹음 동시 진행 */
(function(){
  const pad=n=>String(n).padStart(2,'0');
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1));
  const tracks=(n,w)=>seq(n,i=>[(w||'Track')+' '+i,'t'+pad(i)+'.mp3']);
  const MM=['Reading','Picture Description','Solution · Opinion'],MF=['reading','picture','opinion'];
  const CATALOG={
    /* 아이들: 메인교재 3번 녹음 */
    '메인교재 20번 녹음':[
      ...[1,2,3].map(k=>({name:'Super Easy Reading '+k,dir:'audio/ser-'+k+'/',items:tracks(49)})),
      ...[1,2,3,4].map(k=>({name:'Very Easy Reading '+k,dir:'audio/ver-'+k+'/',items:tracks(49)})),
      ...[1,2,3].map(k=>({name:'School Subject Reading '+k,dir:'audio/ssr-'+k+'/',items:tracks(16)})),
      ...[1,2,3].map(k=>({name:'Reading Shelf '+k,dir:'audio/rs-'+k+'/',items:tracks(40)})),
      {name:'Talking Time 1',dir:'audio/tt-1/',items:[["Unit 1 · Student Book 1","t01.mp3"],["Unit 1 · Student Book 2","t02.mp3"],["Unit 1 · Student Book 3","t03.mp3"],["Unit 1 · Student Book 4","t04.mp3"],["Unit 1 · Student Book 5","t05.mp3"],["Unit 1 · Workbook 1","t06.mp3"],["Unit 2 · Student Book 1","t07.mp3"],["Unit 2 · Student Book 2","t08.mp3"],["Unit 2 · Student Book 3","t09.mp3"],["Unit 2 · Student Book 4","t10.mp3"],["Unit 2 · Student Book 5","t11.mp3"],["Unit 2 · Workbook 1","t12.mp3"],["Unit 3 · Student Book 1","t13.mp3"],["Unit 3 · Student Book 2","t14.mp3"],["Unit 3 · Student Book 3","t15.mp3"],["Unit 3 · Student Book 4","t16.mp3"],["Unit 3 · Student Book 5","t17.mp3"],["Unit 3 · Workbook 1","t18.mp3"],["Unit 4 · Student Book 1","t19.mp3"],["Unit 4 · Student Book 2","t20.mp3"],["Unit 4 · Student Book 3","t21.mp3"],["Unit 4 · Student Book 4","t22.mp3"],["Unit 4 · Student Book 5","t23.mp3"],["Unit 4 · Workbook 1","t24.mp3"],["Unit 5 · Student Book 1","t25.mp3"],["Unit 5 · Student Book 2","t26.mp3"],["Unit 5 · Student Book 3","t27.mp3"],["Unit 5 · Student Book 4","t28.mp3"],["Unit 5 · Student Book 5","t29.mp3"],["Unit 5 · Workbook 1","t30.mp3"],["Unit 6 · Student Book 1","t31.mp3"],["Unit 6 · Student Book 2","t32.mp3"],["Unit 6 · Student Book 3","t33.mp3"],["Unit 6 · Student Book 4","t34.mp3"],["Unit 6 · Student Book 5","t35.mp3"],["Unit 6 · Workbook 1","t36.mp3"],["Unit 7 · Student Book 1","t37.mp3"],["Unit 7 · Student Book 2","t38.mp3"],["Unit 7 · Student Book 3","t39.mp3"],["Unit 7 · Student Book 4","t40.mp3"],["Unit 7 · Student Book 5","t41.mp3"],["Unit 7 · Workbook 1","t42.mp3"],["Unit 8 · Student Book 1","t43.mp3"],["Unit 8 · Student Book 2","t44.mp3"],["Unit 8 · Student Book 3","t45.mp3"],["Unit 8 · Student Book 4","t46.mp3"],["Unit 8 · Student Book 5","t47.mp3"],["Unit 8 · Workbook 1","t48.mp3"],["Unit 9 · Student Book 1","t49.mp3"],["Unit 9 · Student Book 2","t50.mp3"],["Unit 9 · Student Book 3","t51.mp3"],["Unit 9 · Student Book 4","t52.mp3"],["Unit 9 · Student Book 5","t53.mp3"],["Unit 9 · Workbook 1","t54.mp3"],["Unit 10 · Student Book 1","t55.mp3"],["Unit 10 · Student Book 2","t56.mp3"],["Unit 10 · Student Book 3","t57.mp3"],["Unit 10 · Student Book 4","t58.mp3"],["Unit 10 · Student Book 5","t59.mp3"],["Unit 10 · Workbook 1","t60.mp3"],["Unit 11 · Student Book 1","t61.mp3"],["Unit 11 · Student Book 2","t62.mp3"],["Unit 11 · Student Book 3","t63.mp3"],["Unit 11 · Student Book 4","t64.mp3"],["Unit 11 · Student Book 5","t65.mp3"],["Unit 11 · Workbook 1","t66.mp3"],["Unit 12 · Student Book 1","t67.mp3"],["Unit 12 · Student Book 2","t68.mp3"],["Unit 12 · Student Book 3","t69.mp3"],["Unit 12 · Student Book 4","t70.mp3"],["Unit 12 · Student Book 5","t71.mp3"],["Unit 12 · Workbook 1","t72.mp3"],["Ending · Workbook 1","t73.mp3"]]},
      {name:'Talking Time 2',dir:'audio/tt-2/',items:[["Unit 1 · Student Book 1","t01.mp3"],["Unit 1 · Student Book 2","t02.mp3"],["Unit 1 · Student Book 3","t03.mp3"],["Unit 1 · Student Book 4","t04.mp3"],["Unit 1 · Student Book 5","t05.mp3"],["Unit 1 · Workbook 1","t06.mp3"],["Unit 2 · Student Book 1","t07.mp3"],["Unit 2 · Student Book 2","t08.mp3"],["Unit 2 · Student Book 3","t09.mp3"],["Unit 2 · Student Book 4","t10.mp3"],["Unit 2 · Student Book 5","t11.mp3"],["Unit 2 · Workbook 1","t12.mp3"],["Unit 3 · Student Book 1","t13.mp3"],["Unit 3 · Student Book 2","t14.mp3"],["Unit 3 · Student Book 3","t15.mp3"],["Unit 3 · Student Book 4","t16.mp3"],["Unit 3 · Student Book 5","t17.mp3"],["Unit 3 · Workbook 1","t18.mp3"],["Unit 4 · Student Book 1","t19.mp3"],["Unit 4 · Student Book 2","t20.mp3"],["Unit 4 · Student Book 3","t21.mp3"],["Unit 4 · Student Book 4","t22.mp3"],["Unit 4 · Student Book 5","t23.mp3"],["Unit 4 · Workbook 1","t24.mp3"],["Unit 5 · Student Book 1","t25.mp3"],["Unit 5 · Student Book 2","t26.mp3"],["Unit 5 · Student Book 3","t27.mp3"],["Unit 5 · Student Book 4","t28.mp3"],["Unit 5 · Student Book 5","t29.mp3"],["Unit 5 · Workbook 1","t30.mp3"],["Unit 6 · Student Book 1","t31.mp3"],["Unit 6 · Student Book 2","t32.mp3"],["Unit 6 · Student Book 3","t33.mp3"],["Unit 6 · Student Book 4","t34.mp3"],["Unit 6 · Student Book 5","t35.mp3"],["Unit 6 · Workbook 1","t36.mp3"],["Unit 7 · Student Book 1","t37.mp3"],["Unit 7 · Student Book 2","t38.mp3"],["Unit 7 · Student Book 3","t39.mp3"],["Unit 7 · Student Book 4","t40.mp3"],["Unit 7 · Student Book 5","t41.mp3"],["Unit 7 · Workbook 1","t42.mp3"],["Unit 8 · Student Book 1","t43.mp3"],["Unit 8 · Student Book 2","t44.mp3"],["Unit 8 · Student Book 3","t45.mp3"],["Unit 8 · Student Book 4","t46.mp3"],["Unit 8 · Student Book 5","t47.mp3"],["Unit 8 · Workbook 1","t48.mp3"],["Unit 9 · Student Book 1","t49.mp3"],["Unit 9 · Student Book 2","t50.mp3"],["Unit 9 · Student Book 3","t51.mp3"],["Unit 9 · Student Book 4","t52.mp3"],["Unit 9 · Student Book 5","t53.mp3"],["Unit 9 · Workbook 1","t54.mp3"],["Unit 10 · Student Book 1","t55.mp3"],["Unit 10 · Student Book 2","t56.mp3"],["Unit 10 · Student Book 3","t57.mp3"],["Unit 10 · Student Book 4","t58.mp3"],["Unit 10 · Student Book 5","t59.mp3"],["Unit 10 · Workbook 1","t60.mp3"],["Unit 11 · Student Book 1","t61.mp3"],["Unit 11 · Student Book 2","t62.mp3"],["Unit 11 · Student Book 3","t63.mp3"],["Unit 11 · Student Book 4","t64.mp3"],["Unit 11 · Student Book 5","t65.mp3"],["Unit 11 · Workbook 1","t66.mp3"],["Unit 12 · Student Book 1","t67.mp3"],["Unit 12 · Student Book 2","t68.mp3"],["Unit 12 · Student Book 3","t69.mp3"],["Unit 12 · Student Book 4","t70.mp3"],["Unit 12 · Student Book 5","t71.mp3"],["Unit 12 · Workbook 1","t72.mp3"]]},
      {name:'Talking Time 3',dir:'audio/tt-3/',items:[["Unit 1 · Student Book 1","t01.mp3"],["Unit 1 · Student Book 2","t02.mp3"],["Unit 1 · Student Book 3","t03.mp3"],["Unit 1 · Student Book 4","t04.mp3"],["Unit 1 · Student Book 5","t05.mp3"],["Unit 1 · Workbook 1","t06.mp3"],["Unit 2 · Student Book 1","t07.mp3"],["Unit 2 · Student Book 2","t08.mp3"],["Unit 2 · Student Book 3","t09.mp3"],["Unit 2 · Student Book 4","t10.mp3"],["Unit 2 · Student Book 5","t11.mp3"],["Unit 2 · Workbook 1","t12.mp3"],["Unit 3 · Student Book 1","t13.mp3"],["Unit 3 · Student Book 2","t14.mp3"],["Unit 3 · Student Book 3","t15.mp3"],["Unit 3 · Student Book 4","t16.mp3"],["Unit 3 · Student Book 5","t17.mp3"],["Unit 3 · Workbook 1","t18.mp3"],["Unit 4 · Student Book 1","t19.mp3"],["Unit 4 · Student Book 2","t20.mp3"],["Unit 4 · Student Book 3","t21.mp3"],["Unit 4 · Student Book 4","t22.mp3"],["Unit 4 · Student Book 5","t23.mp3"],["Unit 4 · Workbook 1","t24.mp3"],["Unit 5 · Student Book 1","t25.mp3"],["Unit 5 · Student Book 2","t26.mp3"],["Unit 5 · Student Book 3","t27.mp3"],["Unit 5 · Student Book 4","t28.mp3"],["Unit 5 · Student Book 5","t29.mp3"],["Unit 5 · Workbook 1","t30.mp3"],["Unit 6 · Student Book 1","t31.mp3"],["Unit 6 · Student Book 2","t32.mp3"],["Unit 6 · Student Book 3","t33.mp3"],["Unit 6 · Student Book 4","t34.mp3"],["Unit 6 · Student Book 5","t35.mp3"],["Unit 6 · Workbook 1","t36.mp3"],["Unit 7 · Student Book 1","t37.mp3"],["Unit 7 · Student Book 2","t38.mp3"],["Unit 7 · Student Book 3","t39.mp3"],["Unit 7 · Student Book 4","t40.mp3"],["Unit 7 · Student Book 5","t41.mp3"],["Unit 7 · Workbook 1","t42.mp3"],["Unit 8 · Student Book 1","t43.mp3"],["Unit 8 · Student Book 2","t44.mp3"],["Unit 8 · Student Book 3","t45.mp3"],["Unit 8 · Student Book 4","t46.mp3"],["Unit 8 · Student Book 5","t47.mp3"],["Unit 8 · Workbook 1","t48.mp3"],["Unit 9 · Student Book 1","t49.mp3"],["Unit 9 · Student Book 2","t50.mp3"],["Unit 9 · Student Book 3","t51.mp3"],["Unit 9 · Student Book 4","t52.mp3"],["Unit 9 · Student Book 5","t53.mp3"],["Unit 9 · Workbook 1","t54.mp3"],["Unit 10 · Student Book 1","t55.mp3"],["Unit 10 · Student Book 2","t56.mp3"],["Unit 10 · Student Book 3","t57.mp3"],["Unit 10 · Student Book 4","t58.mp3"],["Unit 10 · Student Book 5","t59.mp3"],["Unit 10 · Workbook 1","t60.mp3"],["Unit 11 · Student Book 1","t61.mp3"],["Unit 11 · Student Book 2","t62.mp3"],["Unit 11 · Student Book 3","t63.mp3"],["Unit 11 · Student Book 4","t64.mp3"],["Unit 11 · Student Book 5","t65.mp3"],["Unit 11 · Workbook 1","t66.mp3"],["Unit 12 · Student Book 1","t67.mp3"],["Unit 12 · Student Book 2","t68.mp3"],["Unit 12 · Student Book 3","t69.mp3"],["Unit 12 · Student Book 4","t70.mp3"],["Unit 12 · Student Book 5","t71.mp3"],["Unit 12 · Workbook 1","t72.mp3"]]}
    ],
    /* NVOCA 단어 듣고 따라 말하기(단어만): 1000단어 12단원, 2000단어 16단원 */
    'NVOCA 3번 녹음':[[1000,12],[2000,16]].flatMap(([w,n])=>[1,2,3,4].map(k=>({name:w+'단어 '+k,dir:'https://kohunhee.github.io/nvec-audio/words3-'+w+'-'+k+'/',list:w+'-'+k,items:seq(n,u=>['Unit '+u+' 단어','u'+pad(u)+'.mp3'])}))),
    /* 성인: 메인교재 20분 말하기 */
    '메인교재 20분 말하기':[
      {name:'아이캔톡 10회 쉐도잉',dir:'audio/icantalk/',items:seq(20,u=>['Unit '+u+' · 문장마다 10번 반복','u'+pad(u)+'.mp3'])},
      {name:'토익스피킹 10회 쉐도잉',dir:'audio/toeic-sb/',items:seq(40,u=>['Unit '+u+' · 문장마다 10번 반복','u'+pad(u)+'.mp3'])},
      ...[['','momentum-b'],[' 2','momentum-b2'],[' 3','momentum-b3']].map(a=>({name:'Momentum B'+(a[0]||' 1'),dir:'https://kohunhee.github.io/nvec-audio/'+a[1]+'/',items:seq(20,u=>MM.map((n,k)=>['Unit '+u+' · '+n+' · 10번 반복','u'+pad(u)+'-'+MF[k]+'.mp3'])).flat()})),
      ...[3,4,5,6,7,8].map(l=>({name:'Topic Talk Level '+l,dir:'audio/topic-'+l+'/',items:seq(60,u=>['Unit '+u,'u'+pad(u)+'.mp3'])}))
    ]
  };

  /* 녹음을 시작하면 음원도 같이 재생, 음원이 끝나면 녹음도 종료 */
  function syncPlayback(audio,btns,next){
    const start=btns[0],stop=btns[1];
    if(!start||!stop)return;
    start.addEventListener('click',()=>{
      let tries=0;
      const wait=setInterval(()=>{
        if(!stop.disabled){clearInterval(wait);audio.currentTime=0;audio.play().catch(()=>{})}
        else if(++tries>50)clearInterval(wait);
      },100);
    });
    audio.addEventListener('ended',()=>{if(next&&!stop.disabled&&next()){audio.play().catch(()=>{});return}setTimeout(()=>{if(!stop.disabled)stop.click()},1200)});
    stop.addEventListener('click',()=>audio.pause());
  }

  /* 시리즈별 색: 같은 시리즈는 같은 색 */
  function bookColor(n){
    if(/^Super Easy/.test(n))return '#2f6fdb';
    if(/^Very Easy/.test(n))return '#1f9d68';
    if(/^School Subject/.test(n))return '#e08a1e';
    if(/^Reading Shelf/.test(n))return '#8a4fd0';
    if(/^Talking Time/.test(n))return '#d6455d';
    if(/^1000단어/.test(n))return '#1f7a8c';
    if(/^2000단어/.test(n))return '#7a4b12';
    if(/^Momentum/.test(n))return '#0f8f9e';
    if(/^아이캔톡/.test(n))return '#be185d';
    if(/^(Toeic|토익스피킹)/.test(n))return '#c2410c';
    if(/^Topic Talk/.test(n))return '#4f46e5';
    return '#0c1b33';
  }

  function opt(list,sel){return list.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')}

  /* 원서: 웅진 빅박스(앤보임 플레이그라운드)를 새 창으로 열어 주는 버튼 */
  /* 아이폰·아이패드: 앱스토어의 웅진빅박스(설치되어 있으면 '열기'), 안드로이드: 앱 바로 실행(없으면 스토어), 그 외: 앤보임 빅박스 페이지 */
  const isIos=()=>{const ua=navigator.userAgent||'';return /iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)};
  const isAndroid=()=>/Android/.test(navigator.userAgent||'');
  const appUrl=(ios,pkg,web)=>isIos()?ios:isAndroid()?'intent://#Intent;package='+pkg+';S.browser_fallback_url='+encodeURIComponent('https://play.google.com/store/apps/details?id='+pkg)+';end':web;
  const BIGBOX=appUrl('https://apps.apple.com/kr/app/id1195456423','woongjin.co.kr.bigbox','https://www.nvoim.com/NP/nvecacademy/Playground/bigbox.asp');
  const TALKIT=appUrl('https://apps.apple.com/app/id1538128263','woongjin.co.kr.studybooster','https://play.google.com/store/apps/details?id=woongjin.co.kr.studybooster');
  const LINKS={
    '어휘녹음 + 원서듣기':{url:BIGBOX,label:'📚 웅진 빅박스 앱 열기',note:'빅박스 앱에서 원서를 들은 뒤, 이 화면으로 돌아와 책 제목을 쓰고 어휘를 녹음해요.',title:'📖 오늘 읽은 책 제목을 써 주세요'},
    '웅진빅박스 리딩오션 원서책 3번 녹음':{url:BIGBOX,label:'📚 웅진 빅박스 앱 열기',note:'빅박스 앱에서 리딩오션 원서를 3번 듣고, 이 화면으로 돌아와 3번 녹음한 뒤 책 제목을 채워 주세요.',title:'📖 오늘 읽은 책 제목을 써 주세요'},
    '원서 귀 트이기 훈련':{url:BIGBOX,label:'📚 웅진 빅박스 앱 열기',note:'빅박스 앱에서 원서를 듣고, 녹음은 이 화면에서 해요.',title:'📖 오늘 들은 책 제목을 써 주세요'},
    '메인교재 20분 말하기':{url:TALKIT,label:'🎧 Talkit 앱 열기 (EEA)',note:'Talkit 앱에서 들어도 되고, 녹음은 이 화면에서 해요.'}
  };

  function addLink(article,info){
    if(article.dataset.link)return;
    const tools=article.querySelector('.record-tools');if(!tools)return;
    article.dataset.link='1';
    const box=document.createElement('div');box.className='textbook-pick';
    box.innerHTML='<p class="pick-note">'+info.note+'</p><a class="open-link" href="'+info.url+'" target="_blank" rel="noopener">'+info.label+'</a>';
    if(info.title){const ti=document.createElement('input');ti.type='text';ti.className='book-title-input';ti.maxLength=100;ti.placeholder=info.title;ti.autocomplete='off';box.appendChild(ti);const t=article.querySelector('h3');if(t&&t.textContent.trim()==='웅진빅박스 리딩오션 원서책 3번 녹음'){ti.dataset.required='1';ti.placeholder='여기에 책 제목 쓰기';const lb=document.createElement('div');lb.className='book-title-label';lb.innerHTML='<em>📚 일주일에 원서 1권</em>✏️ 오늘 읽은 책 제목을 꼭 써요!<small>제목을 써야 녹음할 수 있어요</small>';ti.before(lb);box.classList.add('big-title');const p=article.querySelector(':scope > p:not([class])');if(p)p.classList.add('big-text')}}
    const h=article.querySelector('h3');h?h.after(box):tools.parentNode.insertBefore(box,tools);
  }

  /* 눈에 띄는 녹음 규칙 안내 상자 */
  const RULES={
    '메인교재 20번 녹음':'<b>😊 오늘의 녹음 방법</b>'
      +'<div class="rule-row"><em>1</em><span><strong>Unit 1부터 배운 과</strong>는 <u>1번씩만</u><br>직청직독 (듣으면서 동시에 녹음)</span></div>'
      +'<div class="rule-row hot"><em>3</em><span><strong>지금 배우는 마지막 Unit 2개</strong>는 <u>각각 3번씩</u><br>직청직독 (듣으면서 동시에 녹음)</span></div>',
    '메인교재 20분 말하기':'<b>😊 오늘의 녹음 방법</b>'
      +'<div class="rule-row hot"><em class="wide">20분</em><span><strong>메인교재 문장 30번 녹음하기</strong><br>총 <u>20분</u></span></div>'
      +'<div class="rule-row"><em>🎧</em><span><strong>직청직독</strong><br>녹음을 누르고 들으면서 <u>동시에 녹음</u>합니다.</span></div>',
    '메인교재 단어 녹음':'<b>😊 오늘의 녹음 방법</b>'
      +'<div class="rule-row hot"><em class="wide">3~5</em><span><strong>Unit 1 단어부터 배운 Unit까지</strong><br>단어노트를 보고 <u>3~5번씩</u> 소리 내어 녹음</span></div>',
    '원서 단어 3번씩 녹음':'<b>😊 오늘의 녹음 방법</b>'
      +'<div class="rule-row hot"><em>3</em><span><strong>오늘 읽은 원서의 단어</strong>를<br>하나씩 <u>3번씩</u> 소리 내어 녹음</span></div>'
  };
  /* 문법: 혼공 초등영문법 8품사편 — 원장님이 나눈 11묶음 */
  const PARTS=['명사 (Day 01~03)','대명사 1~2 (Day 04~05)','대명사 3~4 (Day 06~07)','be동사 1~4 (Day 08~11)','일반동사 1~2 (Day 12~13)','일반동사 3~5 (Day 14~16)','조동사 1~3 (Day 17~19)','형용사 1~2 (Day 20~21)','부사 1~2 (Day 22~23)','전치사 1~2 (Day 24~25)','전치사 3 · 접속사/감탄사 (Day 26~27)'];
  const posOptions=()=>PARTS.map((p,i)=>'<option value="'+(i+1)+'묶음 '+p+'">'+(i+1)+'. '+p+'</option>').join('');
  RULES['혼공 문법 녹음']='<b>😊 문법 공부 방법</b>'
    +'<div class="rule-row"><em>1</em><span><strong>11묶음</strong> 중에서 지금 공부하는 것을 골라요</span></div>'
    +'<div class="rule-row hot"><em>3</em><span><strong>오늘 혼자 공부한 문법</strong>을 <u>설명</u>하고 <u>예문을 읽으며</u><br>하루 <u>3번</u> 녹음해요</span></div>'
    +'<div class="rule-row hot"><em>금</em><span><strong>매주 금요일</strong>에는<br><u>담임쌤께 문법 설명해 드리기</u></span></div>';

  /* 이번 주 월~금 녹음 체크 + 담임쌤 하트(담임쌤 번호를 넣어야 눌림) */
  const GRAMMAR='혼공 문법 녹음',EXPLAIN='문법 설명하기',WD=['월','화','수','목','금'];
  const FIRST_MONDAY=new Date(2027,0,4),TEACHER='5742475e69a3ddfbdbbc8896af8e96f2831e13b621dbecee860dd3861432c7a2';
  async function isTeacher(code){
    const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('nvec-teacher-'+code));
    return Array.from(new Uint8Array(buf),x=>x.toString(16).padStart(2,'0')).join('')===TEACHER;
  }
  /* 번호가 화면에 보이지 않게 ●●●● 로 입력받는 창 */
  function askTeacher(title){
    return new Promise(done=>{
      const m=document.createElement('div');m.className='teacher-modal';
      m.innerHTML='<div><b>'+title+'</b><p>담임쌤만 눌러 주세요</p><input type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="선생님 번호 4자리"><p class="teacher-err"></p><button type="button" class="ok">♥ 확인</button><button type="button" class="no">닫기</button></div>';
      document.body.appendChild(m);
      const input=m.querySelector('input'),err=m.querySelector('.teacher-err'),end=v=>{m.remove();done(v)};
      let wrong=0;
      const ok=async()=>{
        if(await isTeacher(input.value)){end(true);return}
        input.value='';err.textContent='번호가 달라요.';
        if(++wrong>=3)end(false);
      };
      m.querySelector('.ok').onclick=ok;m.querySelector('.no').onclick=()=>end(false);
      input.onkeydown=e=>{if(e.key==='Enter')ok()};
      input.focus();
    });
  }
  async function weekCheck(article,pick){
    const wrap=document.createElement('div');wrap.className='week-check';
    wrap.innerHTML='<div class="unit-label">📅 문법 녹음 (하루 3번) · 담임쌤 ♥</div><div class="week-row"></div>'
      +'<button type="button" class="explain-btn" disabled></button><p class="week-msg"></p>';
    article.appendChild(wrap);
    const row=wrap.querySelector('.week-row'),msg=wrap.querySelector('.week-msg'),btn=wrap.querySelector('.explain-btn');
    const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const thisMonday=new Date(today.getFullYear(),today.getMonth(),today.getDate()-(today.getDay()+6)%7);
    const monday=thisMonday<FIRST_MONDAY?FIRST_MONDAY:thisMonday;
    const days=WD.map((d,i)=>new Date(monday.getFullYear(),monday.getMonth(),monday.getDate()+i));
    const friday=days[4],md=d=>(d.getMonth()+1)+'/'+d.getDate();
    const cells=days.map((dt,i)=>{
      const c=document.createElement('button');c.type='button';c.className='week-box';c.disabled=true;
      c.innerHTML='<b>'+WD[i]+'</b><small>'+md(dt)+'</small><i>□</i>';
      row.appendChild(c);return c;
    });
    const save=async rep=>{
      msg.textContent='저장 중...';
      const rec={user_id:user.id,course:currentCourse,mission:EXPLAIN,record_type:'listen',repetition:rep};
      if(pick.value)rec.book_title=pick.value;
      let r=await sb.from('learning_records').insert(rec);
      if(r.error&&/book_title|column/i.test(r.error.message||'')){delete rec.book_title;r=await sb.from('learning_records').insert(rec)}
      msg.textContent=r.error?'저장하지 못했어요: '+r.error.message:'';
      load();
    };
    const load=async()=>{
      const {data,error}=await sb.from('learning_records').select('mission,repetition,completed_at').eq('user_id',user.id).in('mission',[GRAMMAR,EXPLAIN]).gte('completed_at',monday.toISOString());
      if(error){msg.textContent='기록을 불러오지 못했어요. 새로고침해 주세요.';return}
      const n=[0,0,0,0,0],hearts=new Set();
      (data||[]).forEach(r=>{
        if(r.mission===EXPLAIN){hearts.add(Number(r.repetition));return}
        const w=(new Date(r.completed_at).getDay()+6)%7;if(w<5)n[w]++;
      });
      cells.forEach((c,i)=>{
        const heart=hearts.has(i+1);
        c.classList.toggle('heart',heart);c.classList.toggle('on',!heart&&n[i]>=3);
        c.querySelector('i').textContent=heart?'♥':n[i]>=3?'✔':n[i]?n[i]+'/3':'□';
        c.disabled=heart||days[i]>today;
        c.onclick=async()=>{if(await askTeacher(WD[i]+'요일 확인'))save(i+1)};
      });
      const done=hearts.has(6);
      btn.classList.toggle('heart',done);btn.disabled=done||today<friday;
      btn.textContent=done?'♥ 담임쌤께 설명 완료':'🙋 '+md(friday)+'(금) 담임쌤께 설명하기';
      btn.onclick=async()=>{if(await askTeacher('문법 설명 확인'))save(6)};
    };
    /* 녹음이 저장되면 요일 칸도 바로 갱신 */
    const count=article.querySelector('.count');
    if(count)new MutationObserver(load).observe(count,{childList:true,characterData:true,subtree:true});
    load();
  }
  function grammar(article){
    const t=article.querySelector('h3');
    if(!t||t.textContent.trim()!==GRAMMAR||article.dataset.grammar)return;
    const tools=article.querySelector('.record-tools');if(!tools)return;
    article.dataset.grammar='1';
    const box=document.createElement('div');box.className='textbook-pick';
    box.innerHTML='<div class="unit-label">👇 오늘 설명할 묶음을 고르세요</div><select class="book-title-input" data-required="1"><option value="">묶음 선택</option>'+posOptions()+'</select>';
    tools.parentNode.insertBefore(box,tools);
    weekCheck(article,box.querySelector('select'));
  }

  function ruleBox(article){
    const t=article.querySelector('h3');
    const html=t&&RULES[t.textContent.trim()];
    if(!html||article.dataset.rule)return;
    article.dataset.rule='1';
    const p=article.querySelector('p');
    const goal=article.querySelector('.rec-goal');if(goal)goal.remove();
    const box=document.createElement('div');box.className='rule-box';box.innerHTML=html;
    if(p)p.replaceWith(box);else article.insertBefore(box,article.querySelector('.mission-progress'));
  }

  function decorate(article){
    ruleBox(article);
    grammar(article);
    const gt=article.querySelector('h3');
    if(gt&&gt.textContent.trim()==='웅진빅박스 리딩오션 원서책 3번 녹음'){let g=article.querySelector('.rec-goal');if(!g){g=document.createElement('p');g.className='rec-goal';const mp=article.querySelector('.mission-progress');mp?mp.before(g):article.appendChild(g)}g.textContent='3번 듣기 → 3번 녹음하기'}
    if(gt&&gt.textContent.trim()==='원서 귀 트이기 훈련'){let g=article.querySelector('.rec-goal');if(!g){g=document.createElement('p');g.className='rec-goal';const mp=article.querySelector('.mission-progress');mp?mp.before(g):article.appendChild(g)}g.textContent='덮고 듣기 2번 → 보며 읽기 3번 녹음'}
    if(gt&&gt.textContent.trim()==='NVOCA 3번 녹음'){let g=article.querySelector('.rec-goal');if(!g){g=document.createElement('p');g.className='rec-goal';const mp=article.querySelector('.mission-progress');mp?mp.before(g):article.appendChild(g)}g.textContent=(typeof currentCourse!=='undefined'&&currentCourse==='adult')?'영단어 귀로 듣고 따라하기 → 보면서 확인하기':'한 단어 영어 + 뜻 동시에 3번씩 녹음합니다.'}
    const t=article.querySelector('h3');
    if(t&&LINKS[t.textContent.trim()])addLink(article,LINKS[t.textContent.trim()]);
    if(article.dataset.picker)return;
    const title=article.querySelector('h3');
    const books=title&&CATALOG[title.textContent.trim()];
    if(!books)return;
    const tools=article.querySelector('.record-tools');if(!tools)return;
    article.dataset.picker='1';
    const box=document.createElement('div');box.className='textbook-pick';
    box.innerHTML='<p class="pick-note">'+(title.textContent.trim()==='NVOCA 3번 녹음'?'🎧 이어폰을 끼고 <b>녹음 시작</b>을 누르면 영어 단어와 한글 뜻이 3번씩 나와요. 듣고 바로 따라 말해요.':'🎧 이어폰을 끼고, 책을 펴서 음원을 들으며 따라 읽어요.')+'</p>'
      +'<select class="pick-book">'+opt(books.map(b=>b.name))+'</select>'
      +'<div class="unit-label">👇 유닛을 선택하세요</div><select class="pick-track"></select>'
      +'<audio controls preload="none" class="recording-player"></audio><ol class="word-list" hidden></ol>';
    tools.parentNode.insertBefore(box,tools);
    const sBook=box.querySelector('.pick-book'),sTrack=box.querySelector('.pick-track'),audio=box.querySelector('audio');
    const apply=()=>{const b=books[sBook.value],it=b.items[sTrack.value];audio.pause();audio.src=b.dir+it[1];
      /* 단어 유닛은 영어 단어와 한글 뜻을 화면에도 보여 줌 */
      const ol=box.querySelector('.word-list'),ws=b.list&&(window.NVOCA_WORDS||{})[b.list+'/'+it[1].replace('.mp3','')];
      ol.hidden=!ws;ol.innerHTML=(ws||[]).map(x=>'<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>').join('')};
    const fillTracks=()=>{sTrack.innerHTML=opt(books[sBook.value].items.map(i=>i[0]));apply()};
    /* 교재를 색깔 버튼으로 고르기 (갤럭시탭에서도 색이 보이도록 메뉴 대신 버튼) */
    const chips=document.createElement('div');chips.className='book-chips';
    books.forEach((bk,i)=>{
      const c=document.createElement('button');c.type='button';c.className='book-chip';c.textContent=bk.name;
      c.style.setProperty('--bk',bookColor(bk.name));
      if(i===0||(!(/^(Toeic|토익스피킹)/.test(bk.name)&&/^아이캔톡/.test(books[i-1].name))&&bk.name.replace(/\s*\d+$/,'')!==books[i-1].name.replace(/\s*\d+$/,'')))c.classList.add('first');
      c.onclick=()=>{sBook.value=i;fillTracks();sync()};chips.appendChild(c);
    });
    const sync=()=>{chips.querySelectorAll('.book-chip').forEach((c,i)=>c.classList.toggle('on',String(i)===sBook.value));box.style.setProperty('--bk',bookColor(books[sBook.value].name))};
    sBook.style.display='none';box.insertBefore(chips,sBook);
    sBook.onchange=()=>{fillTracks();sync()};sTrack.onchange=apply;fillTracks();sync();
    const longRec=title.textContent.trim()==='메인교재 20분 말하기';
    syncPlayback(audio,tools.querySelectorAll('button'),longRec?()=>{const n=Number(sTrack.value)+1;if(n>=sTrack.options.length)return false;sTrack.value=n;apply();return true}:null);
  }

  function scan(){document.querySelectorAll('#missions .mission').forEach(decorate)}
  const mo=new MutationObserver(scan);
  const box=document.querySelector('#missions');if(box)mo.observe(box,{childList:true});
})();
