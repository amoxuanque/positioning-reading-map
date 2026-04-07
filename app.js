const overviewCards = [
  {
    title: "前提重置",
    description:
      "先承认市场处在传播过度之中，顾客心智会主动过滤信息，所以营销问题首先是认知问题，不是创意问题。"
  },
  {
    title: "抢占入口",
    description:
      "进入心智要靠捷径。第一、品类、心智阶梯、既有认知和时间窗口，共同决定你能否被看见。"
  },
  {
    title: "竞争打法",
    description:
      "领导者要守住代表词，跟随者要找空位或改写对手位置，不能拿更努力和更全面去硬扛。"
  },
  {
    title: "命名边界",
    description:
      "名字是挂钩，不当缩写、搭便车和品牌延伸会稀释心智里的清晰度，让一个名字装下太多意思。"
  },
  {
    title: "应用落地",
    description:
      "从公司、国家、产品到个人职业，定位最终都要变成取舍、预算、组织动作和长期一致性。"
  }
];

const domains = [
  {
    name: "心智机制",
    description: "顾客不是空白纸张，而是会简化、过滤、只接收少量新信息的有限心智。",
    tags: ["传播过度", "过度简化", "选择性接受"]
  },
  {
    name: "竞争结构",
    description: "同一品类会在顾客脑中形成阶梯，第一名、第二名和后来者必须使用不同打法。",
    tags: ["阶梯", "领导者", "跟随者"]
  },
  {
    name: "差异构造",
    description: "真正有效的差异不是堆功能，而是抓住一个空位，或者改写对手在心智中的含义。",
    tags: ["空位", "重定位", "对比"]
  },
  {
    name: "命名系统",
    description: "名字承担的是识别与挂接功能，越模糊、越缩写、越延伸，越难在脑中站稳。",
    tags: ["命名", "缩写", "品牌延伸"]
  },
  {
    name: "组织应用",
    description: "定位不是广告部门的文案技巧，而是公司、国家、教会和个人都能套用的战略语言。",
    tags: ["公司", "国家", "职业"]
  }
];

const tools = [
  {
    title: "逆向思维",
    description: "从顾客脑中已有认知出发，而不是从企业内部愿望出发。"
  },
  {
    title: "第一原则",
    description: "成为第一，是进入心智最短的路；不能成为第一，就要重新定义赛道。"
  },
  {
    title: "心智阶梯",
    description: "同一品类在脑中像阶梯排序，品牌意义与它所在位置强绑定。"
  },
  {
    title: "空位搜索",
    description: "高价、低价、尺寸、场景、年龄、用途，都可能构成可以占据的空位。"
  },
  {
    title: "对手重写",
    description: "不是只讲自己，而是改变对手在顾客心智里的解释框架。"
  },
  {
    title: "命名挂钩",
    description: "名字是把概念挂到阶梯上的钩子，必须便于听见、记住、区分。"
  },
  {
    title: "反延伸约束",
    description: "一个名字承载太多品类，会让原有定位模糊，短期卖货，长期伤身。"
  },
  {
    title: "一致性投入",
    description: "定位一旦确定，就需要预算、耐心和组织纪律去反复强化。"
  }
];

const parts = [
  {
    id: "premise",
    title: "前提重置",
    range: "引言 + 第1-2章",
    hook: "先别急着谈传播技巧，先承认信息世界已经拥堵到让沟通本身成为问题。",
    summary:
      "这一部分负责把旧式广告思维拆掉。作者反复强调，市场失败常不是因为说得不够好，而是因为人脑根本装不下更多复杂信息。",
    bullets: [
      "定位不是创造全新认知，而是重组心智里已存在的关联。",
      "信息越多，顾客越倾向于粗暴简化，所以清晰比丰富更值钱。",
      "传播过度是全书所有后续策略的起点。"
    ],
    tags: ["传播过度", "心智过滤", "简化优先"]
  },
  {
    id: "entry",
    title: "抢占入口",
    range: "第3-5章",
    hook: "进入心智不是拼完整解释，而是找入口、找捷径、找那个最容易被挂住的位置。",
    summary:
      "这组章节是全书的认知中枢。作者用第一、阶梯、产品时代到定位时代的变化，解释为什么“更好”往往不如“更先、更清楚、更对位”。",
    bullets: [
      "成为第一，是进入心智最快的办法。",
      "品类在脑中会形成阶梯，不同阶位不能用同一种说法。",
      "很多品牌失败，不是执行差，而是想从错误的位置到达不可能的终点。"
    ],
    tags: ["第一", "阶梯", "时代切换"]
  },
  {
    id: "battle",
    title: "竞争打法",
    range: "第6-8章",
    hook: "领导者、跟随者和挑战者不是身份标签，而是三套完全不同的战略剧本。",
    summary:
      "如果你已经领先，就该守住代表词并拦截竞争；如果你在后面，就必须找空位、换维度、或者重写对手，而不是学对手。",
    bullets: [
      "领导者的任务是守位，不是追求花样翻新。",
      "跟随者的危险在于跟风，模仿会让你更像第二个别人。",
      "重新定位竞争对手，本质是改变比较框架。"
    ],
    tags: ["守位", "找空位", "重定位"]
  },
  {
    id: "naming",
    title: "命名与品牌边界",
    range: "第9-13章",
    hook: "一个名字只能稳定承载有限含义，名字越混、延伸越多，定位越容易坍塌。",
    summary:
      "这是整本书最容易被低估的部分。作者在这里讲的不是文案美学，而是品牌资产如何因为命名失误和品牌延伸而长期贬值。",
    bullets: [
      "名字像挂钩，帮助品牌挂到顾客脑中的某一层阶梯上。",
      "缩写、自嗨式内部称呼和无边界搭便车，会损害识别。",
      "品牌延伸往往短期有效、长期模糊，是全书最强烈警告之一。"
    ],
    tags: ["名字", "搭便车", "品牌延伸"]
  },
  {
    id: "application",
    title: "应用与行动",
    range: "第14-22章 + 附录",
    hook: "定位最后落到现实里，要么变成公司与组织动作，要么什么都不是。",
    summary:
      "后半本把同一套思想应用到公司、国家、产品、服务、银行、宗教和个人职业，然后在第21、22章收束为一套行动规则。",
    bullets: [
      "定位的价值不在理论漂亮，而在能否指导资源配置。",
      "第21章六步曲，是把整本书压成决策流程的关键收口。",
      "附录把中国案例补了进来，说明这本书在本土商业语境中的吸收方式。"
    ],
    tags: ["案例", "六步曲", "本土应用"]
  }
];

const algorithmSteps = [
  {
    title: "先确认你现在在顾客心里是什么",
    description:
      "不要从愿景和新品说明书开始。先问潜在顾客现在把你放在哪一格、用什么词认识你、是否已经被别人占住。",
    note: "书末六步曲的第一步，是承认现有定位先于理想定位。"
  },
  {
    title: "决定你想占哪一层阶梯、哪一个词",
    description:
      "不是泛泛地想做强，而是明确要成为哪一类代表。你要的是品类第一、某类空位，还是对强者的反向位置。",
    note: "定位不能没有目标词，否则执行会四处发散。"
  },
  {
    title: "定义必须超越的对象，而不是抽象市场",
    description:
      "竞争不是与所有人打，而是与顾客心里那几个现成名字打。要知道你要顶谁、借谁、反谁、绕开谁。",
    note: "这一步连接了领导者、跟随者与重定位三种打法。"
  },
  {
    title: "用一个清楚名字把位置钉住",
    description:
      "命名必须服务于记忆与识别，不要让缩写、企业内部术语和含糊延伸破坏认知锚点。",
    note: "名字不是装饰，是进入心智的硬件接口。"
  },
  {
    title: "确认你有足够预算与时间去反复强化",
    description:
      "定位不是一轮传播投放。没有持续预算、没有耐心、没有组织一致性，再好的定位也会被噪音淹没。",
    note: "书里明确提醒：定位必须经得起时间。"
  },
  {
    title: "把多余延伸和自我冲动关掉",
    description:
      "最后不是继续加东西，而是删东西。删掉不匹配定位的产品、说法、场景和组织惯性，才能真正守住那个位置。",
    note: "这一步是全书最难执行的部分，也是很多品牌半途失效的原因。"
  }
];

const timeline = [
  {
    year: "1972",
    title: "“定位时代来临”进入营销舞台中央",
    description:
      "书中序言把 1972 年《广告时代》的定位系列文章视为一个节点，标志定位从广告技巧升级为新的营销语言。"
  },
  {
    year: "1981",
    title: "《定位》作为完整著作成形",
    description:
      "书中回顾时把 1981 年视作观念定型的时间点，定位不再只是专栏观点，而成为可复制的方法体系。"
  },
  {
    year: "1991",
    title: "大陆首次译介进入中文语境",
    description:
      "序二提到该书在中国大陆首次出版时名为《广告攻心战》，说明中文商业世界早期是从“攻心”角度理解它的。"
  },
  {
    year: "观念演进",
    title: "产品时代 → 形象时代 → 定位时代",
    description:
      "第3章最关键的不是历史知识，而是说明竞争环境变了：从展示产品，到经营形象，再到争夺心智入口。"
  },
  {
    year: "后半本",
    title: "从品牌方法扩展到组织语言",
    description:
      "公司、国家、银行、宗教、职业案例说明，定位被作者视为一种通用决策语法，而不是广告部门专用工具。"
  },
  {
    year: "中国应用",
    title: "附录把定位接到本土品牌增长故事上",
    description:
      "王老吉、长城汽车等案例的出现，表明中文版试图把这套理论重新锚定到中国增长实践中。"
  }
];

const quotes = [
  {
    title: "定位的定义",
    text: "定位的基本方法，不是去创造某种新的、不同的事物，而是去操控心智中已经存在的认知。",
    source: "第1章"
  },
  {
    title: "传播时代的真相",
    text: "如今，沟通本身就是问题。",
    source: "引言"
  },
  {
    title: "进入心智的捷径",
    text: "成为第一，是进入心智的捷径。",
    source: "第3章"
  },
  {
    title: "命名原则",
    text: "名字就像钩子，把品牌挂在潜在顾客心智中的产品阶梯上。",
    source: "第9章"
  },
  {
    title: "品牌延伸警告",
    text: "品牌延伸能够流行，是因为它在短期内确实有一定的优势。",
    source: "第13章"
  },
  {
    title: "个人定位",
    text: "更加努力很少成为通往成功之路，更加聪明才是更好的办法。",
    source: "第20章"
  }
];

const debates = [
  {
    title: "过度强调心智，会不会低估产品本身？",
    body:
      "这本书故意把焦点压到认知层，是为了矫正企业迷信产品改良的惯性。它很有力量，但也容易让读者忽略产品体验和渠道效率在今天的真实作用。",
    answer:
      "更稳妥的读法是：定位决定你先被怎样理解，产品决定这种理解能否长期成立。"
  },
  {
    title: "品牌延伸是不是一律错误？",
    body:
      "作者态度非常强硬，几乎把品牌延伸视为长期毒药。这种警告对防止品牌稀释非常有用，但在平台型品牌与生态型业务里未必能机械照搬。",
    answer:
      "它更像一个默认反对原则：除非你能证明延伸不会模糊原有代表词，否则先假设延伸有害。"
  },
  {
    title: "重新定位竞争对手，边界在哪里？",
    body:
      "书里鼓励通过对比和改写去削弱对手含义，但现实里这很容易逼近误导、攻击和不必要的法律风险。",
    answer:
      "可操作边界是：对比应该建立在可验证差异和明确认知框架上，而不是夸张捏造。"
  },
  {
    title: "这套方法会不会太偏“单词占位”？",
    body:
      "在复杂服务、平台产品和高参与度消费中，顾客认知往往不止一个词就能概括，过度压缩可能损失真实复杂度。",
    answer:
      "但作者的价值恰恰在于逼你先拿出第一主语。先清楚，再复杂，通常比一开始就全面更有效。"
  }
];

const methodCategories = [
  { id: "all", label: "全部" },
  { id: "mind", label: "心智法则" },
  { id: "battle", label: "竞争动作" },
  { id: "name", label: "命名边界" },
  { id: "apply", label: "应用落地" }
];

const methods = [
  {
    category: "mind",
    title: "先看已有认知",
    description: "市场不从零开始，顾客脑中早就有旧词、旧牌子和旧联想。"
  },
  {
    category: "mind",
    title: "把信息压缩到一句可挂钩的话",
    description: "复杂价值主张会在传播过度环境中被自动丢弃。"
  },
  {
    category: "mind",
    title: "承认心智容量有限",
    description: "不要指望顾客替你做复杂归纳，你得先替他做完。"
  },
  {
    category: "battle",
    title: "能做第一，就别做更好",
    description: "第一更容易被记住，更好却往往需要更长解释。"
  },
  {
    category: "battle",
    title: "领导者守词，跟随者找空位",
    description: "不同位置必须采用不同动作，不能用一套策略打所有仗。"
  },
  {
    category: "battle",
    title: "必要时重写对手",
    description: "如果没有空位，就改变对手在顾客脑中的解释方式。"
  },
  {
    category: "name",
    title: "名字要服务记忆，不服务内部偏好",
    description: "用户记得住、分得清，比企业觉得高级更重要。"
  },
  {
    category: "name",
    title: "避免无名陷阱",
    description: "缩写、内部术语和抽象词容易让品牌失去挂钩点。"
  },
  {
    category: "name",
    title: "一个名字不要装太多品类",
    description: "品牌延伸常在短期卖货，长期削弱主定位。"
  },
  {
    category: "apply",
    title: "定位必须转成资源配置",
    description: "如果组织预算、渠道和产品线没变，定位通常只是海报上的一句话。"
  },
  {
    category: "apply",
    title: "用六步曲做项目启动检查",
    description: "谁是对手、要占什么位、钱够不够、能否坚持，是开始前就该回答的问题。"
  },
  {
    category: "apply",
    title: "职业也要找自己的空位",
    description: "第20章把定位方法用于个人发展，强调找对平台、上司、关系和机会。"
  }
];

const routes = [
  {
    title: "创始人 / CEO 读法",
    description: "优先把这本书当作竞争取舍书，而不是传播技巧书。",
    steps: [
      "先读第1-3章，建立“心智先于产品说明”的底层视角。",
      "再读第6-8章，判断自己到底在守位、追位还是找空位。",
      "最后读第12-13章和第21章，检查品牌延伸与组织动作是否在自毁定位。"
    ]
  },
  {
    title: "品牌负责人读法",
    description: "重点不是写 slogan，而是看命名、架构和竞争表达是否在同一个方向上。",
    steps: [
      "把第3-4章和第9-13章连读，理解入口、阶梯、名字和延伸之间的关系。",
      "用第8章练习对比表达，看是否需要重写竞争对手。",
      "最后回到第21-22章，检查团队提案是否真的符合定位。"
    ]
  },
  {
    title: "咨询 / 战略研究读法",
    description: "把它看成一套访谈和诊断框架，会比把它当案例集更有用。",
    steps: [
      "先抽出第21章六步曲，作为问题清单。",
      "用第14-19章的案例看同一方法怎样跨公司、国家、服务和宗教迁移。",
      "最后回到附录，理解中文版为何强调中国品牌的应用叙事。"
    ]
  },
  {
    title: "个人职业读法",
    description: "如果你不是做营销的，第20章仍然值得读，因为它把定位翻成了职业动作。",
    steps: [
      "先看第20章，理解“找匹马骑”这个职业判断。",
      "再回读第4-5章，理解为什么并非所有起点都能通向理想位置。",
      "最后看第9-10章，把“名字”类比成你在他人心中的职业标签。"
    ]
  }
];

const overviewGrid = document.querySelector("#overviewGrid");
const domainList = document.querySelector("#domainList");
const toolGrid = document.querySelector("#toolGrid");
const partTabs = document.querySelector("#partTabs");
const partDetail = document.querySelector("#partDetail");
const algorithmStepsEl = document.querySelector("#algorithmSteps");
const timelineList = document.querySelector("#timelineList");
const quoteGrid = document.querySelector("#quoteGrid");
const debateGrid = document.querySelector("#debateGrid");
const methodFilter = document.querySelector("#methodFilter");
const methodGrid = document.querySelector("#methodGrid");
const routeGrid = document.querySelector("#routeGrid");

let activePartId = parts[0].id;
let activeMethodCategory = "all";

function renderOverview() {
  overviewGrid.innerHTML = overviewCards
    .map(
      (card, index) => `
        <article class="overview-card">
          <span class="index">${String(index + 1).padStart(2, "0")}</span>
          <h3>${card.title}</h3>
          <p>${card.description}</p>
        </article>
      `
    )
    .join("");
}

function renderDomains() {
  domainList.innerHTML = domains
    .map(
      (domain) => `
        <article class="domain-card">
          <h3>${domain.name}</h3>
          <p>${domain.description}</p>
          <div class="tag-row">
            ${domain.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderTools() {
  toolGrid.innerHTML = tools
    .map(
      (tool) => `
        <article class="tool-card">
          <h3>${tool.title}</h3>
          <p>${tool.description}</p>
        </article>
      `
    )
    .join("");
}

function renderPartTabs() {
  partTabs.innerHTML = parts
    .map(
      (part) => `
        <button
          class="part-button ${part.id === activePartId ? "is-active" : ""}"
          type="button"
          data-part-id="${part.id}"
          role="tab"
          aria-selected="${part.id === activePartId}"
        >
          <strong>${part.title}</strong>
          <span>${part.range}</span>
          <span>${part.hook}</span>
        </button>
      `
    )
    .join("");

  partTabs.querySelectorAll("[data-part-id]").forEach((button) => {
    button.addEventListener("click", () => {
      activePartId = button.dataset.partId;
      renderPartTabs();
      renderPartDetail();
    });
  });
}

function renderPartDetail() {
  const part = parts.find((item) => item.id === activePartId);
  if (!part) {
    return;
  }

  partDetail.innerHTML = `
    <div class="detail-head">
      <h3>${part.title}</h3>
      <span class="detail-range">${part.range}</span>
    </div>
    <p class="detail-kicker">${part.hook}</p>
    <div class="detail-body">
      <p>${part.summary}</p>
      <ul class="detail-list">
        ${part.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
      </ul>
      <div class="detail-tags">
        ${part.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
    </div>
  `;
}

function renderAlgorithm() {
  algorithmStepsEl.innerHTML = algorithmSteps
    .map(
      (step, index) => `
        <article class="step-card">
          <div class="step-index">${String(index + 1).padStart(2, "0")}</div>
          <div class="step-copy">
            <h3>${step.title}</h3>
            <p>${step.description}</p>
            <div class="step-note">${step.note}</div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  timelineList.innerHTML = timeline
    .map(
      (item) => `
        <article class="timeline-card">
          <span class="timeline-year">${item.year}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderQuotes() {
  quoteGrid.innerHTML = quotes
    .map(
      (quote) => `
        <article class="quote-card">
          <h3>${quote.title}</h3>
          <blockquote>“${quote.text}”</blockquote>
          <p class="quote-source">${quote.source}</p>
        </article>
      `
    )
    .join("");
}

function renderDebates() {
  debateGrid.innerHTML = debates
    .map(
      (item) => `
        <article class="debate-card">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
          <p class="debate-answer">${item.answer}</p>
        </article>
      `
    )
    .join("");
}

function renderMethodFilter() {
  methodFilter.innerHTML = methodCategories
    .map(
      (category) => `
        <button
          type="button"
          class="${category.id === activeMethodCategory ? "is-active" : ""}"
          data-method-category="${category.id}"
        >
          ${category.label}
        </button>
      `
    )
    .join("");

  methodFilter.querySelectorAll("[data-method-category]").forEach((button) => {
    button.addEventListener("click", () => {
      activeMethodCategory = button.dataset.methodCategory;
      renderMethodFilter();
      renderMethods();
    });
  });
}

function renderMethods() {
  const visibleMethods =
    activeMethodCategory === "all"
      ? methods
      : methods.filter((item) => item.category === activeMethodCategory);

  methodGrid.innerHTML = visibleMethods
    .map((item) => {
      const category = methodCategories.find((entry) => entry.id === item.category);
      return `
        <article class="method-card">
          <span class="method-chip">${category ? category.label : "方法"}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `;
    })
    .join("");
}

function renderRoutes() {
  routeGrid.innerHTML = routes
    .map(
      (route) => `
        <article class="route-card">
          <h3>${route.title}</h3>
          <p>${route.description}</p>
          <ul>
            ${route.steps.map((step) => `<li>${step}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((item) => observer.observe(item));
}

renderOverview();
renderDomains();
renderTools();
renderPartTabs();
renderPartDetail();
renderAlgorithm();
renderTimeline();
renderQuotes();
renderDebates();
renderMethodFilter();
renderMethods();
renderRoutes();
initReveal();
