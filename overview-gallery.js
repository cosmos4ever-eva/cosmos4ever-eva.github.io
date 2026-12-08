const overviewFeatures = {
  "learning": [
    {
      "label": "01 学习助手",
      "src": "assets/learning-product-preview.jpg",
      "detail": "assets/learning-result-preview.png",
      "slideLabels": [
        "学习助手",
        "学习结果与专项工具"
      ],
      "caption": "学习助手 · 学习安排与结果",
      "description": "结合学习阶段、可用时间与目标安排学习步骤，并连接解释、路径和练习等专项工具。"
    },
    {
      "label": "02 智能问答",
      "src": "assets/nlp-question-preview.png",
      "detail": "assets/nlp-answer-preview.png",
      "slideLabels": [
        "智能问答",
        "回答与证据"
      ],
      "caption": "Graph-RAG · 智能问答与课程证据",
      "description": "围绕课程问题检索资料与图谱关系，展示回答依据，支持继续追问。"
    },
    {
      "label": "03 自动出题与答题",
      "src": "assets/nlp-practice-setup.png",
      "detail": "assets/nlp-practice-results.png",
      "slideLabels": [
        "自动出题",
        "生成结果与质量自检"
      ],
      "caption": "自动出题与答题 · 题目生成与质量自检",
      "description": "选择知识点、题量、难度与题型生成练习，完成答题后查看反馈与质量自检。"
    },
    {
      "label": "04 错题本",
      "src": "assets/nlp-mistakes-overview.png",
      "detail": "assets/nlp-mistakes-review.png",
      "slideLabels": [
        "错题记录与手动添加",
        "错题词条复习"
      ],
      "caption": "错题本 · 薄弱知识点记录与复习",
      "description": "集中记录薄弱知识点，支持手动添加，并从错题继续问答、出题或加入待办。"
    },
    {
      "label": "05 概念辨析",
      "src": "assets/nlp-compare-setup.png",
      "detail": "assets/nlp-compare-results.png",
      "slideLabels": [
        "概念选择",
        "辨析结果与小题"
      ],
      "caption": "概念辨析 · 易混概念对比与辨析练习",
      "description": "对比易混概念的定义与适用场景，通过判断规则和辨析小题检查理解。"
    },
    {
      "label": "06 学习路径",
      "src": "assets/nlp-path-setup.png",
      "detail": "assets/nlp-path-results.png",
      "slideLabels": [
        "目标知识点选择",
        "推荐路径与学习步骤"
      ],
      "caption": "学习路径 · 先修关系与学习步骤",
      "description": "围绕目标知识点展示先修关系、推荐顺序与具体学习步骤。"
    },
    {
      "label": "07 知识覆盖度",
      "src": "assets/nlp-coverage-overview.png",
      "detail": "assets/nlp-coverage-graph.png",
      "slideLabels": [
        "知识覆盖统计",
        "知识图谱覆盖高亮"
      ],
      "caption": "知识覆盖度 · 覆盖统计与图谱状态",
      "description": "统计已触达与未覆盖的知识点，通过知识图谱查看课程覆盖状态。"
    },
    {
      "label": "08 学习诊断报告",
      "src": "assets/nlp-report-overview.png",
      "detail": "assets/nlp-report-profile.png",
      "slideLabels": [
        "诊断摘要与学习状态",
        "优先任务与能力画像"
      ],
      "additionalSlides": [
        {
          "src": "assets/nlp-report-plan.png",
          "alt": "下一步学习计划"
        }
      ],
      "caption": "学习诊断报告 · 学习状态、能力画像与后续计划",
      "description": "结合学习记录、错题与知识图谱，展示学习状态、能力画像和下一步计划。"
    }
  ],
  "fitness": [
    {
      "label": "01 上传视频",
      "src": "assets/fitmind-upload-preview.jpg",
      "caption": "上传视频 · 完整功能区域",
      "description": "上传居家训练视频，为动作观察与复盘提供输入。"
    },
    {
      "label": "02 动作分析",
      "src": "assets/fitmind-analysis-summary.png",
      "detail": "assets/fitmind-analysis-feedback.png",
      "caption": "动作分析·实际复盘 · 片段回看和反馈",
      "description": "查看动作计数与分析结论，回看片段并核对、纠正结果。"
    },
    {
      "label": "03 训练偏好",
      "src": "assets/fitmind-preferences-preview.png",
      "caption": "训练偏好 · 对话设置与高级参数",
      "description": "通过对话说明训练重点与提醒偏好，也可展开高级设置调整具体参数。"
    },
    {
      "label": "04 知识问答",
      "src": "assets/fitmind-knowledge-preview.jpg",
      "caption": "知识问答 · 实际词项检索结果与引用",
      "description": "围绕运动知识提问，查看检索结果与来源引用。"
    },
    {
      "label": "05 用户画像",
      "src": "assets/fitmind-profile-preview.png",
      "caption": "用户画像 · 训练记录与成长变化",
      "description": "查看已确认的训练记录、个人偏好与变化趋势，衔接下一次训练。"
    }
  ]
};
for (const root of document.querySelectorAll('.feature-gallery')) {
  const features = overviewFeatures[root.dataset.project];
  let active = 0, slide = 0;
  root.innerHTML = `<div class="feature-nav"><button type="button" class="nav-prev" aria-label="向左滚动功能导航">←</button><div class="feature-tabs" aria-label="选择功能"></div><button type="button" class="nav-next" aria-label="向右滚动功能导航">→</button></div><div class="feature-description"><h4></h4><p></p></div><figure><a class="feature-image-link" target="_blank" rel="noopener" aria-label="打开完整功能截图"><img class="feature-image" alt=""></a><figcaption class="slide-controls"><button type="button" class="slide-prev" aria-label="上一张截图">←</button><span class="slide-status" aria-live="polite"></span><button type="button" class="slide-next" aria-label="下一张截图">→</button></figcaption></figure>`;
  const tabs = root.querySelector('.feature-tabs');
  const buttons = features.map((feature, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = feature.label.replace(/^\d+ /,'');
    button.addEventListener('click', () => { active = index; slide = 0; render(); });
    tabs.append(button); return button;
  });
  function slides() {
    const feature = features[active];
    const labels = feature.slideLabels || [feature.label.replace(/^\d+ /,''),'片段回看与反馈'];
    return [{src:feature.src,alt:labels[0]},...(feature.detail ? [{src:feature.detail,alt:labels[1]}] : []),...(feature.additionalSlides || [])];
  }
  function render() {
    const feature = features[active], items = slides(), item = items[slide];
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(i === active)));
    root.querySelector('h4').textContent = feature.label.replace(/^\d+ /,'');
    root.querySelector('.feature-description p').textContent = feature.description;
    const img = root.querySelector('.feature-image'); img.src = item.src; img.alt = item.alt;
    root.querySelector('.feature-image-link').href = item.src;
    root.querySelector('.slide-status').textContent = `${item.alt} · ${slide+1} / ${items.length}`;
    root.querySelector('.slide-prev').disabled = items.length === 1;
    root.querySelector('.slide-next').disabled = items.length === 1;
  }
  function move(delta) { slide = (slide + delta + slides().length) % slides().length; render(); }
  root.querySelector('.slide-prev').addEventListener('click',()=>move(-1));
  root.querySelector('.slide-next').addEventListener('click',()=>move(1));
  root.querySelector('.feature-image-link').addEventListener('keydown', e => {
    if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){e.preventDefault();move(e.key === 'ArrowLeft' ? -1 : 1);}
  });
  const prev = root.querySelector('.nav-prev'), next = root.querySelector('.nav-next');
  function bounds() { prev.disabled = tabs.scrollLeft <= 1; next.disabled = tabs.scrollLeft + tabs.clientWidth >= tabs.scrollWidth - 2; }
  prev.addEventListener('click',()=>tabs.scrollBy({left:-tabs.clientWidth*.75,behavior:'smooth'}));
  next.addEventListener('click',()=>tabs.scrollBy({left:tabs.clientWidth*.75,behavior:'smooth'}));
  tabs.addEventListener('scroll',bounds);
  new ResizeObserver(bounds).observe(tabs);
  render(); bounds();
}
