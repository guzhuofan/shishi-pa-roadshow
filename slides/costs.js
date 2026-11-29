(() => {
  'use strict';

  const monthlyPrice = window.PA_PERSONAL_MEMBERSHIP.monthlyPrice;
  const numbers = new Intl.NumberFormat('zh-CN', {maximumFractionDigits: 2});
  const yuan = new Intl.NumberFormat('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const money = value => '¥' + yuan.format(value);
  const workloads = [
    {key: 'research', label: '调研助理', calls: 24, detail: '例如核对天池开放公告 20 次、发变更简报 2 次、回答追问 2 次。'},
    {key: 'tutor', label: '家庭教师', calls: 8, detail: '例如整理 8 道错题，各生成一张练习卡。'},
    {key: 'fitness', label: '健身教练', calls: 4, detail: '例如对照 4 次训练计划和记录，各生成一份小结。'},
    {key: 'health', label: '私人医生', calls: 1, detail: '例如把选定的测量记录和报告整理为 1 份复诊资料单。'}
  ];
  const assumptions = {
    paid: 1000, free: 9000, fixed: 10000, unit: 0.30, variable: 2,
    freeModel: 0.8, freeOther: 0.2, cheaper: 50, fewer: 25
  };
  for (const task of workloads) assumptions[task.key] = task.calls;

  function field(key, label, step = '0.01', max) {
    return `<label>${label}<input type="number" data-key="${key}" min="0" step="${step}" ${max === undefined ? '' : 'max="' + max + '"'} value="${assumptions[key]}" required></label>`;
  }
  function calculate(values, calls, modelRate) {
    const paidCost = calls * values.unit * modelRate + values.variable;
    const contribution = monthlyPrice - paidCost;
    const freeCost = values.free * (values.freeModel * modelRate + values.freeOther);
    const sharedCosts = freeCost + values.fixed;
    const balance = values.paid * contribution - sharedCosts;
    const monthlySurplus = values.paid > 0 ? balance / values.paid : null;
    return {
      paidCost, freeCost, balance, monthlySurplus,
      freeShare: values.paid > 0 ? freeCost / values.paid : null,
      fixedShare: values.paid > 0 ? values.fixed / values.paid : null,
      breakEven: values.paid > 0 ? paidCost + sharedCosts / values.paid : null,
      annualSurplus: monthlySurplus === null ? null : monthlySurplus * 12
    };
  }
  function minimumPrice(amount) {
    if (amount === null) return '无付费用户';
    // The minimum monthly fee has to cover costs even when they include fractions of a cent.
    const cents = amount * 100;
    return money(Math.ceil(cents - Math.abs(cents) * Number.EPSILON) / 100);
  }
  function magnitude(amount) {
    if (amount !== 0 && yuan.format(Math.abs(amount)) === '0.00') return '不足 ¥0.01';
    return money(Math.abs(amount));
  }
  function surplusText(amount) {
    return (amount < 0 ? '亏损 ' : '') + magnitude(amount);
  }
  function results(values) {
    const calls = workloads.reduce((total, task) => total + values[task.key], 0);
    const base = calculate(values, calls, 1);
    const modelRate = (1 - values.cheaper / 100) * (1 - values.fewer / 100);
    const improved = calculate(values, calls, modelRate);
    const amounts = [values.paid * monthlyPrice, ...Object.values(base), ...Object.values(improved)];
    if (amounts.some(value => value !== null && (!Number.isFinite(value) || Math.abs(value) > Number.MAX_SAFE_INTEGER / 100))) {
      return {summary: '<p>数值过大，请缩小输入后再试算。</p>', detail: ''};
    }
    function cell(amount) {
      return amount === null ? '—' : surplusText(amount);
    }
    function row(label, key) {
      return `<tr><th scope="row">${label}</th><td>${cell(base[key])}</td><td>${cell(improved[key])}</td></tr>`;
    }
    const detail = `<p>降本情景假设交付质量相同，每次模型费下降 ${numbers.format(values.cheaper)}%，调用次数减少 ${numbers.format(values.fewer)}%。其余成本沿用基准假设。</p>
      <table aria-label="基准与降本情景测算"><thead><tr><th scope="col">测算项目</th><th scope="col">基准</th><th scope="col">模型降本后</th></tr></thead><tbody>
        ${row('会员本人每月服务成本', 'paidCost')}
        ${row('每位会员分摊的免费服务成本', 'freeShare')}
        ${row('每位会员分摊的固定投入', 'fixedShare')}
        ${row('每位付费会员每月结余', 'monthlySurplus')}
        ${row('连续付费 12 个月的结余', 'annualSurplus')}
        ${row('全体免费用户月成本', 'freeCost')}
        ${row('所有用户合计月结余', 'balance')}
        <tr><th scope="row">覆盖所列成本的最低月价</th><td>${minimumPrice(base.breakEven)}</td><td>${minimumPrice(improved.breakEven)}</td></tr>
      </tbody></table>`;
    if (values.paid === 0) return {summary: '<p>暂无付费会员可分摊</p>', detail};

    const loss = base.monthlySurplus < 0;
    const price = numbers.format(monthlyPrice);
    const paying = numbers.format(values.paid);
    const free = numbers.format(values.free);
    const freeUnit = numbers.format(values.freeModel + values.freeOther);
    const freePerMember = values.free / values.paid;
    const freeExplanation = Number.isInteger(freePerMember)
      ? `每位会员分摊 ${numbers.format(freePerMember)} 位免费用户的成本，每位免费用户每月花 ${freeUnit} 元。`
      : `${free} 位免费用户 × 每人 ${freeUnit} 元，由 ${paying} 位付费会员分摊。`;
    const sign = loss ? '−' : '';
    const summary = `<p class="model-cohort">基准测算 · 假设本月有 ${paying} 位付费会员、${free} 位免费用户。</p>
      <div class="model-equation" aria-label="每位付费会员一个月的账">
        <div><span>一位会员交月费</span><strong>${price}<small>元</small></strong></div>
        <i aria-hidden="true">−</i>
        <div><span>承担三项成本</span><strong>${yuan.format(base.breakEven)}<small>元</small></strong></div>
        <i aria-hidden="true">=</i>
        <div class="model-result${loss ? ' is-loss' : ''}"><span>${loss ? '每月亏损' : '每月留下'}</span><strong>${sign}${yuan.format(Math.abs(base.monthlySurplus))}<small>元</small></strong></div>
      </div>
      <h2 class="model-cost-title">这 ${yuan.format(base.breakEven)} 元花在哪里？</h2>
      <dl class="model-costs">
        <div><dt>服务这位会员</dt><dd><strong>${yuan.format(base.paidCost)} 元</strong><p>调用模型 ${numbers.format(calls)} 次，每次 ${yuan.format(values.unit)} 元，再加 ${numbers.format(values.variable)} 元检索、存储等费用。</p></dd></div>
        <div><dt>支持免费用户</dt><dd><strong>${yuan.format(base.freeShare)} 元</strong><p>${freeExplanation}</p></dd></div>
        <div><dt>分摊团队开支</dt><dd><strong>${yuan.format(base.fixedShare)} 元</strong><p>每月研发和运营固定开支 ${numbers.format(values.fixed)} 元，分给 ${paying} 位付费会员。</p></dd></div>
      </dl>
      <p class="model-boundary">${base.monthlySurplus > 0
        ? `若每位会员每月待补的税费、退款、渠道分成和云电脑成本合计低于 ${yuan.format(base.monthlySurplus)} 元，订阅仍有盈余。`
        : '按这组假设，月费已没有余额覆盖待补的税费、退款、渠道分成和云电脑成本。'}</p>`;
    return {summary, detail};
  }

  const styles = `<style>
    #oppo-bill .page-head {margin-bottom:clamp(15px,2.8vh,32px)}
    #oppo-bill h1 {font-size:clamp(32px,3.05vw,58px)}
    #oppo-bill article {padding:clamp(16px,1.7vw,30px)}
    #oppo-bill .model-cohort,#oppo-bill details p,#oppo-bill .model-boundary {color:var(--body);font-size:clamp(13px,1.05vw,18px);line-height:1.55}
    #oppo-bill .model-equation {display:grid;grid-template-columns:1fr auto 1fr auto 1.12fr;align-items:center;gap:clamp(7px,1.5vw,28px);margin:10px 0 clamp(14px,2.4vh,27px)}
    #oppo-bill .model-equation>div {padding:12px clamp(7px,1.8vw,34px);min-width:0}
    #oppo-bill .model-equation span {display:block;color:var(--body);font-size:clamp(14px,1.18vw,21px)}
    #oppo-bill .model-equation strong {display:block;overflow-wrap:anywhere;font-size:clamp(35px,3.9vw,72px);line-height:1.12;font-variant-numeric:tabular-nums;letter-spacing:-.04em}
    #oppo-bill .model-equation i {color:#8195a9;font-weight:400;font-style:normal;font-size:clamp(20px,2vw,34px)}
    #oppo-bill .model-equation small {font-size:.34em;margin-left:.26em;letter-spacing:0}
    #oppo-bill .model-result {background:#edf3fb;border-radius:13px;color:#305e95}
    #oppo-bill .model-result.is-loss {background:#faf1ed;color:#914d32}
    #oppo-bill .model-cost-title {font-size:clamp(17px,1.4vw,25px);margin:0 0 8px}
    #oppo-bill .model-costs {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2.1vw,38px)}
    #oppo-bill .model-costs>div {border-top:1px solid #cfdaea;padding-top:8px}
    #oppo-bill .model-costs dt {font-weight:600;font-size:clamp(14px,1.12vw,20px)}
    #oppo-bill .model-costs dd strong {display:block;margin:4px 0;color:#365b85;font-size:clamp(19px,1.55vw,28px);font-variant-numeric:tabular-nums}
    #oppo-bill .model-costs dd p {color:var(--body);font-size:clamp(13px,1.04vw,18px);line-height:1.55}
    #oppo-bill .model-boundary {margin-top:clamp(12px,2vh,20px);padding-top:9px;border-top:1px solid var(--line)}
    #oppo-bill details p {margin-top:8px}
    #oppo-bill table {width:100%;border-collapse:collapse;font-size:clamp(13px,1vw,17px);font-variant-numeric:tabular-nums}
    #oppo-bill th,#oppo-bill td {text-align:right;border-bottom:1px solid var(--line);padding:clamp(6px,.95vh,10px) 6px;overflow-wrap:anywhere}
    #oppo-bill th:first-child {text-align:left}
    #oppo-bill th[scope=row] {font-weight:500}
    #oppo-bill [data-model-detail] {max-width:790px;margin-top:8px}
    #oppo-bill .model-options {display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:12px}
    #oppo-bill details {min-width:0}
    #oppo-bill details[open] {flex-basis:100%}
    #oppo-bill summary {font-size:14px;color:#3769ab;font-weight:600;padding:6px 0}
    #oppo-bill .model-fields {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px;margin:8px 0}
    #oppo-bill label {color:var(--body);font-size:13px;font-weight:600}
    #oppo-bill input {display:block;margin-top:4px;padding:7px 8px;width:100%;max-width:190px;border:1px solid #cbd8e6;border-radius:9px;background:#fff;color:var(--ink)}
    @media(min-width:801px) and (max-height:745px){
      #oppo-bill .page-head{margin-bottom:12px}
      #oppo-bill article{padding:15px 18px}
      #oppo-bill th,#oppo-bill td{padding-block:5px}
      #oppo-bill .model-equation{margin-block:6px 12px}
      #oppo-bill .model-equation>div{padding-block:8px}
      #oppo-bill .model-options{margin-top:8px}
    }
    @media(max-width:800px){#oppo-bill h1{font-size:clamp(29px,5.1vw,39px)}}
    @media(max-width:640px){
      #oppo-bill h1 span,#oppo-bill h1 em{display:inline-block}
      #oppo-bill article{padding:15px 12px}
      #oppo-bill .model-equation {grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:3px}
      #oppo-bill .model-equation>div{padding:8px 2px;text-align:center}
      #oppo-bill .model-equation strong{font-size:clamp(21px,5.7vw,34px)}
      #oppo-bill .model-equation span{font-size:12px}
      #oppo-bill .model-equation i{font-size:18px}
      #oppo-bill .model-costs {grid-template-columns:1fr;gap:10px}
      #oppo-bill .model-costs dd strong{display:inline-block}
      #oppo-bill th,#oppo-bill td{padding:7px 3px}
    }
  </style>`;
  window.PA_DECK.push({
    id: 'oppo-bill', chapter: 4, title: `一份 ${numbers.format(monthlyPrice)} 元的订阅，怎么赚钱？`,
    html: `${styles}<div class="model-page"><header class="page-head"><p class="eyebrow">第四部分 · 商业化</p>
      <h1><span>一份 ${numbers.format(monthlyPrice)} 元的订阅，</span><em>怎么赚钱？</em></h1></header>
      <article class="panel" aria-live="polite" data-oppo></article>
      <div class="model-options"><details><summary>调整四项月用量与模型效率</summary>
        <p>下列数值是每位付费用户一个计费月的平均模型调用假设。某项可以填 0；试点后按实际日志调整。</p>
        <div class="model-fields">${workloads.map(task => field(task.key, task.label + '（次／人／月）')).join('')}</div>
        <p>${workloads.map(task => task.label + '：' + task.detail).join(' ')}</p>
        <div class="model-fields">${field('cheaper','每次模型费下降（%）','0.01',100)}${field('fewer','同等交付所需调用减少（%）','0.01',100)}</div></details>
      <details><summary>调整人数、固定投入与成本单价</summary>
        <div class="model-fields">${field('paid','本月付费用户（人）','1')}${field('free','本月免费用户（人）','1')}${field('fixed','月固定研发与运营投入（元）')}${field('unit','每次模型费（元）')}${field('variable','付费用户其他变动成本（元／人／月）')}${field('freeModel','免费用户模型成本（元／人／月）')}${field('freeOther','免费用户其他变动成本（元／人／月）')}</div>
        <p>初始人数和成本均为情景假设。每次模型费含输入、输出和失败重试的平均费用；其他变动成本含检索、存储、投递与支持。</p></details>
      <details><summary>查看降本情景、年度结余与计算口径</summary><div data-model-detail></div>
        <p>每人月结余＝月费 − 本人服务成本 − 免费用户总成本 ÷ 付费人数 − 月固定投入 ÷ 付费人数。从赠期结束起，假设连续付费 12 个月、用量及用户结构稳定，年结余按未舍入的月值乘 12。</p>
        <p>最低月价取能覆盖上述成本的金额，向上取到分。付费及免费用户的模型费均乘以（1 − 单价降幅）×（1 − 调用量降幅），其余成本按原假设计入。</p></details></div></div>`,
    init(section) {
      const inputs = Array.from(section.querySelectorAll('[data-key]'));
      const output = section.querySelector('[data-oppo]');
      const detail = section.querySelector('[data-model-detail]');
      function update() {
        if (inputs.some(input => !input.validity.valid)) {
          output.innerHTML = '<p>请补全非负数值。人数须为整数，降幅范围为 0 至 100%。</p>';
          detail.replaceChildren();
          return;
        }
        const values = Object.fromEntries(inputs.map(input => [input.dataset.key, input.valueAsNumber]));
        const report = results(values);
        output.innerHTML = report.summary;
        detail.innerHTML = report.detail;
      }
      section.addEventListener('input', update);
      update();
    }
  });
})();
