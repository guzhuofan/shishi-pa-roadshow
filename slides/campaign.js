(() => {
  'use strict';

  const posters = window.PA_CAMPAIGN_POSTERS;
  const price = window.PA_PERSONAL_MEMBERSHIP.monthlyPrice;
  const couponTerms = '使用 1 张券可将整轮额度恢复到初始水平，已有任务和记忆保留。';

  function pageHeader(subtitle) {
    return `<header class="page-head">
      <p class="eyebrow">第四部分 · 商业化</p>
      <h1>运营策略</h1>
      <p class="campaign-subtitle">${subtitle}</p>
    </header>`;
  }

  const inviteTitle = '起步活动期注册享会员，邀请好友得券';
  const posterTitle = '完成指定任务，转发成果海报得券';
  const invitation = [
    {status: '好友已打开邀请', ticket: '等待好友设好首个任务', action: '演示好友注册', state: 'pending'},
    {status: '好友已注册，已获得 3 个月免费会员', ticket: '等待好友设好首个任务', action: '演示好友设好首个任务', state: 'pending'},
    {status: '好友已确认设定首个任务', ticket: '已发给邀请人 · 可择时使用', action: '使用额度重置券', state: 'earned'},
    {status: '邀请人的整轮额度已恢复到初始水平', ticket: '邀请人已使用', action: '重演邀请', state: 'used'}
  ];

  window.PA_DECK.push({
    id: 'campaign', chapter: 4, title: '运营策略｜' + inviteTitle,
    html: `<div class="campaign-page">
      ${pageHeader(inviteTitle)}
      <div class="campaign-grid campaign-launch">
        <section class="campaign-membership" aria-labelledby="campaign-offer-title">
          <h2 id="campaign-offer-title">起步活动期间，所有新用户注册即享</h2>
          <p class="campaign-free"><strong>3</strong><span>个月免费会员</span></p>
          <p>直接注册或受好友邀请注册，免费会员都从本人注册当天起算。</p>
          <p class="campaign-renew">开通时确认自动续费后，第 4 个月起按 <b>${price} 元/月</b>续费，可提前取消。</p>
        </section>
        <section class="campaign-card campaign-invitation" aria-labelledby="campaign-invite-title">
          <h2 id="campaign-invite-title">好友注册领会员，设好任务后邀请人得券</h2>
          <p>好友在起步活动期间通过你的邀请链接注册，同样立即获得 <strong>3 个月免费会员</strong>。好友确认设好第一个任务后，你获得 <strong>1 张额度重置券</strong>。</p>
          <div class="campaign-ticket" data-state="pending">
            <div><small data-ticket-state>${invitation[0].ticket}</small><strong>额度重置券</strong></div>
            <span class="campaign-stub">1 张</span>
          </div>
          <div class="campaign-invite-controls">
            <span role="status" data-invite-status>${invitation[0].status}</span>
            <button type="button" class="campaign-action" data-invite>${invitation[0].action}</button>
          </div>
          <p class="campaign-rule">每位新用户只触发一次。${couponTerms}</p>
        </section>
      </div>
    </div>`,
    init(section) {
      const button = section.querySelector('[data-invite]');
      const ticket = section.querySelector('.campaign-ticket');
      const status = section.querySelector('[data-invite-status]');
      let step = 0;
      button.addEventListener('click', () => {
        step = (step + 1) % invitation.length;
        const next = invitation[step];
        status.textContent = next.status;
        ticket.dataset.state = next.state;
        ticket.querySelector('[data-ticket-state]').textContent = next.ticket;
        button.textContent = next.action;
      });
    }
  }, {
    id: 'campaign-referral', chapter: 4, title: '运营策略｜' + posterTitle,
    html: `<div class="campaign-page">
      ${pageHeader(posterTitle)}
      <div class="campaign-grid campaign-workshop">
        <section class="campaign-task" aria-labelledby="campaign-task-title">
          <h2 id="campaign-task-title">四项活动任务，任选一项</h2>
          <fieldset class="campaign-picker"><legend>选择指定任务</legend>
            ${posters.map((item, i) => `<label><input type="radio" name="campaign-task" value="${i}"${i === 0 ? ' checked' : ''}><span>${item.name}</span></label>`).join('')}
          </fieldset>
          <p class="campaign-task-name" data-task></p>
          <p class="campaign-task-help">完成后，时时会把这次成果做成一张可以分享的海报。</p>
          <button type="button" class="campaign-action" data-complete>完成任务</button>
        </section>
        <div class="campaign-preview" role="region" aria-label="成果海报预览"></div>
      </div>
      <section class="campaign-share" aria-labelledby="campaign-share-title">
        <div>
          <h2 id="campaign-share-title">将成果海报转发到社交媒体，自己得 1 张额度重置券</h2>
          <p role="status" data-share-status></p>
        </div>
        <div class="campaign-share-controls">
          <button type="button" class="campaign-action" data-share disabled>演示已转发到社交媒体</button>
          <button type="button" class="campaign-replay" data-replay hidden>重演活动</button>
        </div>
      </section>
    </div>`,
    init(section) {
      const options = section.querySelector('.campaign-picker');
      const preview = section.querySelector('.campaign-preview');
      const complete = section.querySelector('[data-complete]');
      const share = section.querySelector('[data-share]');
      const replay = section.querySelector('[data-replay]');
      const progress = section.querySelector('[data-share-status]');
      const sharePanel = section.querySelector('.campaign-share');
      const completed = new Set();
      let selected = 0;
      let awardedFor = null;

      function render() {
        const poster = posters[selected];
        const ready = completed.has(selected);
        const awarded = awardedFor !== null;
        section.querySelector('[data-task]').textContent = poster.task;
        preview.innerHTML = ready ? poster.html : `<div class="campaign-placeholder">
          <p>成果海报预览</p><strong>${poster.title}</strong><span>完成任务后生成</span>
        </div>`;
        complete.disabled = ready;
        complete.textContent = ready ? '任务已完成' : '完成任务';
        share.disabled = !ready || awarded;
        sharePanel.classList.toggle('campaign-awarded', awarded);
        share.textContent = awarded ? '本轮已领券' : '演示已转发到社交媒体';
        replay.hidden = !awarded;
        progress.textContent = awarded
          ? `「${posters[awardedFor].title}」已在演示中转发，本人已获得 1 张额度重置券。${couponTerms}`
          : ready ? '海报已生成，转发后发券。' : '等待完成指定任务并转发海报。';
      }
      options.addEventListener('change', event => {
        selected = Number(event.target.value);
        render();
      });
      complete.addEventListener('click', () => {
        completed.add(selected);
        render();
        if (!share.disabled) share.focus({preventScroll:true});
      });
      share.addEventListener('click', () => {
        if (!completed.has(selected) || awardedFor !== null) return;
        awardedFor = selected;
        render();
        replay.focus({preventScroll:true});
      });
      replay.addEventListener('click', () => {
        completed.clear();
        awardedFor = null;
        selected = 0;
        options.querySelector('input').checked = true;
        render();
        options.querySelector('input').focus({preventScroll:true});
      });
      render();
    }
  });
})();
