(() => {
  const title = '时时怎样记住你，还能在你放下手机后继续办事？';
  const trip = window.PA_CHANGBAI;

  window.PA_DECK.push({
    id: 'pipeline', chapter: 5, title,
    html: `
      <link rel="stylesheet" href="slides/architecture.css">
      <article class="tech-page">
        <header class="page-head">
          <p class="eyebrow">第五部分 · 技术可行性</p>
          <h1>时时怎样记住你，<em>还能在你放下手机后继续办事？</em></h1>
        </header>

        <figure class="tech-architecture" aria-labelledby="tech-figure-title">
          <figcaption id="tech-figure-title">时时的端云架构方案 <span>赛题中的 Super-Agent 思路</span></figcaption>
          <ol class="tech-nodes">
            <li>
              <h2>手机上的「时时」</h2>
              <strong>用户交代目标，决定授权</strong>
              <p>确认可用的资料、关心的变化和提醒时间。随时可以改要求，或暂停任务。</p>
            </li>
            <li>
              <h2>Super-Agent</h2>
              <strong>拆任务、排时间、调工具</strong>
              <p>到点后，在用户的云电脑里调用检索和比对工具，按用户设定的条件决定是否提醒。</p>
            </li>
            <li>
              <h2>每人一台专属云电脑</h2>
              <strong>数据常驻，计算按需唤醒</strong>
              <p>保存本人授权的资料、偏好、任务进度和上次结果。调度服务在接到任务或到点时唤醒云电脑，做完即休眠。</p>
            </li>
          </ol>
          <div class="tech-return"><span>把结果和出处送回用户手机</span></div>
        </figure>

        <section class="tech-case" aria-label="长白山场景示例">
          <div>
            <h2><a href="#research">长白山行程 · 场景示例 ↗</a></h2>
            <blockquote>“${trip.ask}”</blockquote>
          </div>
          <div class="tech-delivery">
            <p>云电脑里存着周六的行程和上次公告。周五到点，Super-Agent 对照两版景区公告，发现变化正好影响看天池。</p>
            <p><b>手机收到</b>「${trip.summary}」附景区公告原文。</p>
          </div>
        </section>

        <footer class="tech-verification" aria-label="验证进度">
          <p><strong>原型已跑通</strong><span>本地确认任务，经用户同意保存偏好，并可回看、修改。 <a href="./demo/index.html" target="_blank" rel="noopener">查看原型</a></span></p>
          <p><strong>云端待验证</strong><span>用两个账号检验数据隔离，关闭应用后验证定时执行与提醒送达。实测每人每月存储费和每次任务运行成本。 <a href="https://help.aliyun.com/zh/wuying-workspace/billing-faq" target="_blank" rel="noopener">计费参考</a></span></p>
        </footer>
      </article>`
  });
})();
