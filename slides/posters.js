(() => {
  'use strict';

  const posters = [
    {
      name: '健身教练', task: '完成一次训练复盘', title: '我的本周训练小结', theme: 'training',
      content: `<p class="poster-figure"><strong>65</strong> 分钟</p>
        <p class="poster-caption">本周计划练三次，完成两次。</p>
        <dl class="poster-days">
          <div><dt>周二</dt><dd>30 分钟</dd></div>
          <div><dt>周四</dt><dd>未训练</dd></div>
          <div><dt>周六</dt><dd>35 分钟</dd></div>
        </dl>`
    },
    {
      name: '调研助理', task: '跟进一次出行变化并收到提醒', title: '我的长白山行程提醒', theme: 'travel',
      content: `<p class="poster-takeaway">周六上午，北景区仍可游览</p>
        <dl class="poster-list">
          <div><dt>天池主峰</dt><dd>暂缓开放</dd></div>
          <div><dt>北景区其他景点</dt><dd>照常开放</dd></div>
        </dl>`
    },
    {
      name: '家庭教师', task: '完成一次错题复练', title: '这次我独立做对了', theme: 'learning',
      content: `<p class="poster-figure"><strong>1</strong> 道同类题</p>
        <p class="poster-caption">上次卡在去括号的符号，这次换一道新题，我自己做对了。</p>
        <p class="poster-done">✓ 已完成错题复练</p>`
    },
    {
      name: '私人医生', task: '整理好一次复诊资料', title: '复诊准备完成', theme: 'checklist',
      content: `<ul class="poster-checklist">
          <li>选好本次要带的资料</li><li>按日期整理完毕</li><li>核对好携带清单</li>
        </ul>`
    }
  ];

  window.PA_CAMPAIGN_POSTERS = posters.map(({name, task, title, theme, content}) => ({
    name, task, title,
    html: `<article class="result-poster poster-${theme}" aria-label="${title}成果海报">
      <header><b>时时</b><span>${name}</span></header>
      <h3>${title}</h3>
      <div class="poster-body">${content}</div>
      <footer>任务成果海报 · 活动示例</footer>
    </article>`
  }));
})();
