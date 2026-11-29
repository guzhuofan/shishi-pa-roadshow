(() => {
  const report = 'internal-report';
  const source = (href, label) => href.startsWith(report) ?  `<span class="source">${label}</span>` : `<a class="source" href="${href}" target="_blank" rel="noopener">${label} ↗</a>`;

  const caseFolder = 'cases/';
  const cometStudy = 'https://www.hbs.edu/ris/Publication%20Files/26-040_ac431922-9f75-4f7d-b6dc-b67bb1c02c50.pdf';
  const matrix = report + '#prod-matrix:~:text=';
  const cases = [
    {
      id: 'muse', name: 'Meta Muse', direction: '生活事务代办', kind: '用户案例', field: '车险续约',
      request: '帮我看看，这份车险还能不能便宜一点？',
      outcome: '一位用户让 Muse 核对保单，拿到同等保障的报价，再打给保险公司谈续约。他要求付款前由自己确认，后来分享说月费谈低了。',
      also: ['从邮件订单里找出退货单 PDF', '把快递进度和到期账单放进可重复运行的看板'],
      jobs: '谈车险月费、找退货单、跟进账单', delivery: '谈妥的续约条件、退货文件或可重复运行的任务卡',
      refs: [source(report + '#evidenceGrid:~:text=原帖分享%20Muse%20审计保单', '车险协商 · 用户原帖'), source(matrix + '退鞋%20PDF', '退货案例'), source(caseFolder + 'muse-board.png', '用户的看板')],
      photo: {file:'muse-car.png', caption:'Reddit 用户列出的核价和电话协商步骤', frame:[830,33,341,477]}
    },
    {
      id: 'today', name: 'Today AI', direction: '日程与待办跟进', kind: '用户案例', field: '晨间简报',
      request: '今天有什么安排？昨晚睡得怎么样？',
      outcome: '一位用户分享的晨报把当天日程和昨晚的睡眠放在一起。用户看到自己睡了 5 小时 47 分钟，比一周的平均值少了约一小时。',
      also: ['交材料前，在早报里提醒还缺附件', '晚上交代寻找潜客，次日收到按地区和优先级整理的名单'],
      jobs: '看晨报、盯待交材料、隔夜找客户', delivery: '当天日程与睡眠变化、缺件提醒或潜在客户名单',
      refs: [source(report + '#evidenceGrid:~:text=跨源晨间简报与睡眠对齐', '晨报 · 用户截图'), source(matrix + '日历交材料自动提醒缺附件', '材料提醒与潜客案例')],
      photo: {file:'today-brief.png', caption:'用户晨报里的日程和昨夜睡眠记录', frame:[1024,247,391,225]}
    },
    {
      id: 'xiaodou', name: '字节小豆', direction: '跨应用内容整理', kind: '用户反馈', field: '内容整理',
      request: '把我收藏的同行视频拆成脚本，放到飞书里。',
      outcome: '内容创作者让小豆读取抖音收藏，逐条拆解视频脚本，写进飞书多维表格。原本要逐个打开的视频，现在可以并排比较，接着编辑。',
      also: ['打给餐厅问包间和停车条件，听录音或看文字答复', '把零散的 Excel 和文字报价整理成手机能看的报价卡'],
      jobs: '拆视频脚本、问餐厅、整理报价', delivery: '飞书多维表格、通话录音与答复或手机报价卡',
      refs: [source(matrix + '飞书多维表格拆脚本', '抖音与飞书 · 用户反馈'), source(report + '#competitors:~:text=字节「小豆」深度档案', '电话与报价 · 查看报告中的小豆档案')],
      flow: [['抖音收藏', '用户选好的参考视频'], ['逐条拆脚本', '按视频整理内容'], ['飞书多维表格', '可以对照，也可以编辑']]
    },
    {
      id: 'lingguang', name: '蚂蚁灵光', direction: '个人小工具制作', kind: '用户案例', field: '个人记录工具',
      request: '给我做个体重记录仪，每天打开就能记。',
      outcome: '用户把要记什么告诉灵光，生成了自己的体重记录仪。先设目标，每天滑动输入当天的体重、点保存，再打开还能继续填。',
      also: ['查看当前体重和目标体重', '分享自己做好的记录工具'],
      jobs: '制作体重工具、记录变化、分享给别人', delivery: '一个可设目标、保存今日记录的体重记录仪',
      refs: [source(report + '#p2EvidenceGrid:~:text=体重记录仪', '闪应用 · 用户分享')],
      photo: {file:'lingguang-weight.png', caption:'用户分享的闪应用可保存目标和今日体重', frame:[1024,209,310,286]}
    },
    {
      id: 'dots', name: 'ChatGPT Dots', direction: '跨文档核对', kind: '用户自述', field: '合同核对',
      request: '供应商的合同，和之前邮件里谈的一样吗？',
      outcome: '一位用户说，Dots 主动把供应商合同和历史往来邮件对照，指出了四处不一致。用户因此知道该回头核对哪些约定。',
      also: [],
      jobs: '把供应商合同与此前的邮件约定逐项核对', delivery: '用户自述发现了四处不一致，可逐项复核',
      refs: [source(report + '#quoteGrid:~:text=Dot%20flagged%204%20contract%20inconsistencies', 'Reddit 用户原话 · 报告摘录')],
      metric: {number:'4', unit:'处', label:'合同与历史邮件中不一致的地方', quote:'“Dot flagged 4 contract inconsistencies without me prompting it to review by comparing the contract to previous emails from the vendor.”', author:'Reddit · u/Bitter-Reporter-1958'}
    },
    {
      id: 'duet', name: 'Claude Duet', direction: '经营异常追踪', kind: '官方演示', field: '经营简报',
      request: '今早先看哪项经营异常？',
      outcome: '官方演示里，Marlo Pulse 摘出门店周末配送异常，又指出东湾客户流失率从 2.6% 升到 3.4%，并询问用户要不要继续调查。',
      also: ['晨间集中看本周营收和现金', '针对一项异常继续追问'],
      jobs: '晨间看指标、找异常、继续追查', delivery: '官方演示展示了经营摘要、异常数字和追问入口',
      refs: [source(report + '#p2EvidenceGrid:~:text=结论先行迷你看板与异常追问', 'Marlo Pulse · 官方界面')],
      photo: {file:'duet-brief.png', caption:'官方演示中的晨间经营摘要', frame:[1024,345,224,301]}
    },
    {
      id: 'grok', name: 'Grok Bot', direction: '客服沟通代办', kind: '用户案例', field: '宽带续约',
      request: '宽带要续约了，帮我找客服谈谈条件。',
      outcome: '一位用户在 Grok Bot 社区写道，他把续约要求交给机器人，让它和宽带客服在线协商。来回沟通接近三小时，用户说续约的事办妥了。',
      also: ['把不同任务交给各自保留记忆的子助手', '通过录屏示范怎样完成一项操作'],
      jobs: '代谈宽带续约、分配子任务、录屏教操作', delivery: '用户自述办妥了宽带续约，其他用法包括分工助手和可复用的操作步骤',
      refs: [source(caseFolder + 'grok-community.png', '续约 · 社区原帖'), source(report + '#p2-sixway:~:text=总管编排多专职子', '子助手与录屏示教 · 报告')],
      photo: {file:'grok-community.png', caption:'Grok Bot 社区用户记录的宽带续约经过', frame:[830,40,174,448]}
    },
    {
      id: 'comet', name: 'Perplexity Comet', direction: '网页研究与学习', kind: '官方演示与使用研究', field: '学习与资料研究',
      request: '读到这篇报告，哪些想法值得先试？',
      outcome: '在原网页旁就能提问、追问或要一份摘要。Comet 的使用研究也记录了用户做练习、梳理课程材料、查找和筛选研究资料的任务。',
      also: ['做练习时梳理课程里的知识点', '从研究资料中筛出相关内容并归纳要点'],
      jobs: '辅助做练习、梳理课程、筛选研究资料', delivery: '分步解释、资料要点和针对当前网页的答复',
      refs: [source(cometStudy + '#page=36', '使用研究 · 表 12'), source(cometStudy + '#page=19', '请求占比 · 图 4')],
      stat: '2025 年研究中，办公与工作流程占 Comet 代理请求的 36.2%，学习与研究占 20.8%，合计 57%。',
      photo: {file:'comet-reader.png', caption:'官方演示中，读者在文章旁直接提问', frame:[1024,250,169,715]}
    }
  ];

  function proofContent(item) {
    if (item.photo) {
      const {file, caption, frame} = item.photo;
      const [originalWidth, x, y, cropWidth] = frame;
      const scale = `width:${100 * originalWidth / cropWidth}%;left:${-100 * x / cropWidth}%;top:${-100 * y / cropWidth * 1.8}%`;
      return `<figure class="pa-proof">
        <button type="button" class="pa-zoom" data-photo="${item.id}" aria-label="放大原图：${caption}">
          <span class="pa-crop"><img loading="lazy" alt="${caption}" src="${caseFolder + file}" style="${scale}"></span>
          <span class="pa-zoom-label">放大原图 ↗</span>
        </button>
        <figcaption>${caption}</figcaption>
      </figure>`;
    }
    if (item.metric) {
      const {number, unit, label, quote, author} = item.metric;
      return `<figure class="pa-proof pa-excerpt"><strong>${number}<small>${unit}</small></strong>
        <p>${label}</p><blockquote lang="en">${quote}</blockquote><figcaption>${author} · 用户原话</figcaption></figure>`;
    }
    return `<figure class="pa-proof pa-flow"><figcaption>报告记录的处理过程</figcaption><ol>${item.flow.map(([step, result]) =>
      `<li><b>${step}</b><span>${result}</span></li>`).join('')}</ol></figure>`;
  }

  function productPanel(item, index) {
    return `<section role="tabpanel" id="use-panel-${item.id}" aria-labelledby="use-tab-${item.id}" tabindex="0"${index ? ' hidden' : ''}>
      <article class="pa-story">
        <div class="pa-story-copy">
          <p class="pa-attribution">${item.field}<span>·</span>${item.kind}</p>
          <h2>${item.request}</h2>
          <p class="pa-outcome">${item.outcome}</p>
          ${item.also.length ? `<div class="pa-also"><h3>还可以这样用</h3><ul>${item.also.map(task => `<li>${task}</li>`).join('')}</ul></div>` : ''}
          ${item.stat ? `<p class="pa-stat">${item.stat.replace('57%', '<b>57%</b>')}</p>` : ''}
          <footer class="pa-sources">${item.refs.join('')}</footer>
        </div>
        ${proofContent(item)}
      </article>
    </section>`;
  }

  function initUsageTabs(page) {
    const tabList = page.querySelector('[role=tablist]');
    const tabs = Array.from(tabList.querySelectorAll('[role=tab]'));
    const panels = Array.from(page.querySelectorAll('[role=tabpanel]'));
    const dialog = page.querySelector('.pa-lightbox');
    const preview = dialog.querySelector('img');
    const caption = dialog.querySelector('h2');
    const original = dialog.querySelector('a');
    function select(id, focus = false) {
      const button = tabs.find(tab => tab.dataset.select === id);
      tabs.forEach(tab => {
        const active = tab === button;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => {panel.hidden = panel.id !== button.getAttribute('aria-controls');});
      if (focus) button.focus({preventScroll:true});
      const bounds = tabList.getBoundingClientRect();
      const box = button.getBoundingClientRect();
      if (box.left < bounds.left || box.right > bounds.right) tabList.scrollLeft += box.left - bounds.left - (bounds.width - box.width) / 2;
    }
    page.addEventListener('click', event => {
      const selector = event.target.closest('[data-select]');
      if (selector) {
        const fromOverview = !tabList.contains(selector);
        select(selector.dataset.select, fromOverview);
        if (fromOverview && tabList.getBoundingClientRect().bottom <= 0) tabList.scrollIntoView({block:'start'});
        return;
      }
      const zoom = event.target.closest('[data-photo]');
      if (zoom) {
        const item = cases.find(entry => entry.id === zoom.dataset.photo);
        preview.src = caseFolder + item.photo.file;
        preview.alt = caption.textContent = item.photo.caption;
        original.href = preview.src;
        dialog.showModal();
      }
    });
    tabList.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const positions = {ArrowLeft:(index + tabs.length - 1) % tabs.length, ArrowRight:(index + 1) % tabs.length, Home:0, End:tabs.length - 1};
      if (Object.hasOwn(positions, event.key)) {
        event.preventDefault();
        select(tabs[positions[event.key]].dataset.select, true);
      }
    });
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
  }

  const ecosystem = 'https://www.oppo.com/cn/intelligent-ecosystem/';
  const advantages = [
    {
      role: 3,
      capability: '在支持问屏的 <b>OPPO 手机</b>上，刷到帖子时可以按键唤起助手，也可以把选中的图文拖给它。',
      benefit: '刷到攻略就能聊，定好行程还能接着盯。',
      example: '“帮我排个两天的行程。出发前盯着预约、开放时间和天气，有变化影响我们就告诉我。”',
      note: '在支持问屏的 OPPO 手机上，刷到旅游帖子时可以按键唤起小布，就着屏幕内容提问，也可以把选中的图文拖给它。我们想让用户从这些入口叫出时时：“周末想带爸妈去这几个地方，帮我排个两天的行程。出发前也帮我盯着景点预约、开放时间和天气预报。要是得提前订票，或者下雨会影响哪段行程，就早点告诉我。”',
      sources: [source('https://www.oppo.com/cn/smartphones/series-find-n/find-n5/', 'OPPO Find N5 · 一键问屏与一拖即问')]
    },
    {
      role: 0,
      capability: '孩子用 <b>OPPO 平板</b>学习、做题，家长用 <b>OPPO 手机</b>查看家里选择共享的学习资料。',
      benefit: '家长在手机上跟进学习进度，和时时一起定长期计划。',
      example: '“这周哪些题还没学会？帮我们排个四周复习计划，每周按练习情况调整。”',
      note: '孩子平时在 OPPO 平板上听课、做题。手机和平板互联，给了 PA 跨设备接着办事的基础。我们设想，把家里选择共享的练习记录和家长在手机上定的学习目标放在一起：这周哪些题能独立做了，哪些还需要提示？家长可以在手机上和时时订一个四周复习计划。孩子继续在平板上练，家长每周和时时看实际进展，再调整下一周练什么。',
      sources: [source('https://www.oppo.com/cn/accessories/oppo-pad/', 'OPPO Pad · 手写笔记'), source(ecosystem, 'OPPO · 跨设备学习')]
    },
    {
      role: 1,
      capability: '<b>OPPO 手表</b>记录运动时长和心率，同步到用户配对的 <b>OPPO 手机</b>。',
      benefit: '随时问今天怎么练，练完再调计划。',
      example: '时时结合近期运动记录和你当天的身体感受给出建议，记下实际完成的训练，再安排下一次。',
      note: 'OPPO 手表和适配的手机可以同步运动数据。我们希望用户授权后，能这样和时时商量：“我今天有点累，你看看我这周练了多少，今晚怎么练合适？练完帮我记下来，再排一下周末的训练。”',
      sources: [source(ecosystem, 'OPPO · 手表运动记录与同步')]
    },
    {
      role: 4,
      capability: '爸妈戴的 <b>OPPO 手表</b>会把日常健康记录同步到他们自己的 <b>OPPO 手机</b>，长期的变化有迹可循。',
      benefit: '爸妈的 PA 平时帮他们管健康，我的时时替我跟进。',
      example: '经爸妈同意，我在自己的 OPPO 手机上问“爸爸最近怎么样？”，时时就去问爸爸的 PA。也可以设为每周自动询问，有值得关心的变化就告诉我。',
      note: 'OPPO 手表的记录可同步到适配的手机，爸妈可以在 OPPO 健康里选择与家人共享哪些数据。在我们的产品设计里，爸爸手机上的 PA 平时就帮他跟进这些记录。经爸爸同意，我可以让自己 OPPO 手机上的时时随时去问他的 PA，也可以设一项定时任务：“每周日帮我问问爸爸的 PA，他这一周怎么样。要是手表接连提醒过他，告诉我一声，我好打电话问问他。到了每年体检的时候，提前两周提醒我预约。”',
      sources: [source(ecosystem, 'OPPO · 手表与手机数据同步'), source('https://www.oppo.com/cn/accessories/oppo-watch-4-pro/', 'OPPO Watch 4 Pro · 家人健康，第 7 注')]
    }
  ];

  window.PA_DECK.push(
    {
      id: 'landscape', chapter: 2, title: '我们的 PA 竞品正在往哪些方向发力？',
      html: `<link rel="stylesheet" href="${caseFolder}cases.css">
        <div class="pa-use">
          <header class="page-head">
            <p class="eyebrow">第二部分 · 竞品方向与 OPPO 的机会</p>
            <h1>我们的 PA 竞品正在往<em>哪些方向发力？</em></h1>
          </header>
          <nav class="pa-tabs" role="tablist" aria-label="选择 PA 或查看总览">
            ${[...cases, {id:'all', name:'总览'}].map(({id, name, direction}, index) =>
              `<button type="button" role="tab" data-select="${id}" id="use-tab-${id}" aria-controls="use-panel-${id}" aria-selected="${index === 0}" tabindex="${index ? '-1' : '0'}">${name}${direction ? `<small>${direction}</small>` : ''}</button>`).join('')}
          </nav>
          ${cases.map(productPanel).join('')}
          <section role="tabpanel" id="use-panel-all" aria-labelledby="use-tab-all" tabindex="0" hidden>
            <div class="pa-overview"><table aria-label="八款竞品的发力方向、代表任务与交付结果">
              <colgroup><col class="name-col"><col class="direction-col"><col class="jobs-col"><col></colgroup>
              <thead><tr><th scope="col">竞品</th><th scope="col">发力方向</th><th scope="col">用户交给它的事</th><th scope="col">用户最后拿到什么</th></tr></thead>
              <tbody>${cases.map(item => `<tr>
                <th scope="row"><button type="button" data-select="${item.id}" aria-label="查看 ${item.name} 的案例">${item.name} <span aria-hidden="true">↗</span></button></th>
                <td><span class="pa-cell-label" aria-hidden="true">方向</span>${item.direction}</td>
                <td><span class="pa-cell-label" aria-hidden="true">任务</span>${item.jobs}</td>
                <td><span class="pa-cell-label" aria-hidden="true">结果</span>${item.delivery}</td>
              </tr>`).join('')}</tbody>
            </table></div>
          </section>
          <dialog class="pa-lightbox" aria-labelledby="use-photo-title">
            <header><h2 id="use-photo-title">案例原图</h2><button type="button" autofocus>关闭</button></header>
            <img alt=""><a class="source" target="_blank" rel="noopener">打开原尺寸图片 ↗</a>
          </dialog>
        </div>`,
      init: initUsageTabs,
      onLeave(page) {const dialog = page.querySelector('.pa-lightbox'); if (dialog.open) dialog.close();}
    },
    {
      id: 'oppo', chapter: 2, title: '做个人助理，OPPO 手里有什么？',
      html: `
        <style>
          #oppo .page-head { margin-bottom:clamp(14px,2.6vh,30px); }
          #oppo .lead { max-width:none; text-wrap:pretty; }
          #oppo .services { overflow:hidden; padding:0; }
          #oppo table { width:100%; border-spacing:0; table-layout:fixed; text-align:left; }
          #oppo .role-col { width:18%; }
          #oppo .capability-col { width:40%; }
          #oppo th, #oppo td { padding:clamp(9px,1.35vh,18px) clamp(12px,1.4vw,25px); vertical-align:middle; }
          #oppo thead th { background:#edf3fa; color:#4e657e; font-size:clamp(13px,1.02vw,17px); font-weight:600; }
          #oppo tbody th, #oppo tbody td { border-top:1px solid var(--line); font-size:clamp(15px,1.12vw,20px); line-height:1.48; }
          #oppo .role-mark { white-space:nowrap; }
          #oppo .benefit { background:#f6f9fd; }
          #oppo .benefit strong { display:block; color:#284b77; font-size:clamp(16px,1.23vw,22px); font-weight:650; }
          #oppo .example { display:block; margin-top:2px; color:var(--body); font-size:clamp(13px,.98vw,17px); }
          #oppo .mobile-label { display:none; }
          #oppo .tradeoff { margin-top:clamp(12px,2vh,22px); border-left:3px solid #81a29c; padding:4px 0 4px 13px; color:var(--body); font-size:clamp(14px,1.08vw,19px); line-height:1.55; }
          #oppo .tradeoff strong { margin-right:.6em; color:#3d6862; }
          #oppo .speaker { margin-top:clamp(10px,1.6vh,18px); color:var(--body); font-size:clamp(14px,1vw,17px); }
          #oppo .speaker summary { width:fit-content; color:#375f96; }
          #oppo .notes { max-width:85ch; margin-top:12px; }
          #oppo .notes p { margin:10px 0; line-height:1.65; }
          #oppo .notes b { color:var(--ink); margin-right:.6em; }
          #oppo .notes .source { font-size:.9em; }
          @media (min-width:901px) and (max-height:760px) {
            #oppo th, #oppo td { padding-block:7px; }
          }
          @media (max-width:700px) {
            #oppo h1 em { display:block; }
            #oppo table, #oppo tbody, #oppo tbody tr { display:block; }
            #oppo colgroup { display:none; }
            #oppo thead { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
            #oppo tbody tr { padding:13px 16px; }
            #oppo tbody tr + tr { border-top:1px solid var(--line); }
            #oppo tbody th { display:block; padding:0 0 7px; border:0; }
            #oppo tbody td { display:grid; grid-template-columns:3.8em minmax(0,1fr); gap:0 8px; padding:2px 0; border:0; }
            #oppo .benefit { background:transparent; }
            #oppo .example { grid-column:2; }
            #oppo .mobile-label { display:block; padding-top:2px; color:var(--muted); font-size:13px; }
          }
        </style>
        <header class="page-head">
          <p class="eyebrow">第二部分 · 竞品方向与 OPPO 的机会</p>
          <h1 id="oppo-title">做个人助理，<em>OPPO 手里有什么？</em></h1>
          <p class="lead">互联网平台熟悉用户在自家服务里做过什么。用户看资料、写作业、锻炼、照顾家人时，OPPO 的手机、平板和手表就在手边。</p>
        </header>
        <div class="services panel">
          <table aria-labelledby="oppo-title">
            <colgroup><col class="role-col"><col class="capability-col"><col></colgroup>
            <thead><tr><th scope="col">个人服务</th><th scope="col">OPPO 设备能提供什么</th><th scope="col">交给「时时」，用户能少做什么？</th></tr></thead>
            <tbody>${advantages.map(item => `<tr>
              <th scope="row">${window.PA_ROLE(item.role)}</th>
              <td><span class="mobile-label" aria-hidden="true">OPPO 设备</span><span>${item.capability}</span></td>
              <td class="benefit"><span class="mobile-label" aria-hidden="true">交给时时</span><strong>${item.benefit}</strong><span class="example">${item.example}</span></td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="tradeoff"><strong>OPPO 的短板</strong>用户的对话偏好和收藏往往留在别家的平台，接入要靠授权，课程、题库和医生服务也需要专业伙伴。</p>
        <details class="speaker">
          <summary>查看本页讲稿与来源</summary>
          <div class="notes">
            ${advantages.map(item => `<p><b>${window.PA_ROLE(item.role)}</b>${item.note} ${item.sources.join(' · ')}</p>`).join('')}
            <p><b>相对互联网平台</b>团队调研里，有人用小豆把抖音收藏的视频整理进飞书，也有人看重它能沿用自己在豆包里积累的偏好。OPPO 要使用同样的资料，需要用户主动分享或平台开放授权。四项 PA 用法是我们的产品设计，设备能力以支持的机型、版本和授权范围为准。 ${source(report, '团队 PA 用户与竞品调研')}</p>
          </div>
        </details>`
    }
  );
})();
