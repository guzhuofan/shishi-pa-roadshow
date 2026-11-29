(() => {
  'use strict';

  const peers = [
    {name: '字节小豆', plan: '标准套餐', monthlyPrice: 68, url: 'https://apps.apple.com/cn/app/id6815582077'},
    {name: '百度搭子', plan: '个人 Pro · 次月起', monthlyPrice: 65, url: 'https://www.dumate.cn/'},
    {name: 'Kimi', plan: 'Go', monthlyPrice: 49, url: 'https://www.kimi.com/help/membership/membership-pricing'},
    {name: '纳米 AI', plan: 'VIP', monthlyPrice: 49, url: 'https://apps.apple.com/cn/app/id6737763506'},
    {name: '阶跃 AI', plan: '入门版', monthlyPrice: 39, url: 'https://apps.apple.com/cn/app/id6502382318'}
  ];
  const totalPrice = peers.reduce((sum, peer) => sum + peer.monthlyPrice, 0);
  const monthlyPrice = Math.round(totalPrice * 100 / peers.length) / 100;
  window.PA_PERSONAL_MEMBERSHIP = Object.freeze({ monthlyPrice });
  const dailyPrice = (monthlyPrice / 30).toFixed(2);

  const paidServices = [
    {
      role: 0,
      feeLabel: '请家教', amount: '100–150', unit: '元/小时',
      context: '上海高中数学，大学生家教参考价。',
      result: '你设定学习目标，时时为孩子安排学习计划。',
      detail: '时时结合孩子学过的内容和常错的题，主动在平板上安排每天的练习，再按当天的表现调整第二天学什么。你在手机上就能看到孩子的进步。',
      source: '上海家教网',
      url: 'https://www.familyedu.sh.cn/fee.asp'
    },
    {
      role: 1,
      feeLabel: '请私教', amount: '260', unit: '元/节',
      context: '2025 年全国私教课平均成交价。',
      result: '时时指导你的训练动作。',
      detail: '它还会结合你的增肌目标、实际训练量和饮食记录，调整下周怎么练、怎么吃。',
      source: '三体云动 · 行业报告',
      url: 'https://www.styd.cn/blog/big_data/8428.html'
    },
    {
      role: 4,
      feeLabel: '老人全年照护', amount: '1,699', unit: '元/人/年',
      context: '京东家医单人套餐，2023 年报价。',
      result: '你的时时帮你持续关注爸妈的身体状况。',
      detail: '它会定期向爸妈各自的时时了解近况。发现异常时，它会主动告诉你谁的哪项健康记录和平时不同，并给你和爸妈相应的健康建议。',
      source: '京东健康 · 报告第 10 页',
      url: 'https://www1.hkexnews.hk/listedco/listconews/sehk/2024/0426/2024042601462_c.pdf#page=10'
    }
  ];

  const sharedFee = `时时会员 <strong>${monthlyPrice} 元/月</strong><small>四个场景共用</small>`;
  const paidRows = paidServices.map(service => `<tr>
    <th scope="row">${window.PA_ROLE(service.role)}</th>
    <td><span class="member-column-label" aria-hidden="true">人工报价</span>
      <p class="member-rate">${service.feeLabel} <strong>${service.amount} <small>${service.unit}</small></strong></p>
      <p class="member-source">${service.context} <a class="member-reference" href="${service.url}" target="_blank" rel="noopener" aria-label="查看${service.source}的报价来源" title="${service.source}">来源&nbsp;↗</a></p></td>
    <td class="member-task"><span class="member-column-label" aria-hidden="true">会员内的服务</span>
      <strong class="member-result">${service.result}</strong>
      <p class="member-action">${service.detail}</p></td>
  </tr>`).join('');
  const plans = peers.map(peer => `<li><span><a href="${peer.url}" target="_blank" rel="noopener">${peer.name} ↗</a>
    <small>${peer.plan}</small></span><b>${peer.monthlyPrice} 元/月</b></li>`).join('');

  window.PA_DECK.push({
    id: 'user-bill', chapter: 4, title: '有了时时，你能省下什么？',
    html: `<header class="page-head member-head">
      <p class="eyebrow">第四部分 · 商业化</p>
      <h1>有了时时，<em>你能省下什么？</em></h1>
    </header>
    <div class="member-grid">
      <section class="member-offer" aria-labelledby="member-offer-title">
        <h2 id="member-offer-title">时时个人会员 <small>拟定月价</small></h2>
        <p class="member-price"><strong>${monthlyPrice}</strong><span>元/月</span></p>
        <p class="member-coverage">一个账号，四个场景</p>
        <p class="member-daily">按 30 天折算，约 ${dailyPrice} 元/天。</p>
      </section>
      <section class="panel member-services" aria-label="四个场景里用户前后的投入">
        <table aria-label="调研助理前后的投入"><thead><tr><th scope="col">场景</th><th scope="col">原来的投入</th><th scope="col">有了时时后的投入</th></tr></thead>
          <tbody><tr><th scope="row">${window.PA_ROLE(3)}</th>
            <td><span class="member-column-label" aria-hidden="true">原来的投入</span><p class="member-action">出发前反复刷景区公告，自己判断天池关闭会不会影响周六的行程。</p></td>
            <td class="member-task"><span class="member-column-label" aria-hidden="true">有了时时后的投入</span><p class="member-action">交代一次出行时间和目的地，有变化时看提醒，再决定要不要改行程。</p></td>
          </tr></tbody></table>
        <table class="member-paid" aria-label="三项人工服务报价与会员交付">
          <caption class="member-mobile-fee">${sharedFee}</caption>
          <thead><tr><th scope="col">场景</th><th scope="col">人工服务报价</th><th class="member-fee-heading" scope="col">${sharedFee}</th></tr></thead>
          <tbody>${paidRows}</tbody></table>
        <p class="member-scope">家教授课、私教带练及医疗服务按实际使用另付。</p>
      </section>
      <section class="panel member-peers" aria-labelledby="member-peers-title">
        <h2 id="member-peers-title">国内个人助手的入门会员月费</h2>
        <ul>${plans}</ul>
        <p class="member-delta"><span>${peers.length} 款常规续费价的平均值</span><strong>${monthlyPrice} 元/月</strong></p>
      </section>
    </div>
    <details class="member-notes"><summary>查看本页讲稿与定价依据</summary>
      <p>周六想去看天池，过去要反复刷公告。用上时时，出发时间和目的地交代一遍，有变化再看一眼，自己决定怎么走。团队实收 102 份问卷。按 510 份等比例折算，405 位反复跟进者中有 230 位每天至少主动查看一次，占 56.8%。<a href="./sources/survey.html#q4" target="_blank" rel="noopener">问卷折算明细 · 第 4 题 ↗</a></p>
      <p>比如，你在手机上给孩子定个目标：「这周学会这一单元的英语单词。」时时先看孩子已经会哪些、哪些总记错，再主动排好这一周的练习。孩子今天在平板上做完，时时就调整明天的内容。到周五，你能看到孩子已经掌握了哪些词。</p>
      <p>想增肌的人，可以让时时指导训练动作。每周结束，时时根据他实际完成的训练和吃过的饭，调整下一周的训练与饮食计划。</p>
      <p>在我们的产品设想里，你的时时会定期和爸爸、妈妈各自的时时沟通，把他们近期的健康记录和各自平时的情况作比较。有异常变化时，它会告诉你谁的哪项记录值得关注，也会给爸妈相应的健康建议，让他们知道接下来该留意什么。上面四个场景共用一份拟定每月 ${monthlyPrice} 元的个人会员。</p>
      <p>取各品牌在中国大陆面向个人的入门付费档，每款计一次。按公开的人民币连续包月常规价计算，（${peers.map(peer => peer.monthlyPrice).join('＋')}）÷ ${peers.length} ＝ ${monthlyPrice} 元/月。百度搭子首月优惠 29.9 元，取次月续费价。免费档、年付折月价和首月优惠均不计入。这是样本报价均值，未按销量加权。价格核对日期为 2026 年 11 月 29 日。<a href="https://chat.stepfun.com/subscription/membership-benefits-explanation" target="_blank" rel="noopener">阶跃入门版按月订阅说明 ↗</a></p>
      <p>试点看用户在赠期结束后有多少人实际续费，以及每位会员的实际服务成本。<a href="#oppo-bill">看每位付费会员每月能给 OPPO 留下多少钱 →</a></p>
    </details>`
  });
})();
