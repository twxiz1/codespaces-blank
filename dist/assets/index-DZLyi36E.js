(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))d(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const p of s.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&d(p)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function d(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const a=(e,t=20)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',repeat:'<path d="m17 1 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 23-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',chart:'<path d="M3 3v18h18"/><path d="m7 16 4-4 3 3 5-7"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.42 1.42-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.04 1.56V20h-2v-.48A1.7 1.7 0 0 0 12.36 18a1.7 1.7 0 0 0-1.88.34l-.06.06-1.42-1.42.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.56-1.04H7.4v-2h.44A1.7 1.7 0 0 0 9.4 10.92a1.7 1.7 0 0 0-.34-1.88l-.06-.06L10.42 7.56l.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 13.4 6.4V6h2v.4A1.7 1.7 0 0 0 16.44 8a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.42 1.42-.06.06A1.7 1.7 0 0 0 19.4 10.96 1.7 1.7 0 0 0 20.96 12v2H20.5A1.7 1.7 0 0 0 19.4 15z"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',chevron:'<path d="m9 18 6-6-6-6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 9h10M7 13h6"/>'}[e]||""}</svg>`,m=[{id:1,cert:"정보처리기사",subject:"소프트웨어 설계",question:"다음 중 소프트웨어 아키텍처 패턴이 아닌 것은?",selected:"브리지 패턴",answer:"싱글톤 패턴",status:"review",date:"오늘",level:"중요",color:"purple"},{id:2,cert:"토익",subject:"문법",question:"The manager asked that everyone ___ on time.",selected:"arrive",answer:"arrives",status:"review",date:"어제",level:"보통",color:"blue"},{id:3,cert:"정보처리기사",subject:"데이터베이스",question:"트랜잭션의 원자성을 가장 잘 설명한 것은?",selected:"일부 수행 후 부분 반영",answer:"전부 수행 또는 전혀 수행하지 않음",status:"study",date:"12월 21일",level:"중요",color:"purple"},{id:4,cert:"컴활 1급",subject:"엑셀",question:"두 조건을 모두 만족하는 데이터를 찾는 함수는?",selected:"OR",answer:"AND",status:"review",date:"12월 20일",level:"쉬움",color:"orange"}];let o=JSON.parse(localStorage.getItem("wrongQuestions")||"null")||m,i="dashboard",u="",v="전체",l=!1;function h(){localStorage.setItem("wrongQuestions",JSON.stringify(o))}function c(){const e=o.filter(n=>n.status==="review").length,t=document.querySelector("#app");t.innerHTML=`
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark"><div class="mark-lines"></div></div>
        <span>오답노트</span>
      </div>
      <nav>
        <button class="nav-item ${i==="dashboard"?"active":""}" data-nav="dashboard">${a("grid")}<span>대시보드</span></button>
        <button class="nav-item ${i==="notebook"?"active":""}" data-nav="notebook">${a("book")}<span>오답노트</span><b>${o.length}</b></button>
        <button class="nav-item ${i==="review"?"active":""}" data-nav="review">${a("repeat")}<span>복습하기</span><em>${e}</em></button>
        <button class="nav-item ${i==="stats"?"active":""}" data-nav="stats">${a("chart")}<span>학습 분석</span></button>
      </nav>
      <div class="sidebar-bottom">
        <button class="nav-item" data-nav="settings">${a("settings")}<span>설정</span></button>
        <div class="profile">
          <div class="avatar">김</div>
          <div><strong>김민준</strong><small>학습 12일째</small></div>
        </div>
      </div>
    </aside>
    <main>
      ${i==="dashboard"?g(e):f(e)}
    </main>
    ${l?S():""}
  `,k()}function g(e){return`
    <header class="topbar">
      <div>
        <p class="eyebrow">12월 23일 금요일</p>
        <h1>좋은 아침이에요, 민준님!</h1>
      </div>
      <button class="primary" id="addQuestion">${a("plus",18)} 문제 추가</button>
    </header>
    <section class="stats-grid">
      <article class="stat-card">
        <div class="stat-icon lavender">${a("card",21)}</div>
        <div><span>전체 오답</span><strong>${o.length}</strong><small>지난주 대비 <b class="up">+4</b></small></div>
      </article>
      <article class="stat-card">
        <div class="stat-icon coral">${a("clock",21)}</div>
        <div><span>복습 예정</span><strong>${e}</strong><small>오늘 안에 ${e}개</small></div>
      </article>
      <article class="stat-card">
        <div class="stat-icon mint">${a("repeat",21)}</div>
        <div><span>완료한 복습</span><strong>28</strong><small>이번 주 <b class="up">+12%</b></small></div>
      </article>
    </section>
    <section class="section review-section">
      <div class="section-heading">
        <div><h2>오늘의 복습</h2><p>기억을 오래 남기기 위한 최적의 타이밍이에요</p></div>
        <button class="text-button" data-nav="review">전체 보기 ${a("arrow",16)}</button>
      </div>
      <article class="review-card">
        <div class="review-number">${e}</div>
        <div class="review-copy"><span>복습할 문제</span><strong>오늘 복습할 문제가 ${e}개 있어요</strong><small>예상 소요 시간 · 약 ${e*3}분</small></div>
        <button class="review-button" data-nav="review">복습 시작 ${a("arrow",16)}</button>
      </article>
    </section>
    <section class="section">
      <div class="section-heading recent-heading">
        <div><h2>최근 오답</h2></div>
        <button class="filter-button">${a("filter",17)} 필터</button>
      </div>
      <div class="question-list">
        ${o.slice(0,4).map(b).join("")}
      </div>
    </section>
  `}function b(e){return`
    <article class="question-row">
      <div class="subject-badge ${e.color}">${e.cert.slice(0,2)}</div>
      <div class="question-info">
        <div class="meta"><span>${e.cert}</span><i></i><span>${e.subject}</span></div>
        <h3>${e.question}</h3>
      </div>
      <div class="question-answer"><span>내 답</span><strong>${e.selected}</strong></div>
      <div class="question-answer correct"><span>정답</span><strong>${e.answer}</strong></div>
      <button class="row-action" aria-label="자세히 보기">${a("chevron",18)}</button>
    </article>
  `}function f(e){return i==="review"?$(e):i==="notebook"?w():i==="stats"?y():q()}function w(){const e=o.filter(n=>(v==="전체"||n.cert===v)&&(!u||`${n.cert} ${n.subject} ${n.question}`.toLowerCase().includes(u.toLowerCase()))),t=["전체",...new Set(o.map(n=>n.cert))];return`
    <header class="topbar">
      <div><p class="eyebrow">나의 학습 기록</p><h1>오답노트</h1></div>
      <button class="primary" id="addQuestion">${a("plus",18)} 문제 추가</button>
    </header>
    <div class="toolbar">
      <div class="search"><span>${a("search",18)}</span><input id="searchInput" value="${u}" placeholder="문제 검색"></div>
      <select id="subjectSelect">${t.map(n=>`<option ${v===n?"selected":""}>${n}</option>`).join("")}</select>
    </div>
    <div class="question-list notebook-list">${e.length?e.map(b).join(""):'<div class="empty">검색 결과가 없습니다.</div>'}</div>
  `}function $(e){return`
    <header class="topbar">
      <div><p class="eyebrow">복습 세션</p><h1>오늘의 복습</h1></div>
    </header>
    <article class="review-hero">
      <div class="review-hero-icon">${a("repeat",30)}</div>
      <div><span>복습 대기</span><strong>${e}문제</strong><p>선택한 답과 해설을 확인하며 기억을 점검하세요.</p></div>
      <button class="primary" id="startReview">복습 시작 ${a("arrow",17)}</button>
    </article>
  `}function y(){return`
    <header class="topbar"><div><p class="eyebrow">최근 7일</p><h1>학습 분석</h1></div></header>
    <div class="stats-grid">
      <article class="stat-card"><div class="stat-icon mint">${a("chart",21)}</div><div><span>정답률</span><strong>72%</strong><small>이번 주 평균</small></div></article>
      <article class="stat-card"><div class="stat-icon lavender">${a("repeat",21)}</div><div><span>복습 횟수</span><strong>28회</strong><small>이번 주</small></div></article>
      <article class="stat-card"><div class="stat-icon coral">${a("clock",21)}</div><div><span>학습 시간</span><strong>3.8h</strong><small>이번 주</small></div></article>
    </div>
  `}function q(){return'<header class="topbar"><div><p class="eyebrow">환경 설정</p><h1>설정</h1></div></header><div class="settings-card"><h3>복습 알림</h3><p>설정한 시간에 복습을 알려드립니다.</p><label class="toggle"><input type="checkbox" checked><span></span></label></div>'}function S(){return`
    <div class="overlay" id="overlay">
      <section class="modal">
        <header><div><p class="eyebrow">오답 기록</p><h2>새로운 문제 추가</h2></div><button class="close" id="closeModal">×</button></header>
        <form id="questionForm">
          <label>자격증<input name="cert" placeholder="예: 정보처리기사" required></label>
          <label>과목<input name="subject" placeholder="예: 소프트웨어 설계" required></label>
          <label>문제 내용<textarea name="question" rows="3" placeholder="틀린 문제를 입력하세요" required></textarea></label>
          <div class="form-grid"><label>내가 선택한 답<input name="selected" placeholder="오답" required></label><label>정답<input name="answer" placeholder="정답" required></label></div>
          <label>메모<textarea name="memo" rows="2" placeholder="왜 틀렸는지 간단히 기록하세요"></textarea></label>
          <div class="modal-actions"><button type="button" class="cancel" id="cancelModal">취소</button><button type="submit" class="primary">문제 저장</button></div>
        </form>
      </section>
    </div>
  `}function k(){document.querySelectorAll("[data-nav]").forEach(e=>e.addEventListener("click",()=>{i=e.dataset.nav,c()})),document.querySelector("#addQuestion")?.addEventListener("click",()=>{l=!0,c()}),document.querySelector("#closeModal")?.addEventListener("click",()=>{l=!1,c()}),document.querySelector("#cancelModal")?.addEventListener("click",()=>{l=!1,c()}),document.querySelector("#overlay")?.addEventListener("click",e=>{e.target.id==="overlay"&&(l=!1,c())}),document.querySelector("#questionForm")?.addEventListener("submit",e=>{e.preventDefault();const t=Object.fromEntries(new FormData(e.currentTarget));o.unshift({id:Date.now(),cert:t.cert,subject:t.subject,question:t.question,selected:t.selected,answer:t.answer,status:"review",date:"오늘",level:"보통",color:"purple"}),h(),l=!1,i="notebook",c()}),document.querySelector("#searchInput")?.addEventListener("input",e=>{u=e.target.value,c(),document.querySelector("#searchInput")?.focus()}),document.querySelector("#subjectSelect")?.addEventListener("change",e=>{v=e.target.value,c()}),document.querySelector("#startReview")?.addEventListener("click",()=>M())}function M(){const e=o.filter(s=>s.status==="review");if(!e.length)return;let t=0;const n=document.querySelector("main");function d(){const s=e[t];n.innerHTML=`
      <header class="topbar"><div><p class="eyebrow">복습 세션 · ${t+1}/${e.length}</p><h1>문제를 확인하세요</h1></div><button class="cancel" id="exitReview">종료</button></header>
      <section class="flashcard">
        <div class="flash-meta"><span>${s.cert}</span><i></i><span>${s.subject}</span></div>
        <h2>${s.question}</h2>
        <div class="flash-answer"><div><span>내가 선택한 답</span><strong>${s.selected}</strong></div><div><span>정답</span><strong>${s.answer}</strong></div></div>
        <div class="flash-actions"><button class="cancel" id="again">다시 공부</button><button class="primary" id="complete">완료했어요 ${a("arrow",17)}</button></div>
      </section>
    `,document.querySelector("#exitReview").onclick=()=>{i="review",c()},document.querySelector("#again").onclick=()=>r(!1),document.querySelector("#complete").onclick=()=>r(!0)}function r(s){s&&(e[t].status="study"),t++,t>=e.length?(h(),i="dashboard",c()):d()}d()}c();
