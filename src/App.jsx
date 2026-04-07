import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MessageSquare,
  Star,
  AlertTriangle,
  CheckCircle2,
  Briefcase,
  Target,
  Smartphone,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Filter,
  BookOpen,
  Mic,
} from "lucide-react";

const qaData = [
  {
    id: 1,
    question: "请你做一个自我介绍",
    answer: `您好，我之前是做幼儿园老师的，长期和孩子以及家长打交道。
虽然我没有正式做过销售岗位，但我在之前的工作里积累了比较强的家长沟通能力、孩子观察能力和信任建立能力。
我想转到少儿街舞机构做课程顾问，是因为我觉得这个岗位和我过去的经验有很强的连接点。家长给孩子选课，最看重的不只是课程本身，更看重顾问能不能真正理解孩子、回应顾虑、帮助他们做决定。
我的优势是亲和力比较强，和孩子建立关系会比较快，也比较懂家长在决策时的心理。
我也知道自己目前的短板是缺少正式销售经验，所以我最近在重点补销售流程、异议处理和成交推进这部分，希望能尽快把自己的沟通优势转化成实际业绩。`,
    tag: "必背",
  },
  {
    id: 2,
    question: "为什么想做销售？",
    answer: `我想做销售，不是因为想随便换个岗位，而是因为我希望往更结果导向的方向发展。
之前做幼儿园老师时，我长期和家长沟通，我发现自己其实很擅长理解家长顾虑、建立信任、推动家长配合。
而少儿培训销售，本质上也是和家长沟通、帮助家长做决策，只是结果会更直接体现在试听、报名和续费上。
所以我觉得这不是完全跨行，而是把我原本擅长的能力，放到一个更看结果的岗位上。`,
    tag: "高频",
  },
  {
    id: 3,
    question: "你没有销售经验，怎么做业绩？",
    answer: `我没有正式销售经验，但我不认为自己是完全从零。
因为少儿培训销售最核心的能力，比如建立信任、观察孩子状态、理解家长顾虑、处理异议、推进下一步，这些我在幼师工作里其实一直在做。
以前我推动的是家长配合教育方案，现在我要推动的是试听、报名和续费。
我知道我目前欠缺的是销售节奏和成交经验，但这部分我可以通过学习流程、模仿优秀同事、不断复盘快速补上。
我认为我在家长信任和孩子沟通上的基础，是我能快速上手的重要优势。`,
    tag: "必背",
  },
  {
    id: 4,
    question: "你觉得课程顾问这个岗位本质在做什么？",
    answer: `我理解这个岗位不是单纯介绍课程，也不是只做接待服务。
它的本质是把有兴趣的家长，转化成愿意让孩子试听、报名、续费的人。
所以课程顾问要做的不只是讲课程，而是建立信任、挖需求、处理顾虑、推动成交，并且做好后续跟进。
这个岗位最终还是要围绕招生结果负责。`,
    tag: "岗位理解",
  },
  {
    id: 5,
    question: "你作为幼儿园老师，转做销售的优势是什么？",
    answer: `我最大的优势有三点。
第一，我和孩子建立关系会比较快，这对少儿课程体验环节很重要。
第二，我比较懂家长心理，知道家长表面问的是课程，背后担心的往往是孩子适不适合、能不能坚持、值不值得。
第三，我有比较强的耐心和沟通能力，面对不同类型的家长，我会调整表达方式。
我觉得教育销售不是硬推，而是在专业沟通基础上推动决策，这一点和我过去的经验是相通的。`,
    tag: "优势包装",
  },
  {
    id: 6,
    question: "如果家长觉得价格贵，你怎么处理？",
    answer: `如果家长觉得贵，我不会马上反驳，也不会一上来就降价。
我会先认同家长对价格敏感很正常，然后进一步确认，他是觉得总价高，还是和别家对比后觉得贵，还是担心孩子坚持不了所以觉得不值。
因为很多时候家长真正顾虑的不是价格本身，而是花了钱有没有效果。
所以我会把沟通重点拉回到课程适不适合孩子、老师能不能带起来、孩子能不能坚持，以及家长能不能看到成长变化。
如果我能把“为什么适合你家孩子”讲清楚，家长对价格的接受度通常会更高。`,
    tag: "异议处理",
  },
  {
    id: 7,
    question: "如果家长说‘我回去考虑一下’，你怎么办？",
    answer: `我不会直接结束沟通，而是会先确认家长真正犹豫的点。
我会说：“可以理解，给孩子报课确实需要慎重。我想确认一下，您现在主要是在考虑价格、时间安排，还是还想再看看孩子适不适合？”
因为“考虑一下”很多时候只是一个表面说法，背后通常一定有真实顾虑。
只有把顾虑找出来，后面才有机会继续推进。
如果问题已经明确，我会针对性回应，并推动下一步，比如先锁试听、保留名额或者约具体回访时间，而不是让客户直接流失。`,
    tag: "追单",
  },
  {
    id: 8,
    question: "你怎么看待业绩压力？",
    answer: `我觉得销售岗位有业绩压力是正常的，因为这个岗位本身就是对结果负责。
我不会把压力理解成负担，而是会把它理解成明确目标。
对我来说，有目标反而更清楚每天该做什么、该优化什么。
我也知道从老师转到销售，刚开始一定会有适应过程，但我愿意通过实战、复盘和学习，尽快把压力转化成成长动力。`,
    tag: "抗压",
  },
  {
    id: 9,
    question: "如果客户拒绝你，你怎么面对？",
    answer: `我不会把客户拒绝理解成针对我个人。
我会先接受这个结果，再去判断原因，是需求不强、信任不足、价格敏感，还是沟通时机不对。
然后我会复盘，是不是我前面需求没问透，还是课程推荐不够匹配，或者异议处理不够到位。
我觉得销售里被拒绝很正常，关键不是情绪受影响，而是能不能从拒绝里找到下一次提升的点。`,
    tag: "抗拒绝",
  },
  {
    id: 10,
    question: "你觉得怎么提高转化率？",
    answer: `我觉得转化率不是靠最后硬聊出来的，而是整个流程都要做对。
第一，前面需求要问准，不然推荐课程容易偏。
第二，试听过程要让家长看到孩子的真实状态和积极反馈，这会增强信任。
第三，试听后的沟通要及时，把家长最在意的点和孩子当下表现结合起来说。
第四，对没有当场成交的客户，后续跟进要有节奏，不能只停留在简单催问。
所以我理解的转化率提升，是前端判断、中间体验、后端跟进三个环节一起发力。`,
    tag: "转化",
  },
  {
    id: 11,
    question: "如果孩子试听时比较慢热、不配合，你怎么和家长沟通？",
    answer: `如果孩子试听时比较慢热，我不会急着把这个情况说成负面。
我会先从专业角度帮家长解读，比如孩子是陌生环境下需要一点适应时间，不代表不适合。
同时我会结合孩子在课堂里的细节反馈，比如有没有逐渐放松、有没有开始模仿动作、有没有对老师互动有反应。
这样家长会觉得我不是只看表面表现，而是真正在观察孩子。
然后我会再引导家长看适应过程，而不是只看第一次表现，减少他们的顾虑。`,
    tag: "试听沟通",
  },
  {
    id: 12,
    question: "为什么我们要录用你？",
    answer: `我觉得您可以考虑我，主要有三点。
第一，我对少儿和家长沟通不是从零开始，我有真实经验。
第二，我虽然没有正式销售经验，但我理解这个岗位最终看结果，也愿意接受业绩要求。
第三，我的优势比较适合少儿培训赛道，比如亲和力、观察力、耐心和家长信任感，这些都有助于前端转化。
我现在缺的是标准化销售训练，但这部分是可以通过学习和执行快速补上的。
我相信自己会是成长速度比较快、比较稳定的新人。`,
    tag: "收尾",
  },
];

const powerPhrases = [
  "我理解这个岗位最终还是要看招生结果，而不只是沟通过程。",
  "很多家长表面问的是课程，背后真正担心的是孩子适不适合、能不能坚持、值不值得。",
  "我不会只停留在介绍层面，我会主动确认顾虑、推动下一步。",
  "我虽然没有正式销售经验，但我不是完全从零，我有很多可迁移的能力。",
  "我知道自己短板在成交经验，但我愿意通过复盘和实战快速补上。",
];

const dangerList = [
  {
    bad: "我就是比较喜欢小朋友。",
    good: "我擅长通过孩子状态判断家长顾虑，并把沟通往下一步推进。",
  },
  {
    bad: "我没有经验，但是我会努力。",
    good: "我没有正式销售经验，但我有可迁移的家长沟通和信任建立能力。",
  },
  {
    bad: "我不太喜欢有压力的工作。",
    good: "我知道销售有目标压力，但我愿意在结果导向的环境里成长。",
  },
  {
    bad: "我口才一般，销售可能不太会说。",
    good: "我现在在重点训练销售表达和成交推进，希望尽快把沟通优势转化成业绩。",
  },
];

const closingQuestions = [
  "如果我有机会加入，您最希望新人前一个月重点达到什么状态？",
  "您觉得在这个岗位上，做得好的课程顾问和普通课程顾问最大的差别是什么？",
  "这个岗位前期培训会更偏产品熟悉，还是更偏成交和跟进训练？",
  "您目前在招这个岗位时，最看重候选人的哪一项能力？",
];

const quickPrep = [
  {
    title: "最优先背熟",
    items: ["自我介绍", "没销售经验怎么做业绩", "家长嫌贵怎么办"],
  },
  {
    title: "练习顺序",
    items: ["先朗读", "再脱稿回答", "最后录音复盘"],
  },
  {
    title: "回答标准",
    items: [
      "先说结论",
      "每题控制在1分钟左右",
      "每题至少带一个销售关键词：转化 / 跟进 / 需求 / 推进 / 成交 / 复盘",
    ],
  },
];

const threeDayPlan = [
  {
    day: "Day 1",
    focus: "把自己从‘幼师表达’切到‘销售表达’",
    tasks: [
      "背熟自我介绍、岗位本质、你的优势包装这3部分",
      "把‘我喜欢孩子’改成‘我能建立信任、判断需求、推动下一步’",
      "对着手机录3遍自我介绍，每遍控制在1分30秒内",
      "练习回答时多用销售词：转化、需求、推进、成交、复盘",
    ],
  },
  {
    day: "Day 2",
    focus: "集中攻克面试高频题",
    tasks: [
      "重点练8题：为什么做销售、没经验怎么做业绩、优势是什么、家长嫌贵怎么办、家长说考虑一下怎么办、如何面对拒绝、如何提高转化率、为什么录用你",
      "每题都按‘先结论，再展开’的方式练习",
      "每题脱稿回答2遍，每遍控制在1分钟左右",
      "听录音，删掉口头禅，比如‘嗯、然后、就是’",
    ],
  },
  {
    day: "Day 3",
    focus: "进入真实场景和临场状态",
    tasks: [
      "练3个场景：第一次到店咨询、家长觉得价格贵、家长说回去考虑",
      "每个场景都练开场提问、顾虑确认、价值表达、推进下一步",
      "模拟正式面试：连续回答5题，中间不看稿",
      "最后复盘：哪些题还虚、哪些句子像老师不像销售，再做一轮修正",
    ],
  },
];

const tagOptions = ["全部", ...Array.from(new Set(qaData.map((item) => item.tag)))];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function SectionTitle({ icon: IconComponent, title, subtitle, right }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="rounded-2xl bg-white/80 p-3 shadow-sm ring-1 ring-black/5">
          <IconComponent className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-slate-600">{subtitle}</p> : null}
        </div>
      </div>
      {right}
    </div>
  );
}

function getConciseAnswer(answer) {
  const parts = answer.split("\n").filter(Boolean);
  return parts.slice(0, 2).join("\n");
}

function getReadLines(answer) {
  return answer
    .split("\n")
    .flatMap((part) =>
      part
        .split(/(?<=[。！？；])/)
        .map((item) => item.trim())
        .filter(Boolean)
    );
}

function QAAccordion({ item, open, onToggle, mode }) {
  const displayAnswer = mode === "concise" ? getConciseAnswer(item.answer) : item.answer;
  const readLines = getReadLines(item.answer);

  return (
    <motion.div layout className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <button onClick={onToggle} className="flex w-full items-start justify-between gap-4 text-left">
        <div>
          <div className="mb-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {item.tag}
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            {item.id}. {item.question}
          </h3>
        </div>
        <div className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
          {open ? "收起" : "展开"}
        </div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mt-4"
        >
          {mode === "reading" ? (
            <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
              {readLines.map((line, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="flex items-start gap-3 rounded-2xl bg-white p-4 text-[15px] leading-7 text-slate-700 ring-1 ring-slate-200"
                >
                  <div className="mt-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-900 px-2 text-xs font-semibold text-white">
                    {index + 1}
                  </div>
                  <div className="flex-1">{line}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="whitespace-pre-line rounded-2xl bg-slate-50 p-4 text-[15px] leading-7 text-slate-700">
              {displayAnswer}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}

function ModeButton({ active, icon: IconComponent, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition",
        active
          ? "bg-slate-950 text-white shadow-lg"
          : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
      )}
    >
      <IconComponent className="h-4 w-4" />
      {label}
    </button>
  );
}

function ScoreButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-2xl px-4 py-2 text-sm font-medium transition",
        active ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      )}
    >
      {label}
    </button>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(1);
  const [mode, setMode] = useState("browse");
  const [answerMode, setAnswerMode] = useState("detailed");
  const [selectedTag, setSelectedTag] = useState("全部");
  const [mockIndex, setMockIndex] = useState(0);
  const [showMockAnswer, setShowMockAnswer] = useState(false);
  const [selfReview, setSelfReview] = useState({});

  const filtered = useMemo(() => {
    return qaData.filter((item) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);

      const matchTag = selectedTag === "全部" || item.tag === selectedTag;
      return matchQuery && matchTag;
    });
  }, [query, selectedTag]);

  const mockQuestion = qaData[mockIndex];
  const learnedCount = Object.values(selfReview).filter((value) => value === "熟练").length;

  const jumpMock = (nextIndex) => {
    const safeIndex = (nextIndex + qaData.length) % qaData.length;
    setMockIndex(safeIndex);
    setShowMockAnswer(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8 lg:py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl"
        >
          <div className="grid gap-0 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="p-6 md:p-10 lg:p-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                <Briefcase className="h-4 w-4" />
                少儿街舞课程顾问 · 面试背诵页面 2.0
              </div>
              <h1 className="mt-5 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                从幼师到招生顾问
                <span className="mt-2 block text-slate-500">可浏览、可筛选、可模拟练习</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
                这份页面不只是给你看答案，而是帮你把表达练成“像能做结果的人”。你可以切到模拟面试模式，先自己答，再决定要不要看参考答案。
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <div className="text-sm text-slate-500">高频题数</div>
                  <div className="mt-2 text-2xl font-bold">{qaData.length}</div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <div className="text-sm text-slate-500">最强优势</div>
                  <div className="mt-2 text-lg font-bold">懂孩子与家长</div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <div className="text-sm text-slate-500">最该补强</div>
                  <div className="mt-2 text-lg font-bold">推进成交</div>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                  <div className="text-sm text-slate-500">已标记熟练</div>
                  <div className="mt-2 text-2xl font-bold">{learnedCount}</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 p-6 text-white md:p-10 lg:p-12">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <Sparkles className="h-4 w-4" />
                面试官最想看到的感觉
              </div>
              <div className="mt-5 space-y-4">
                {[
                  "不是只会聊天，而是能把沟通往试听、报名、续费推进。",
                  "不是重复‘我喜欢孩子’，而是能说出家长真正担心什么。",
                  "不是害怕压力，而是知道岗位就是对转化结果负责。",
                  "不是纯服务型表达，而是带有目标感和行动感的表达。",
                ].map((tip, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-100"
                  >
                    {tip}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                  <Target className="h-4 w-4" />
                  一句话定位自己
                </div>
                <p className="mt-3 text-base leading-7 text-white/95">
                  我虽然没有正式销售经验，但我具备少儿培训销售最关键的底子：孩子沟通、家长信任、情绪处理和需求判断。现在我要补的是成交推进和结果表达。
                </p>
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                  <Smartphone className="h-4 w-4" />
                  手机背诵建议
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-100">
                  竖屏时可以先切“朗读版”或“简洁版”，每次只点开一题；练熟后再切“详细版”。如果你在地铁或排队时练，优先背：自我介绍、没经验怎么做业绩、家长嫌贵怎么办。
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="sticky top-0 z-20 mt-6 rounded-[28px] border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap gap-3">
              <ModeButton active={mode === "browse"} icon={BookOpen} label="背诵浏览" onClick={() => setMode("browse")} />
              <ModeButton active={mode === "mock"} icon={Mic} label="模拟面试" onClick={() => setMode("mock")} />
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              {mode === "browse" ? (
                <>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <Search className="h-4 w-4 text-slate-500" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="搜索题目或关键词"
                      className="w-full min-w-[180px] bg-transparent text-sm outline-none placeholder:text-slate-400"
                    />
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl bg-slate-50 p-1 ring-1 ring-slate-200">
                    <button
                      onClick={() => setAnswerMode("concise")}
                      className={cn(
                        "rounded-xl px-3 py-2 text-sm font-medium",
                        answerMode === "concise" ? "bg-slate-950 text-white" : "text-slate-600"
                      )}
                    >
                      简洁版
                    </button>
                    <button
                      onClick={() => setAnswerMode("detailed")}
                      className={cn(
                        "rounded-xl px-3 py-2 text-sm font-medium",
                        answerMode === "detailed" ? "bg-slate-950 text-white" : "text-slate-600"
                      )}
                    >
                      详细版
                    </button>
                    <button
                      onClick={() => setAnswerMode("reading")}
                      className={cn(
                        "rounded-xl px-3 py-2 text-sm font-medium",
                        answerMode === "reading" ? "bg-slate-950 text-white" : "text-slate-600"
                      )}
                    >
                      朗读版
                    </button>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                  先自己答，再点“显示参考答案”。这样更接近真实面试。
                </div>
              )}
            </div>
          </div>
        </div>

        {mode === "browse" ? (
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle
                  icon={MessageSquare}
                  title="高频面试题背诵区"
                  subtitle="按标签筛选、搜索题目，再切换简洁版、详细版或逐字稿朗读版。"
                  right={
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">
                      <Filter className="h-3.5 w-3.5" />
                      当前共 {filtered.length} 题
                    </div>
                  }
                />

                <div className="mt-6 flex flex-wrap gap-2">
                  {tagOptions.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-medium transition",
                        selectedTag === tag ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      )}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <div className="mt-6 space-y-4">
                  {filtered.map((item) => (
                    <QAAccordion
                      key={item.id}
                      item={item}
                      open={openId === item.id}
                      onToggle={() => setOpenId(openId === item.id ? 0 : item.id)}
                      mode={answerMode}
                    />
                  ))}
                  {filtered.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
                      没有找到匹配内容，换个关键词或标签试试。
                    </div>
                  ) : null}
                </div>
              </section>

              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle
                  icon={Star}
                  title="面试加分句"
                  subtitle="把这些句子穿插到回答里，你会更像‘有销售潜力的人’。"
                />
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {powerPhrases.map((item, idx) => (
                    <div key={idx} className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                      <div className="mb-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                        加分表达 {idx + 1}
                      </div>
                      <p className="text-[15px] leading-7 text-slate-700">{item}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle icon={AlertTriangle} title="千万别这样说" subtitle="把弱表达改成销售型表达。" />
                <div className="mt-6 space-y-4">
                  {dangerList.map((item, idx) => (
                    <div key={idx} className="rounded-3xl border border-slate-200 p-5">
                      <div className="rounded-2xl bg-rose-50 p-4 text-sm leading-7 text-rose-700">
                        <span className="font-semibold">错误说法：</span>
                        {item.bad}
                      </div>
                      <div className="mt-3 rounded-2xl bg-emerald-50 p-4 text-sm leading-7 text-emerald-700">
                        <span className="font-semibold">更好表达：</span>
                        {item.good}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle icon={CheckCircle2} title="离场反问模板" subtitle="面试快结束时，选2个问就够了。" />
                <div className="mt-6 space-y-3">
                  {closingQuestions.map((q, idx) => (
                    <div key={idx} className="rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700 ring-1 ring-slate-200">
                      {idx + 1}. {q}
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle icon={Target} title="临面试速练" subtitle="时间紧时，只练最关键的。" />
                <div className="mt-6 space-y-4">
                  {quickPrep.map((block, idx) => (
                    <div key={idx} className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
                      <div className="text-sm font-semibold text-slate-900">{block.title}</div>
                      <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-700">
                        {block.items.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle icon={Sparkles} title="3天上岸训练计划" subtitle="只有3天准备时间时，按这个顺序练，效率最高。" />
                <div className="mt-6 space-y-4">
                  {threeDayPlan.map((block, idx) => (
                    <div key={idx} className="rounded-3xl border border-slate-200 p-5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                          {block.day}
                        </div>
                        <div className="text-sm font-medium text-slate-600">{block.focus}</div>
                      </div>
                      <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-700">
                        {block.tasks.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
            <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <SectionTitle
                icon={Mic}
                title="模拟面试模式"
                subtitle="建议先自己开口回答 30-60 秒，再决定要不要看参考答案。"
                right={
                  <div className="text-sm text-slate-500">
                    第 <span className="font-semibold text-slate-900">{mockIndex + 1}</span> / {qaData.length} 题
                  </div>
                }
              />

              <div className="mt-6 rounded-[28px] bg-slate-950 p-6 text-white md:p-8">
                <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                  {mockQuestion.tag}
                </div>
                <h3 className="mt-4 text-2xl font-bold leading-snug md:text-3xl">{mockQuestion.question}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  练习方式：先看题，自己回答；如果卡住，再点显示参考答案；答完后给自己一个熟练度评分。
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => setShowMockAnswer((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
                  >
                    {showMockAnswer ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    {showMockAnswer ? "隐藏参考答案" : "显示参考答案"}
                  </button>

                  <button
                    onClick={() => jumpMock(mockIndex - 1)}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    上一题
                  </button>

                  <button
                    onClick={() => jumpMock(mockIndex + 1)}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    下一题
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {showMockAnswer ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200"
                >
                  <div className="mb-3 text-sm font-semibold text-slate-900">参考答案</div>
                  <div className="whitespace-pre-line text-[15px] leading-7 text-slate-700">
                    {mockQuestion.answer}
                  </div>
                </motion.div>
              ) : (
                <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                  先自己练，再看答案，记忆效果会更好。
                </div>
              )}

              <div className="mt-6 rounded-3xl border border-slate-200 p-5">
                <div className="mb-4 rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-600 ring-1 ring-slate-200">
                  朗读练法：先看题目，自己答一遍；再显示参考答案；最后切到背诵浏览里的“朗读版”，一行一行跟读和录音。
                </div>
                <div className="text-sm font-semibold text-slate-900">给自己打个熟练度</div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[
                    { value: "生疏", label: "生疏" },
                    { value: "一般", label: "一般" },
                    { value: "熟练", label: "熟练" },
                  ].map((item) => (
                    <ScoreButton
                      key={item.value}
                      label={item.label}
                      active={selfReview[mockQuestion.id] === item.value}
                      onClick={() =>
                        setSelfReview((prev) => ({
                          ...prev,
                          [mockQuestion.id]: item.value,
                        }))
                      }
                    />
                  ))}
                </div>
              </div>
            </section>

            <div className="space-y-8">
              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle icon={Target} title="模拟面试提示" subtitle="你不是在背文章，而是在练面试状态。" />
                <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
                  <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200">先说结论，再展开，不要一上来绕很久。</div>
                  <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200">每题尽量带一个销售词：转化、跟进、需求、推进、成交、复盘。</div>
                  <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200">别只说“我喜欢孩子”，要说“我怎么推动家长做决定”。</div>
                  <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200">如果卡住，就先用“三点法”：第一、第二、第三。</div>
                </div>
              </section>

              <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <SectionTitle icon={Star} title="当前练习进度" subtitle="按自评熟练度快速查看状态。" />
                <div className="mt-6 space-y-3">
                  {qaData.map((item) => {
                    const status = selfReview[item.id] || "未评分";
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200"
                      >
                        <div>
                          <div className="text-sm font-medium text-slate-900">
                            {item.id}. {item.question}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">{item.tag}</div>
                        </div>
                        <div
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold",
                            status === "熟练" && "bg-emerald-100 text-emerald-700",
                            status === "一般" && "bg-amber-100 text-amber-700",
                            status === "生疏" && "bg-rose-100 text-rose-700",
                            status === "未评分" && "bg-slate-200 text-slate-600"
                          )}
                        >
                          {status}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}