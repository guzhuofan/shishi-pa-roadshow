(() => {
  'use strict';

  window.PA_CHANGBAI = Object.freeze({
    ask: '我周六上午去长白山北景区，想看天池。帮我盯着开放情况，有影响行程的变化再告诉我。',
    published: '周五 17:40',
    delivery: '周五 18:00',
    summary: '周六上午天池主峰暂缓开放，北景区其他景点照常开放。',
    question: '那我周六上午还能进北景区吗？',
    answer: '可以。暂缓开放的是天池主峰，北景区其他景点照常开放。主峰恢复时间还没公布，我会继续帮你盯。',
    announcement: '周六上午，北景区天池主峰暂缓开放，北景区其他景点照常开放。主峰恢复开放时间另行通知。'
  });

  const scenarios = [
    {
      id: 'research', roleIndex: 3, role: '调研助理',
      before: '出发前，我得反复刷景区公告。看到「暂缓开放」，还得自己弄清楚，影响的是看天池，还是整个北景区行程。',
      after: '把出行时间和想去的地方告诉时时。影响行程时，它会主动发来简报；我可以直接在简报里问「那我周六还能去哪儿？」'
    },
    {
      id: 'tutor', roleIndex: 0, role: '家庭教师',
      before: '小禾在平板上做作业。我得翻好几天的记录，才看得出她哪类题总错，还得自己找题，陪她再练一遍。',
      afterLabel: '交给时时后',
      after: `<p>我的手机和小禾的平板登录<strong>同一个时时账号</strong>。我选好她的练习本，就能在手机上问时时「她最近总错在哪儿」，也能交代一句「这周每天陪她练英语」。</p>
        <p><strong>平板上的时时</strong>根据她常犯的错安排练习，再按她每天的表现调整。到了周五，时时把她做过的题发到我手机上，我一看就知道，哪些她已经能独立做对，哪些还需要帮忙。</p>`,
      ask: '孩子昨天又错了一道去括号题。帮我看看错在哪儿，再出一道同类题给她练练。',
      inputLabel: '家长选中的作业 · 示例',
      input: '原题　8 − (3 − 2) = ?<br>孩子写的　8 − 3 − 2 = 3',
      stages: ['交代这道错题', '看看错在哪', '做一道同类题'],
      firstAction: '看看错在哪', prompt: '孩子写的是 8 − 3 <mark>− 2</mark>。去掉括号后，标出的这一项应当变成 <strong>+ 2</strong>。下一题想怎样试？',
      options: ['给我一句提示', '我想自己做'], choiceNotes: ['练习时先显示一条提示。', '先看题，做完再展开答案。'],
      action: '打开练习卡',
      result(choice) {
        const prompt = choice === 0 ? '先写成 9 − 4 □ 2，想想方框里该填哪个符号。' : '先自己算一遍，写下中间那一步。';
        return `<article class="pa-scenario-result"><small>今晚的练习卡</small><h3>再试一道去括号题</h3>
          <strong class="pa-scenario-value">9 − (4 − 2) = ?</strong><p>${prompt}</p>
          <details class="pa-case-source"><summary>做完了，核对答案</summary><p>答案是 7。去掉括号后写成 9 − 4 + 2。回看昨天那题，同样是 8 − 3 + 2 = 7。</p></details></article>`;
      }
    },
    {
      id: 'fitness', roleIndex: 1, role: '健身教练',
      before: '我每周去三次健身房，想练点肌肉。做深蹲时，我能数清做了几组，却看不到自己最后几下的动作。练完去食堂，也很少记自己吃了什么。到了下周，该不该加重量、训练日怎么吃，还是得自己猜。',
      afterLabel: '交给时时后',
      after: `<p>我把一组深蹲拍给时时。它把视频停在倒数第二下，圈出我的脚跟：「前几下都踩实了，这一下开始抬起来了。」下一组我再拍一段，就能对照着看动作有没有改过来。练完吃饭，我把餐盘拍给它，补一句「米饭只吃了半碗」，这顿就按我实际吃的记下来。</p>
        <p>周末，时时结合我的<strong>增肌目标、训练表现和饮食记录</strong>，排好下周怎么练、怎么吃。周二练深蹲，先用上次能稳住动作的重量；周四下班直接去练，晚饭就从我常去的食堂里搭配米饭、鸡肉或豆腐和蔬菜。下一周，时时再根据我实际练了什么、吃了什么继续调整。</p>`,
      ask: '教练要排下周的课了。帮我对一下计划和手表记录，看这周哪次没跟上。',
      inputLabel: '选中的计划和运动记录 · 示例',
      input: '计划　周二、周四、周六各练一次<br>手表　周二 30 分钟，周六 35 分钟',
      stages: ['交代训练计划', '核对空缺记录', '看训练小结'],
      firstAction: '对照这周的记录', prompt: '三次计划里有两条记录。周四这次，是没练还是忘了记？',
      options: ['那天加班，没练', '不确定，留着核对'], choiceNotes: ['把周四记为未训练，原因是加班。', '保留空缺，教练看到时可以和你一起核对。'],
      action: '整理给教练看',
      result(choice) {
        return card('本周训练小结', '3 次计划，2 条记录', '已记录 65 分钟',
          '周二 30 分钟，周六 35 分钟。' + (choice === 0 ? '你补充说周四加班，没练。' : '周四记录空缺，保留为待核对。'),
          '下次见教练时', choice === 0 ? '「下周四还要加班，这节课换到哪天合适？」' : '「帮我核对一下这周四那次，再定下一周的训练安排。」');
      }
    },
    {
      id: 'health', roleIndex: 4, role: '私人医生',
      before: '每次想带爸爸去体检，我都得先问他「上次是什么时候做的？」再翻去年的报告，来回对时间。两个人一忙，这件事就又往后拖了。',
      afterLabel: '交给时时后',
      after: `<p>快到爸爸给自己定的年度体检时间，<strong>他的时时就直接联系我的时时</strong>，帮我们对一下哪天方便。我的手机上收到一句提醒：「爸爸这周六上午方便，你也有空。要帮你们约周六的体检吗？」</p>
        <p>我确认后，时时帮忙预约。约好后，爸爸和我的日历里都有了时间和地点。体检当天，爸爸的时时还会把去年的报告和 OPPO 手表近期的健康记录整理在一起，他到现场就能拿给医生看。</p>
        <p>平时，<strong>我的时时也会定期和爸妈各自的时时沟通</strong>。发现谁的健康记录和平时相比有明显变化，它就会主动提醒我，比如「爸爸这几晚睡得比平时少，今天给他打个电话问问吧。」</p>
        <p class="scene-source-note">时时之间的协作预约和健康变化提醒为产品设想。</p>`,
      ask: '周五我陪爸爸复诊，他同意我帮忙整理。把选中的测量记录按日期排好，现场方便给医生看。',
      inputLabel: '家人选中的材料 · 虚构示例',
      input: '血压（mmHg）　周一 132/80、周二 128/79、周四 130/81<br>11 月 10 日门诊检查报告 1 份',
      stages: ['选定复诊材料', '确认带哪些资料', '看复诊资料单'],
      firstAction: '整理本周记录', prompt: '周三没有测量记录，我会标为空缺。这次复诊要带上上次的检查报告吗？',
      options: ['记录和报告都带上', '这次只带测量记录'],
      choiceNotes: ['准备单会列出测量记录和上次的报告。', '准备单只显示你选定的三条测量记录。'],
      action: '生成复诊资料单',
      result(choice) {
        return `<article class="pa-scenario-result"><small>给接诊医生看 · 虚构示例</small>
          <h3>爸爸的复诊资料单</h3><p>本周家庭血压记录（mmHg）</p>
          <dl class="pa-case-records"><div><dt>周一</dt><dd>132 / 80</dd></div><div><dt>周二</dt><dd>128 / 79</dd></div>
            <div><dt>周三</dt><dd>未记录</dd></div><div><dt>周四</dt><dd>130 / 81</dd></div></dl>
          <p class="pa-scenario-callout">${choice === 0 ? '另带材料：11 月 10 日门诊检查报告 1 份。' : '携带范围：本周的测量记录。'}</p>
          <p>到诊时请医生结合这些记录评估。</p></article>`;
      }
    }
  ];

  function card(kicker, heading, value, summary, note, body) {
    return `<article class="pa-scenario-result"><small>${kicker}</small><h3>${heading}</h3>
      <strong class="pa-scenario-value">${value}</strong><p>${summary}</p>
      <div class="pa-scenario-callout"><b>${note}</b><p>${body}</p></div></article>`;
  }

  window.PA_SCENARIOS = scenarios;
})();
