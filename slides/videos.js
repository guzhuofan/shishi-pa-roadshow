(() => {
  'use strict';
  const folder = './video/';

  function stageSlide(scene) {
    let video;
    return {
      id: scene.id, chapter: 3, title: scene.role,
      html: `<div class="scene-stage">
        <div class="scene-stage-copy">
          <p class="scene-kind">第三部分 · 产品舞台</p>
          <h1 class="scene-headline">${scene.role}</h1>
          <dl class="scene-note">
            <div><dt>原来</dt><dd>${scene.before}</dd></div>
            <div><dt>${scene.afterLabel ?? '交给 PA 后'}</dt><dd>${scene.after}</dd></div>
          </dl>
          <p class="scene-status" role="status"></p>
        </div>
        <div class="scene-art"><div class="scene-phone" role="region" aria-label="${scene.role}演示手机">
          <video id="${scene.id}-video" aria-label="${scene.role}实录" controls playsinline preload="metadata"></video>
        </div></div>
      </div>`,
      init(section) {
        video = section.querySelector('video');
        video.addEventListener('error', () => {
          section.querySelector('.scene-status').textContent = '视频暂时无法播放，请刷新页面再试。';
        });
      },
      onEnter() {
        if (!video.hasAttribute('src')) video.src = `${folder}${scene.id}.mp4`;
        else if (video.currentTime > 0) video.currentTime = 0;
      },
      onLeave() { video.pause(); }
    };
  }
  window.PA_DECK.push(...window.PA_SCENARIOS.map(stageSlide));
})();
