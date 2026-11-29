(() => {
  'use strict';

  const pku = 'https://ciefr.pku.edu.cn/cbw/kyjb/e18f8d278fb64addbe87438379d75405.htm';
  const survey = './sources/survey.html';
  const sources = {
    participation: ['北大中国教育财政家庭调查 · 图 1', pku + '#:~:text=图1%202017'],
    education: ['北大中国教育财政家庭调查 · 表 16', pku + '#:~:text=表16%202021'],
    teacher: ['上海家教网 · 课时费参考标准', 'https://www.familyedu.sh.cn/fee.asp#:~:text=语文/数学/物理/生物/化学'],
    trainerBuyers: ['乐刻周年庆成交数据 · 北京商报采访', 'https://www.bbtnews.com.cn/2024/0604/517227.shtml#:~:text=每5个女性会员里面就有1个购买私教'],
    gymSales: ['三体云动、上海体育大学 · 私教成交与课包', 'https://www.styd.cn/blog/big_data/8428.html#:~:text=49.91%25'],
    gymTotal: ['三体云动 · 全国商业健身消费', 'https://www.styd.cn/blog/big_data/8416.html#:~:text=3827亿元'],
    gymMix: ['三体云动、上海体育大学 · 场馆营收构成', 'https://www.styd.cn/blog/big_data/8422.html#:~:text=50.95%25'],
    seniors: ['国家统计局 · 表 1', 'https://www.stats.gov.cn/xxgk/sjfb/tjgb2020/202602/t20260228_1962662.html#:~:text=32338'],
    doctorVisits: ['《中国全科医学》· 表 1', 'https://www.chinagp.net/CN/10.12114/j.issn.1007-9572.2025.0383#:~:text=定期上门随访服务'],
    privateDoctor: ['胡润品质养老报告 · 就诊渠道', 'https://res.hurun.net/file/20251217/20251217164744132.pdf#page=32'],
    followup: ['问卷折算明细 · 第 1、10 题', survey + '#q1'],
    frequency: ['问卷折算明细 · 第 4 题', survey + '#q4'],
    impact: ['问卷折算明细 · 第 7 题', survey + '#q7'],
    guosen: ['国信证券 · 表 14', 'https://pdf.dfcfw.com/pdf/H3_AP202408071639174813_1.pdf#page=22'],
    huatai: ['华泰研究 · 高中个性化辅导测算', 'https://finance.sina.com.cn/stock/stockzmt/2024-08-06/doc-inchsfmh8237346.shtml#:~:text=558亿元'],
    elderCare: ['京东健康 · 老人全年照护报价', 'https://www1.hkexnews.hk/listedco/listconews/sehk/2024/0426/2024042601462_c.pdf#page=10'],
    doctorMarket: ['Fortune Business Insights · 中国市场预测', 'https://www.fortunebusinessinsights.com/concierge-medicine-market-119087#:~:text=China%20Concierge%20Medicine%20Market']
  };
  const workbook = ['查看问卷、报价与测算', './sources/evidence.xlsx'];
  const order = [3, 0, 1, 4];
  const cases = {
    0: {
      task: '这道题孩子总做错，帮他讲明白。',
      demand: {
        scope: '中国大陆 · 2025 年教育财政家庭调查',
        measures: [
          {percent:20.1, label:'参加过学科类校外培训', base:'普通小学、初中和高中学生'},
          {percent:15.7, label:'接受过至少一科一对一辅导', base:'参加语数外培训、且授课形式可判定的学生'}
        ],
        refs: ['participation', 'education']
      },
      costSummary: '100–150 元／小时',
      bill: {label:'个人开支 · 首年测算', value:'4,150–6,150', unit:'元', subject:'给高中生补数学，每周 1 小时', detail:'上海家教网的大学生家教每小时 100–150 元。按 40 周算，另计首次服务费 150 元。', refs:['teacher']},
      market: {label:'全国市场 · 两家机构估算', value:'370–558', unit:'亿元', subject:'2023 年高中个性化辅导市场', detail:'国信证券估计为 370 亿元，华泰研究估计为 558 亿元，均含机构和个人提供的辅导。', refs:['guosen','huatai']}
    },
    1: {
      task: '看看我练的动作对不对，教我怎么改。',
      demand: {
        scope: '乐刻运动 · 2024 年“528”周年庆 · 平台成交记录',
        visual: `<div class="trainer-purchase">
          <div class="trainer-people" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          <h2>每 5 位乐刻女性会员中，<br><strong>有 1 位</strong>在活动期间买了私教课。</h2>
        </div>`,
        refs: ['trainerBuyers']
      },
      costSummary: '260 元／节',
      bill: {label:'个人开支 · 一年课费测算', value:'12,480', unit:'元', subject:'一年上 48 节私教课', detail:'按 2025 年平均成交价每节 260 元，每周一节，练 48 周。', refs:['gymSales']},
      market: {label:'行业参照 · 商业健身消费', value:'3,827', unit:'亿元', subject:'2025 年全国商业健身消费总额', detail:'含私教和会籍等，报告未单列全国私教总额。受调查的俱乐部每收入 100 元，约 51 元来自私教。', refs:['gymTotal','gymMix']}
    },
    3: {
      task: '替我盯住关心的话题，有新进展就告诉我。',
      demand: {
        scope: '2026 年 11 月团队问卷 · 实收 102 份，按 510 份等比例折算',
        measures: [
          {percent:79.4, label:'最近一个月反复查看同一话题的进展', base:'折算后，510 人中有 405 人'},
          {percent:55.6, label:'若有人代为整理，希望看到重要消息摘要', base:'405 位反复跟进者中有 225 人选择此项（可多选）'}
        ],
        refs: ['followup']
      },
      costSummary: '自己盯进展、核实消息',
      effort: [
        {label:'查看频率', value:'56.8', unit:'%', subject:'每天至少主动查一次进展', detail:'问卷实收 102 份。按 510 份折算，405 位反复跟进者中，120 人每天查看一次，110 人每天查看多次，共 230 人。', refs:['frequency']},
        {label:'跟进的代价', value:'32.1', unit:'%', subject:'多花时间查找、筛选或核实消息', detail:'按同一口径折算，405 位反复跟进者中有 130 人选择了这一项。', refs:['impact']}
      ]
    },
    4: {
      task: '给爸妈找位熟悉他们病史、能定期随访的医生。',
      demand: {
        scope: '老年人的随访需求与就医选择',
        visual: `<div class="doctor-data">
          <div class="doctor-population"><strong>3.23<small> 亿人</small></strong><p>2025 年末，全国 60 岁及以上人口</p></div>
          <dl class="doctor-findings">
            <div><dt>90.8%</dt><dd><b>认为自己需要家庭医生定期上门随访</b><small>2024 年宁夏农村调查 · 456 位受访老人中有 414 位</small></dd></div>
            <div><dt>23%</dt><dd><b>把私人医生列为偏好的就诊渠道</b><small>2025 年胡润调查 · 受访高净值银发人群</small></dd></div>
          </dl>
        </div>`,
        refs: ['seniors', 'doctorVisits', 'privateDoctor']
      },
      costSummary: '1,699 元／人／年',
      bill: {label:'个人开支 · 全年服务报价', value:'1,699', unit:'元', subject:'给一位老人请团队全年跟进健康', detail:'京东家医 2023 年老人照护套餐，单人 1,699 元，双人 2,999 元。', refs:['elderCare']},
      market: {label:'全国市场 · 2026 年预测', value:'17.7', unit:'亿美元', subject:'中国会员制私人医生服务', detail:'研究机构预测的全年收入，覆盖各年龄段的全科和专科服务。', refs:['doctorMarket']}
    }
  };
  const notes = [
    '不考虑价格，这些服务你需要吗？我们实收了 102 份问卷。把结果按 510 份等比例折算，有 405 人最近反复查过同一话题，其中 225 人希望有人帮忙挑出重要消息。健身也是一个例子，乐刻 2024 年周年庆期间，每五位女性会员中就有一位买了私教课。再想想父母。全国有 3.23 亿名 60 岁及以上老人。在宁夏 10 个村受访的 456 位老人中，414 位觉得需要家庭医生定期上门随访。另一项针对高净值银发人群的调查里，23% 把私人医生列为偏好的就诊渠道。两份调查询问了不同人群，全国愿意自费请私人医生的人数仍待调查。',
    '想象你在等一场考试开放报名。今天点开公告还没更新，明天还得记得再来看。把实收的 102 份问卷按 510 份折算，反复跟进同一话题的有 405 人，其中 230 人每天至少主动查看一次。问到跟进带来的最大影响，折算有 130 人选了多花时间查找、筛选或核实。用户想交出去的，是记着回来查、查完还要作判断的这份操心。再看另外三种服务。给孩子每周请一小时家教，上四十周，加上平台首次服务费，首年约四千到六千元。健身私教按每节两百六十元算，一年上四十八节就是一万两千四百八十元。为老人安排全年健康跟进，京东家医曾给出每位老人每年一千六百九十九元的报价。'
  ];
  function link([label, url]) {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  }
  function demandChart(record) {
    const bars = record.measures?.map(({percent, label, base}) => `<div class="demand-measure">
      <div class="demand-line"><div><h2>${label}</h2><p class="demand-base">${base}</p></div>
      <strong class="demand-value">${percent.toFixed(1)}<small>%</small></strong></div>
      <div class="demand-track" aria-hidden="true"><i style="width:${percent}%"></i></div></div>`).join('');
    return `<p class="market-scope">${record.scope}</p>${record.visual ?? `<div class="demand-bars">${bars}</div>`}
      <footer class="market-refs">${record.refs.map(key => link(sources[key])).join('')}</footer>`;
  }
  function costPanel(record) {
    const blocks = record.effort ?? [record.bill, record.market];
    return blocks.map(({label, value, unit, subject, detail, refs}) =>
      `<section class="cost-block"><div class="cost-label">${label}</div>
        <p class="cost-amount">${value}<span>${unit}</span></p>
        <h2>${subject}</h2><p class="cost-detail">${detail}</p>
        <footer class="market-refs">${refs.map(key => link(sources[key])).join('')}</footer></section>`
    ).join('');
  }
  const style = `<style>
    .market-page {width:100%}
    .market-page .page-head {margin-bottom:clamp(15px,3vh,34px)}
    .market-layout {display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(22px,3.5vw,64px);align-items:start}
    .market-choices {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
    .market-choice {min-width:0;display:grid;align-content:start;gap:9px;text-align:left;border:1px solid transparent;border-radius:17px;padding:clamp(12px,1vw,18px);background:transparent}
    .market-choice[aria-pressed=true] {background:white;border-color:#a9bfdc;box-shadow:0 6px 20px #324b6810}
    .market-choice:hover {background:#ffffffc9}
    .market-choice .role-mark {font-size:clamp(15px,1.18vw,21px);gap:7px}
    .market-choice .role-icon {width:1.85em;height:1.85em}
    .market-choice small {font-size:clamp(13px,1.04vw,17px);color:var(--body);line-height:1.55}
    .market-panel {display:flex;flex-direction:column;align-items:flex-start;padding:clamp(20px,2.2vw,38px);box-shadow:0 12px 42px #3348620b}
    .market-panel>* {max-width:100%}
    .market-scope {color:#536d88;font-size:clamp(13px,1.02vw,17px);line-height:1.55}
    .market-panel h2 {font-size:clamp(21px,1.75vw,33px);margin:5px 0 0;line-height:1.4;text-wrap:pretty}
    :is(#opening,#prices) .market-layout {align-items:stretch}
    :is(#opening,#prices) .market-layout>div:last-child {display:grid}
    :is(#opening,#prices) .market-choices {grid-template-rows:repeat(2,minmax(0,1fr));gap:clamp(8px,1vw,16px)}
    :is(#opening,#prices) .market-choice {align-content:center;background:#ffffff70;border-color:#dde6ef}
    :is(#opening,#prices) .market-choice:hover {background:white;border-color:#bacde3}
    :is(#opening,#prices) .market-choice[aria-pressed=true] {background:white;border-color:#87a9d7}
    :is(#opening,#prices) .market-panel {display:grid;grid-template-columns:minmax(0,1fr);align-items:stretch}
    /* All four charts size the same grid cell, including when their text wraps. */
    #opening .demand-layer {grid-area:1 / 1;min-width:0;display:grid;grid-template-rows:auto 1fr auto;align-items:center}
    #opening .demand-layer[inert] {visibility:hidden}
    :is(#opening,#prices) .tone-4 {--role-ink:#497780;--role-fill:#e2f0f0}
    .trainer-purchase {padding:clamp(18px,3vh,34px) 0 6px}
    .trainer-people {display:flex;gap:clamp(10px,1.2vw,22px);margin:0 0 clamp(12px,2vh,22px)}
    .trainer-people i {display:grid;justify-items:center;gap:3px;color:#d8e2ef}
    .trainer-people i:first-child {color:#477cbc}
    .trainer-people i::before,.trainer-people i::after {content:"";display:block;background:currentColor}
    .trainer-people i::before {width:clamp(14px,1.4vw,23px);aspect-ratio:1;border-radius:50%}
    .trainer-people i::after {width:clamp(29px,2.8vw,46px);height:clamp(17px,1.7vw,27px);border-radius:45% 45% 16% 16%}
    .trainer-purchase h2 {line-height:1.55;font-size:clamp(20px,1.8vw,32px);font-weight:580}
    .trainer-purchase h2 strong {color:#376bb1}
    .doctor-data {width:100%;margin-top:9px}
    .doctor-population {display:flex;align-items:baseline;gap:4px 14px;flex-wrap:wrap}
    .doctor-population strong {font-size:clamp(34px,3.2vw,58px);font-weight:630;line-height:1.12;letter-spacing:-.045em;color:#376bb1}
    .doctor-population strong small {font-size:.42em;letter-spacing:0}
    .doctor-population p,.doctor-findings small {color:var(--muted);font-size:clamp(12px,.98vw,16px);line-height:1.55}
    .doctor-findings {margin-top:clamp(10px,1.6vh,20px)}
    .doctor-findings>div {display:grid;grid-template-columns:4.6em minmax(0,1fr);gap:8px;align-items:baseline;padding:9px 0 6px;border-top:1px solid var(--line);font-size:clamp(17px,1.32vw,24px)}
    .doctor-findings dt {font-size:1.36em;font-weight:620;letter-spacing:-.035em;color:#376bb1;font-variant-numeric:tabular-nums}
    .doctor-findings dd b {display:block;font-weight:590;line-height:1.35}
    .doctor-findings small {display:block;margin-top:2px}
    .demand-bars {width:100%;display:grid;gap:clamp(16px,2.5vh,29px);margin:clamp(14px,2vh,25px) 0 4px}
    .demand-line {display:flex;align-items:baseline;justify-content:space-between;gap:12px}
    .demand-line h2 {margin:0;font-size:clamp(18px,1.42vw,27px);line-height:1.4}
    .demand-base {color:var(--muted);font-size:clamp(12px,.95vw,16px);line-height:1.55;margin-top:4px}
    .demand-value {white-space:nowrap;font-size:clamp(32px,3.1vw,56px);letter-spacing:-.045em;color:#386cb1;line-height:1;font-weight:620;font-variant-numeric:tabular-nums}
    .demand-value small {font-size:.48em;margin-left:.13em;font-weight:500}
    .demand-track {height:8px;width:100%;background:#e5ecf4;border-radius:9px;overflow:hidden;margin-top:10px}
    .demand-track i {display:block;height:100%;background:#648dca;border-radius:inherit}
    @media(max-width:640px){.demand-line{gap:8px}.demand-value{font-size:31px}.demand-line h2{font-size:17px}}
    .market-refs,.market-foot {display:flex;gap:5px 14px;flex-wrap:wrap;align-items:baseline;font-size:clamp(12px,.92vw,15px);line-height:1.55}
    .market-refs {margin-top:15px}
    .market-foot {margin-top:18px}.market-foot summary {color:#375f96}.market-foot details[open] {flex-basis:100%}
    .market-foot details p {max-width:78ch;margin-top:6px;color:var(--body)}
    #prices .lead {max-width:none}
    #prices .cost-layer {grid-area:1/1;min-width:0;display:grid;align-content:center}
    #prices .cost-layer[inert] {visibility:hidden}
    #prices .cost-block {display:grid;grid-template-columns:minmax(165px,.85fr) minmax(0,1.15fr);column-gap:clamp(14px,1.5vw,28px);align-items:baseline;padding:clamp(11px,1.6vh,20px) 0}
    #prices .cost-block + .cost-block {border-top:1px solid var(--line)}
    #prices .cost-block:first-child {padding-top:0}
    #prices .cost-block:last-child {padding-bottom:0}
    #prices .cost-label {grid-column:1/-1;color:#536d88;font-size:clamp(12px,1vw,16px);line-height:1.5;margin-bottom:4px}
    #prices .cost-amount {grid-column:1;grid-row:2/4;align-self:start;font-size:clamp(30px,2.95vw,55px);font-weight:630;letter-spacing:-.055em;color:#376bb1;line-height:1.22;font-variant-numeric:tabular-nums}
    #prices .cost-amount span {display:inline-block;margin-left:.3em;font-size:.4em;font-weight:530;letter-spacing:0;color:#526982;white-space:nowrap}
    #prices .cost-block h2 {grid-column:2;margin:0;font-size:clamp(16px,1.22vw,22px);line-height:1.45}
    #prices .cost-detail {grid-column:2;margin-top:3px;color:var(--body);font-size:clamp(13px,.97vw,16px);line-height:1.5}
    #prices .cost-block .market-refs {grid-column:1/-1;margin-top:7px}
    @media(max-width:1080px) and (min-width:641px){#prices .cost-block{grid-template-columns:minmax(124px,.8fr) minmax(0,1.2fr)}#prices .cost-amount{font-size:clamp(24px,2.75vw,30px)}}
    @media(max-width:640px){#prices .cost-block{display:block}#prices .cost-amount{margin:2px 0 3px;font-size:30px}#prices .cost-block h2{font-size:16px}#prices .cost-block .market-refs{margin-top:4px}}
    @media(min-width:901px){.deck-page:has(.market-page){align-content:start;padding-top:clamp(15px,5vh,70px)}}
    @media(max-width:900px){.market-layout{grid-template-columns:minmax(0,.77fr) minmax(0,1.23fr);gap:16px}.market-choice{padding:9px}}
    @media(max-width:640px){.market-page h1 em{display:block}.market-layout{grid-template-columns:minmax(0,1fr);gap:12px}.market-choice{border-color:var(--line);padding:9px;gap:4px}.market-choice small{font-size:12px}.market-panel{padding:17px}.market-foot{margin-top:12px}}
  </style>`;
  // Keep the chosen role when moving between the question and its price.
  let selected = order[0];
  const pages = [
    {id:'opening', title:'不考虑价格，这些服务你需要吗？', heading:'不考虑价格，<em>这些服务你需要吗？</em>', lead:'有人为孩子请家教，为自己请私教。等父母年纪大了，也希望有位医生能定期看看他们。'},
    {id:'prices', title:'你需要付出什么？', heading:'你需要<em style="display:inline">付出什么？</em>', lead:'自己盯进展，时间花在反复查看和核实消息上。请家教、健身教练或私人医生，费用按课时或服务周期累积。'}
  ];
  pages.forEach((slide, index) => {
    const prices = index === 1;
    const choices = order.map(role => `<button type="button" class="market-choice" data-role="${role}" aria-controls="${slide.id}-data" aria-pressed="false">${window.PA_ROLE(role)}<small>${prices ? cases[role].costSummary : cases[role].task}</small></button>`).join('');
    const kind = prices ? 'cost' : 'demand';
    const layers = order.map(role => `<div class="${kind}-layer" data-${kind}="${role}"${role === selected ? '' : ' inert'}>${prices ? costPanel(cases[role]) : demandChart(cases[role].demand)}</div>`).join('');
    function render(page) {
      page.querySelectorAll('[data-role]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.role) === selected)));
      page.querySelectorAll(`[data-${kind}]`).forEach(layer => { layer.inert = Number(layer.dataset[kind]) !== selected; });
    }
    window.PA_DECK.push({id:slide.id, chapter:1, title:slide.title,
      html:`${index === 0 ? style : ''}<div class="market-page"><header class="page-head"><p class="eyebrow">第一部分 · 市场机会</p><h1>${slide.heading}</h1><p class="lead">${slide.lead}</p></header>
      <div class="market-layout"><div class="market-choices" role="group" aria-label="选择服务角色">${choices}</div><div><article id="${slide.id}-data" class="market-panel panel" aria-live="polite">${layers}</article></div></div>
      <div class="market-foot"><details><summary>查看本页讲稿</summary><p>${notes[index]}</p></details>${prices ? link(workbook) : ''}</div></div>`,
      init(page) {
        page.querySelectorAll('[data-role]').forEach(button => button.addEventListener('click', () => {
          selected = Number(button.dataset.role);
          render(page);
        }));
        render(page);
      },
      onEnter: render
    });
  });

  const handoffs = [
    {role:3, title:'替我盯住报名公告', result:'按约定时间查看考试官网，把最新公告和报名时间整理成简报。', source:['Perplexity 定时任务', 'https://www.perplexity.ai/changelog/what-we-shipped-july-18th#:~:text=Labs%2C%20Sources%2C%20and%20Models%20in%20Tasks']},
    {role:0, title:'陪孩子弄懂一道错题', result:'拍下做错的题，让 AI 一步步提示，再出一道同类题让孩子自己试。', source:['ChatGPT 学习模式', 'https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt']},
    {role:1, title:'帮我看看动作怎么改', result:'在支持动作识别的跟练课里，跟着屏幕做动作，当场看到调整建议。', source:['华为智慧屏 AI 健身', 'https://consumer.huawei.com/cn/support/content/zh-cn00977206/']},
    {role:4, title:'备好爸妈的复诊资料', result:'经父母同意，把平时的测量记录和历次检查报告归到一起，复诊时带给医生。', source:['蚂蚁阿福家庭健康档案', 'https://www.antgroup.com/news-media/press-releases/1765785600000']}
  ];

  window.PA_DECK.push({
    id:'handoffs', chapter:1, title:'这些个人服务，今天就能交给 AI',
    html:`
      <style>
        #handoffs .lead {max-width:none;text-wrap:pretty}
        #handoffs .task-list {list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,1.15vw,20px)}
        #handoffs .task-list li {display:flex;flex-direction:column;align-items:flex-start;padding:clamp(16px,1.65vw,28px);border:1px solid var(--line);border-radius:18px;background:var(--paper)}
        #handoffs .role-mark {font-size:clamp(14px,1.06vw,18px);gap:7px}
        #handoffs .tone-4 {--role-ink:#497780;--role-fill:#e2f0f0}
        #handoffs .task-list h2 {margin:clamp(15px,2.6vh,26px) 0 8px;font-size:clamp(17px,1.5vw,27px);line-height:1.4;text-wrap:balance}
        #handoffs .task-list p {margin-bottom:clamp(14px,2.3vh,25px);color:var(--body);font-size:clamp(14px,1.06vw,19px);line-height:1.65}
        #handoffs .task-list a {margin-top:auto;font-size:clamp(12px,.89vw,15px);line-height:1.5}
        #handoffs .opportunity {margin-top:clamp(14px,2.3vh,26px);padding:clamp(14px,1.4vw,24px) clamp(18px,1.8vw,30px);border-left:3px solid var(--blue);background:#ebf2fb;border-radius:0 14px 14px 0}
        #handoffs .opportunity h2 {margin-bottom:4px;font-size:clamp(18px,1.4vw,25px);line-height:1.4}
        #handoffs .opportunity p {color:var(--body);font-size:clamp(14px,1.12vw,20px);line-height:1.6}
        @media(min-width:901px){#handoffs{padding-top:clamp(15px,3vh,40px)}}
        @media(max-width:1000px){#handoffs .task-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:640px){#handoffs .task-list{gap:9px}#handoffs .task-list li{padding:13px}#handoffs .task-list h2{font-size:16px;margin:12px 0 6px}#handoffs .task-list p{font-size:13px;line-height:1.5}}
        @media(max-width:370px){#handoffs .task-list{grid-template-columns:minmax(0,1fr)}}
      </style>
      <div class="market-page">
        <header class="page-head">
          <p class="eyebrow">第一部分 · 市场机会</p>
          <h1>这些个人服务，<em>今天就能交给 AI</em></h1>
          <p class="lead">今天的 AI 可以成为每个人的私人助理（Personal Agent）。你告诉它想办什么事，它就能根据你的资料和进度，帮你一步步完成。</p>
        </header>
        <ul class="task-list" aria-label="四种个人服务及已有产品实例">
          ${handoffs.map(task => `<li>${window.PA_ROLE(task.role)}<h2>${task.title}</h2><p>${task.result}</p>${link(task.source)}</li>`).join('')}
        </ul>
        <section class="opportunity"><h2>让更多人用得起个人服务</h2>
          <p>有了 AI，已经在用这些服务的人可以少花钱，过去请不起专人的人也有机会用上。</p>
        </section>
        <div class="market-foot"><details><summary>查看本页讲稿</summary>
          <p>前面算了两种代价。有的事得自己反复花时间，比如每天查考试公告。有的事得专门花钱约人，比如请教练看看动作。今天，已经有产品能按时查公告、陪孩子练错题、在跟练时给反馈，也能在爸妈同意后把复诊资料收齐，交给医生判断。这些都是一个人可以托付给 AI 的具体事情。</p>
          <p>我们想做的 Personal Agent，就是让一个人遇到不同的事，都可以找自己的助理。已经在买服务的人，可以先把其中一部分交给它。如果它能用更低的成本做好这些事，原先嫌贵而放弃的人也可能成为用户。接下来看看，大家已经怎样用 PA，OPPO 又能帮他们多做哪一步。</p>
        </details></div>
      </div>`
  });
})();
