(() => {
  const stages = [
    {
      name: '课题理解',
      tools: ['安可AI录音豆', '豆包工作', 'ChatGPT'],
      uses: [
        '用安可AI录音豆和豆包工作自动记录、整理与导师沟通的会议内容。',
        '用 ChatGPT 分析会议记录、赛题和背景资料，明确课题方向与实施路径。'
      ],
      people: ['林书丹', '顾卓凡']
    },
    {
      name: '竞品与商业化调研',
      tools: ['Meta Muse', 'Today AI', '字节小豆', 'Claude Duet', '蚂蚁灵光', 'ChatGPT 定时任务'],
      uses: [
        '体验各类 PA 竞品的任务代办、主动提醒和简报追问，对比用户如何交代任务、接收结果和继续追问，梳理可借鉴的交互方式。',
        '对比收费模式、套餐权益和使用额度，梳理各产品如何吸引新用户尝试、引导付费。',
        '结合竞品套餐价格和自身服务成本评估定价方案，为会员定价和额度设置提供依据。'
      ],
      people: ['林书丹', '冯洁', '顾卓凡']
    },
    {
      name: '用户调研',
      tools: ['XMind AI', 'ChatGPT'],
      uses: [
        '梳理调研大纲，用 XMind AI 扩展问卷模块和具体问题。',
        '用 ChatGPT 统计问卷结果、绘制图表并分析数据。',
        '对照用户分析结果，提炼总体策略。'
      ],
      people: ['林书丹', '冯洁', '顾卓凡', '翟理政', '张以恒']
    },
    {
      name: '产品方案与交互设计',
      tools: ['Figma Make', 'Codex'],
      uses: [
        '用 Codex 打磨产品与商业化方案，完善场景路径，生成可交互的 HTML 原型。',
        '用 Figma Make 生成并优化交互稿和视觉稿。'
      ],
      people: ['林书丹', '冯洁', '顾卓凡']
    },
    {
      name: '技术调研',
      tools: ['Claude', 'Gemini in Android Studio'],
      uses: [
        '搜集并查阅技术文档，调研技术可行性。',
        '依据原型能力形成总体技术方案，完成技术选型并生成用例。'
      ],
      people: ['翟理政', '张以恒']
    },
    {
      name: 'Demo 构建',
      tools: ['Claude', 'Gemini in Android Studio', 'DeepSeek'],
      uses: [
        '用 Claude 搭建项目框架、实现具体功能并修复问题。',
        '用 Android Studio 内置的 Gemini 辅助调试，验证流程能否在端侧跑通。',
        '调用 DeepSeek API，支持模型思考、问答和多模态能力。'
      ],
      people: ['翟理政', '张以恒']
    },
    {
      name: '演示材料',
      tools: ['Codex'],
      uses: ['梳理项目汇报的叙述顺序，用典型场景说明产品如何工作。'],
      people: ['林书丹', '冯洁', '顾卓凡', '翟理政', '张以恒']
    }
  ];
  const title = '团队 AI 运用与分工一览';
  const names = items => items.map(item => `<span>${item}</span>`).join('、<wbr>');
  const rows = stages.map(stage => `<tr>
    <th scope="row">${stage.name}</th>
    <td data-label="使用 AI 工具" class="team-names">${names(stage.tools)}</td>
    <td data-label="主要用途">${stage.uses.length === 1 ? stage.uses[0] :
      `<ol>${stage.uses.map(use => `<li>${use}</li>`).join('')}</ol>`}</td>
    <td data-label="使用人员" class="team-names">${names(stage.people)}</td>
  </tr>`).join('');

  window.PA_DECK.push({
    id: 'team',
    chapter: 6,
    title,
    html: `<style>
      #team .page-head { margin-bottom:clamp(12px,1.8vh,22px); }
      #team .team-heading { display:flex; align-items:end; justify-content:space-between; gap:12px 24px; }
      #team h1 { margin:6px 0 0; font-size:clamp(30px,3.1vw,55px); }
      #team .team-meta { color:var(--body); font-size:clamp(13px,1vw,16px); line-height:1.5; }
      #team .team-meta div { display:flex; gap:.6em; }
      #team .team-meta dt { flex-shrink:0; color:var(--muted); }
      #team .team-sheet { overflow:hidden; border:1px solid #d6e2e5; border-radius:16px; background:var(--paper); }
      #team table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:clamp(14px,1.04vw,18px); line-height:1.42; }
      #team col:nth-child(1) { width:12%; }
      #team col:nth-child(2) { width:19%; }
      #team col:nth-child(3) { width:56%; }
      #team col:nth-child(4) { width:13%; }
      #team th, #team td { padding:clamp(5px,.75vh,10px) clamp(9px,1vw,18px); text-align:left; vertical-align:middle; }
      #team th + th, #team td { border-inline-start:1px solid #dce7e8; }
      #team thead { background:#224f57; color:white; }
      #team thead th { border-color:#41686e; font-weight:600; }
      #team tbody tr + tr { border-top:1px solid #d6e2e5; }
      #team tbody tr:nth-child(even) { background:#f2f7f7; }
      #team tbody th { color:#20545b; font-weight:650; text-wrap:balance; }
      #team .team-names span { display:inline-block; max-width:100%; }
      #team ol { margin:0; padding-inline-start:1.5em; }
      #team li::marker { color:#52697b; }
      @media(min-width:1000px) and (max-height:680px) {
        #team { padding:2px clamp(28px,3.5vw,60px) 76px; }
        #team .page-head { margin-bottom:8px; }
        #team h1 { margin-top:2px; font-size:31px; }
        #team table { font-size:14px; line-height:1.28; }
        #team th, #team td { padding:3px 10px; }
        #team col:nth-child(2) { width:20%; }
        #team col:nth-child(4) { width:12%; }
      }
      @media(max-width:950px) {
        #team .team-heading { display:grid; gap:5px; }
        #team .team-meta { display:flex; flex-wrap:wrap; gap:2px 16px; }
      }
      @media(max-width:740px) {
        #team .team-sheet { border-radius:14px; }
        #team table, #team tbody { display:block; }
        #team colgroup { display:none; }
        #team thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
        #team tbody tr { display:grid; gap:8px; padding:14px 16px; }
        #team tbody th, #team tbody td { display:block; padding:0; border:0; }
        #team tbody th { font-size:18px; }
        #team tbody td { font-size:15px; }
        #team tbody td::before { content:attr(data-label); display:block; margin-bottom:2px; color:#51697a; font-size:12px; font-weight:600; }
      }
    </style>
    <header class="page-head">
      <p class="eyebrow">第六部分 · 团队与 AI</p>
      <div class="team-heading">
        <h1>团队 <em>AI 运用与分工</em>一览</h1>
        <dl class="team-meta">
          <div><dt>战队</dt><dd>懂事长</dd></div>
          <div><dt>课题</dt><dd>少操心，多知道：基于 Super-Agent 的个人资讯助手探索</dd></div>
        </dl>
      </div>
    </header>
    <div class="team-sheet">
      <table aria-label="${title}">
        <colgroup><col><col><col><col></colgroup>
        <thead><tr><th scope="col">课题阶段</th><th scope="col">使用 AI 工具</th><th scope="col">主要用途</th><th scope="col">使用人员</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`
  });
})();
