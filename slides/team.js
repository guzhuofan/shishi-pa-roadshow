(() => {
  const members = [
    ['翟理政', '与张以恒共同完成产品技术可行性调研，开发可在安卓手机上安装体验的 Demo（APK）。'],
    ['张以恒', '与翟理政共同完成产品技术可行性调研，开发可在安卓手机上安装体验的 Demo（APK）。'],
    ['冯洁', '开展竞品调研，完成产品设计并制作高保真原型。'],
    ['林书丹', '开展竞品调研，完成产品设计并制作高保真原型。'],
    ['顾卓凡', '开展商业化调研和产品调研，制作 HTML 路演演示。']
  ];
  const title = '团队 AI 运用与分工一览';

  window.PA_DECK.push({
    id: 'team',
    chapter: 6,
    title,
    html: `<style>
      #team .team-meta { display:flex; flex-wrap:wrap; gap:.4em 1.75em; font-size:clamp(15px,1.25vw,21px); line-height:1.5; color:var(--body); }
      #team .team-meta div { display:flex; gap:.55em; }
      #team .team-meta dt { flex:none; color:var(--muted); }
      #team .team-meta dd { font-weight:600; }
      #team .team-sheet { overflow:hidden; border:1px solid var(--line); border-radius:22px; background:var(--paper); box-shadow:0 9px 28px #31496308; }
      #team table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:clamp(15px,1.25vw,22px); line-height:1.5; }
      #team col:first-child { width:17%; }
      #team col:nth-child(2) { width:19%; }
      #team th, #team td { padding:clamp(10px,1.65vh,20px) clamp(15px,2.2vw,38px); text-align:left; }
      #team thead { color:#4b657e; background:#edf3fa; font-size:.9em; }
      #team tbody tr { border-top:1px solid var(--line); }
      #team tbody th { color:var(--ink); white-space:nowrap; }
      #team tbody td { color:var(--body); }
      #team .team-tool { display:inline-block; border-radius:8px; padding:.16em .65em; background:#edf3fc; color:#355f99; font-weight:600; }
      @media (max-width:700px) {
        #team .team-meta { display:grid; gap:5px; }
        #team .team-sheet { border-radius:16px; }
        #team table, #team tbody { display:block; }
        #team colgroup { display:none; }
        #team thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
        #team tbody tr { display:grid; grid-template-columns:1fr auto; align-items:center; gap:5px 12px; padding:12px 16px; }
        #team tbody tr:first-child { border-top:0; }
        #team th, #team td { padding:0; }
        #team tbody td:last-child { grid-column:1 / -1; }
        #team .team-tool { font-size:.87em; }
      }
    </style>
    <header class="page-head">
      <p class="eyebrow">第六部分 · 团队与 AI</p>
      <h1>团队 <em>AI 运用与分工</em>一览</h1>
      <dl class="team-meta">
        <div><dt>战队</dt><dd>懂事长</dd></div>
        <div><dt>课题</dt><dd>少操心，多知道：基于 Super-Agent 的个人资讯助手探索</dd></div>
      </dl>
    </header>
    <div class="team-sheet">
      <table aria-label="${title}">
        <colgroup><col><col><col></colgroup>
        <thead><tr><th scope="col">团队成员</th><th scope="col">使用的 AI 工具</th><th scope="col">具体做了什么</th></tr></thead>
        <tbody>${members.map(([name, work]) => `<tr>
          <th scope="row">${name}</th>
          <td><span class="team-tool">Codex</span></td>
          <td>${work}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`
  });
})();
