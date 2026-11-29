(() => {
  const demo = './demo/index.html?mode=roadshow';

  window.PA_DECK.push({
    id: 'meet-shishi', chapter: 3, title: '你好，我是时时',
    html: `<div class="scene-stage">
      <div class="meet-copy-slot">
        <div class="meet-copy">
          <p class="scene-kind">第三部分 · 产品舞台</p>
          <h1>你好，我是<em>时时</em></h1>
          <p class="lead">从第一次见面，到记住你的习惯。</p>
          <div class="meet-tools">
            <button type="button" data-restart>重新演示</button>
            <details><summary>查看本页讲稿</summary>
              <ol>
                <li>点「你好，时时」，现场输入一个称呼，选择回答风格、兴趣和提醒节奏。应用关联可点「暂不关联，之后再说」。</li>
                <li>让评委看见时时叫出刚填的名字。进入「找时时」，输入「记住，以后先告诉我结论」，确认保存。</li>
                <li>打开「我的」里的记忆与偏好，找到刚才那句话。你也可以现场修改它。</li>
              </ol>
              <p>现在时时知道该怎么和我相处了。接下来，我把一件需要连续盯几天的事交给它。</p>
            </details>
          </div>
        </div>
      </div>
      <div class="scene-art">
        <div class="scene-phone meet-phone">
          <iframe title="时时 · 初次见面交互演示"></iframe>
        </div>
      </div>
    </div>`,
    init(section) {
      const phone = section.querySelector('.meet-phone');
      const frame = phone.querySelector('iframe');
      // Keep the prototype at phone resolution while scaling it for the projector.
      new ResizeObserver(([entry]) => {
        const {width, height} = entry.contentRect;
        if (!width) return;
        const scale = width / 390;
        frame.style.height = `${height / scale}px`;
        frame.style.transform = `scale(${scale})`;
      }).observe(phone);
      section.querySelector('[data-restart]').addEventListener('click', () => {
        frame.src = demo;
      });
    },
    onEnter(section) {
      const frame = section.querySelector('iframe');
      if (frame.hasAttribute('src')) return;
      // Match the next video's position when its wrapped caption determines the row height.
      const caption = section.nextElementSibling?.querySelector('.scene-stage-copy')?.cloneNode(true);
      if (caption) {
        caption.classList.add('meet-size-reference');
        caption.inert = true;
        section.querySelector('.meet-copy-slot').append(caption);
      }
      frame.src = demo;
    },
    onLeave(section) {
      section.querySelector('iframe').contentWindow.postMessage('shishi-roadshow-leave', '*');
    }
  });
})();
