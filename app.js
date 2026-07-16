// ============================================================
// 다이어트 처방전 💊🎀 — 백엔드 키트 계약(db.js) 준수
// 구조: TEST(콘텐츠) → 진행/채점 로직 → 결과/처방/공유/통계
// ============================================================

// ---------- 콘텐츠 (기획안에 해당하는 부분) ----------
const TEST = {
  title: "다이어트 처방전",

  // 결과 유형 (통계 대상 = name 문자열)
  types: {
    bujong: {
      name: "부종형",
      emoji: "💧",
      oneLine: "머금은 몸 — 살보단 '붓기'가 문제예요!",
      desc: "짜게 먹고 순환이 잘 안 돼서 물을 머금는 타입이에요. 사실 진짜 살은 얼마 없어서, 붓기만 빼도 -2kg처럼 보이는 럭키 체질 💕 얼굴 라인이 금방 살아나요!",
      rx: {
        exercise: "걷기·스트레칭·반신욕으로 순환 UP! 자기 전 다리 올리기 🦵",
        diet: "나트륨(짠 음식) 줄이고, 칼륨(바나나·토마토)+물 챙기기 💧",
      },
      gauge: 3, // 관리 필요: 중간 (습관 교정)
      match: {
        good: { key: "geunyuk", why: "같이 걸으면 순환·대사 시너지 최고!" },
        bad: { key: "jeodaesa", why: "둘 다 소파랑 한 몸 될 위험 ㅋㅋ" },
      },
    },
    jibang: {
      name: "지방형",
      emoji: "🍞",
      oneLine: "말랑 곡선 — 숨어있는 체지방 타입!",
      desc: "체중은 많이 안 나가도 체지방률이 은근 높은 '마른비만'이에요. 굶으면 근육부터 빠져서 요요가 오기 쉬워요 🥲 급하게 굶지 말고 근육을 채우면서 곡선을 만드는 게 정답이야 💗",
      rx: {
        exercise: "근력운동 필수! 스쿼트·플랭크로 라인 만들기 💪",
        diet: "단백질 꼭 챙기고, 극단적 단식은 금지 🚫 (근손실 주의)",
      },
      gauge: 4, // 관리 필요: 높음
      match: {
        good: { key: "geunyuk", why: "옆에서 운동 끌어주면 급성장!" },
        bad: { key: "jibang", why: "같이 디저트 먹다 끝나요 🧁" },
      },
    },
    geunyuk: {
      name: "근육형",
      emoji: "🔥",
      oneLine: "타고난 엔진 — 기초대사량 부자!",
      desc: "활동량·근육량이 많아서 기초대사량이 높은 축복받은 체질이에요 ✨ 잘 안 찌고 잘 빠져요! 무리한 감량은 오히려 손해라, 지금을 유지하면서 살짝만 다듬으면 완벽해요 🎀",
      rx: {
        exercise: "가벼운 유산소로 컷팅! 지금 습관 유지가 정답 🏃‍♀️",
        diet: "근육 지키는 단백질만 잘 챙기기. 과한 굶기는 NO 🙅‍♀️",
      },
      gauge: 2, // 관리 필요: 낮음 (유지)
      match: {
        good: { key: "jibang", why: "든든한 다이어트 메이트가 되어줄 수 있어요!" },
        bad: { key: "geunyuk", why: "서로 이미 만족해서 자극이 안 돼요 😆" },
      },
    },
    jeodaesa: {
      name: "저대사형",
      emoji: "❄️",
      oneLine: "천천히 쌓는 몸 — 잘 찌고 잘 안 빠지는 억울한 타입 🥺",
      desc: "에너지 레벨이 낮고 손발이 찬, 기초대사량이 낮은 체질이에요. '물만 마셔도 찐다'는 게 진짜일 수 있어요 ❄️ 대신 대사만 끌어올리면 반등 가능! 조급해하지 말고 길게 가는 게 핵심이야 💗",
      rx: {
        exercise: "근력운동으로 대사 UP! 몸을 따뜻하게 데우기 🔥",
        diet: "단백질+따뜻한 음식. 무리한 굶기는 대사를 더 낮춰요 🚫",
      },
      gauge: 4, // 관리 필요: 높음 (장기전)
      match: {
        good: { key: "geunyuk", why: "페이스메이커로 옆에 두면 최고!" },
        bad: { key: "jeodaesa", why: "서로 '내일부터 하자' 하다 끝나요 😴" },
      },
    },
  },

  // 질문 — kind: 'score'(유형 채점) | 'height'(키) | 'goal'(추구미+동기)
  questions: [
    {
      kind: "score",
      q: "아침에 눈 떴을 때 나는? 🌤️",
      choices: [
        { text: "알람 울리기 전에 개운하게 눈 떠져", scores: { geunyuk: 2 } },
        { text: "몇 번 더 자야 겨우… 늘 피곤해", scores: { jeodaesa: 2 } },
        { text: "얼굴이 팅팅 부어서 눈이 안 떠져", scores: { bujong: 2 } },
        { text: "붓진 않는데 몸이 무겁고 나른해", scores: { jibang: 2 } },
      ],
    },
    {
      kind: "score",
      q: "자기 전이랑 아침, 내 몸 상태는? 🌙",
      choices: [
        { text: "아침엔 얼굴, 저녁엔 다리가 잘 부어", scores: { bujong: 2 } },
        { text: "손발이 늘 차갑고 잘 안 부어", scores: { jeodaesa: 2 } },
        { text: "별로 안 붓고 컨디션이 일정해", scores: { geunyuk: 2 } },
        { text: "붓기보단 살이 말랑말랑한 게 문제", scores: { jibang: 2 } },
      ],
    },
    {
      kind: "score",
      q: "평소 운동량은? 🏃‍♀️",
      choices: [
        { text: "주 3회 이상 꾸준! 땀 흘리는 거 좋아", scores: { geunyuk: 2 } },
        { text: "마음은 굴뚝, 몸은 소파… 거의 안 해", scores: { jibang: 2 } },
        { text: "붓기 빼려고 스트레칭·마사지는 자주 해", scores: { bujong: 2 } },
        { text: "걷기 정도, 격한 건 금방 지쳐", scores: { jeodaesa: 1, bujong: 1 } },
      ],
    },
    {
      kind: "score",
      q: "내 식습관에 제일 가까운 건? 🍽️",
      choices: [
        { text: "국물·라면·자극적인 거 좋아, 짜게 먹어", scores: { bujong: 2 } },
        { text: "빵·디저트·단짠을 못 참아", scores: { jibang: 2 } },
        { text: "소식·건강식 하는데도 살이 잘 안 빠져", scores: { jeodaesa: 2 } },
        { text: "배고프면 폭식, 몰아서 먹는 편", scores: { jibang: 1, jeodaesa: 1 } },
      ],
    },
    {
      kind: "score",
      q: "내 몸을 손으로 만지면? ✋",
      choices: [
        { text: "탄탄하고 단단해, 근육 있는 편", scores: { geunyuk: 2 } },
        { text: "말랑말랑 물렁하고 잡히는 살이 있어", scores: { jibang: 2 } },
        { text: "눌렀다 떼면 자국 남고 부어있어", scores: { bujong: 2 } },
        { text: "차갑고 순환이 안 되는 느낌이야", scores: { jeodaesa: 2 } },
      ],
    },
    {
      kind: "height",
      q: "내 키는? 📏",
      choices: [
        { text: "~155cm", height: 152 },
        { text: "156~162cm", height: 159 },
        { text: "163~170cm", height: 166 },
        { text: "171cm~", height: 173 },
      ],
    },
    {
      kind: "goal",
      q: "되고 싶은 나 + 요즘 마음은? 💗",
      choices: [
        { text: "귀엽고 사랑스러운 무드 🎀 · 좋아하는 사람 있어!", goal: "relaxed", motive: "crush" },
        { text: "귀여운 무드 🎀 · 아직 좋아하는 사람은 없어", goal: "relaxed", motive: "self" },
        { text: "세련되고 슬림한 무드 🖤 · 좋아하는 사람 있어!", goal: "slim", motive: "crush" },
        { text: "세련·슬림 무드 🖤 · 아직 없어, 나를 위해!", goal: "slim", motive: "self" },
      ],
    },
  ],
};

// 채점 동점 우선순위 (기획안: 부종 → 지방 → 저대사 → 근육)
const TIE_ORDER = ["bujong", "jibang", "jeodaesa", "geunyuk"];
// 추구미별 목표 BMI (건강범위 18.5~23 안에서만)
const GOAL_BMI = { relaxed: 21.5, slim: 19.5 };
const HEALTHY_MIN_BMI = 18.5; // 안전 하한 — 절대 이 아래로 안 내려감

// ---------- 화면 요소 ----------
const $ = (sel) => document.querySelector(sel);
const screens = {
  start: $("#screen-start"),
  quiz: $("#screen-quiz"),
  result: $("#screen-result"),
};

function show(name) {
  Object.values(screens).forEach((s) => s.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

// ---------- 진행 상태 ----------
let current = 0;
let scores = {};        // 유형별 누적 점수
let heightCm = null;    // Q6
let goal = null;        // Q7 추구미
let motive = null;      // Q7 동기

function startQuiz() {
  current = 0;
  scores = {};
  heightCm = null;
  goal = null;
  motive = null;
  renderQuestion();
  show("quiz");
}

function renderQuestion() {
  const total = TEST.questions.length;
  const item = TEST.questions[current];
  $("#progress-bar").style.width = `${(current / total) * 100}%`;
  $("#q-count").textContent = `Q${current + 1} / ${total}`;
  $("#q-text").textContent = item.q;
  const box = $("#choices");
  box.innerHTML = "";
  item.choices.forEach((c) => {
    const btn = document.createElement("button");
    btn.textContent = c.text;
    btn.addEventListener("click", () => pick(item, c));
    box.appendChild(btn);
  });
}

function pick(item, choice) {
  if (item.kind === "score") {
    for (const [key, val] of Object.entries(choice.scores)) {
      scores[key] = (scores[key] || 0) + val;
    }
  } else if (item.kind === "height") {
    heightCm = choice.height;
  } else if (item.kind === "goal") {
    goal = choice.goal;
    motive = choice.motive;
  }

  current += 1;
  if (current < TEST.questions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
}

// 채점: 최고 점수 유형 (동점이면 TIE_ORDER 우선순위)
function topType() {
  let best = null;
  let bestScore = -1;
  for (const key of TIE_ORDER) {
    const s = scores[key] || 0;
    if (s > bestScore) {
      bestScore = s;
      best = key;
    }
  }
  return best;
}

// 목표 체중 범위 계산 (BMI × 키²), 건강 하한 보장
function calcTargetRange(hCm, goalKey) {
  if (!hCm) return null;
  const m = hCm / 100;
  const bmi = Math.max(GOAL_BMI[goalKey] || GOAL_BMI.relaxed, HEALTHY_MIN_BMI);
  const target = bmi * m * m;
  const low = Math.round(target - 1.5);
  const high = Math.round(target + 1.5);
  return { low, high };
}

// ---------- 결과 ----------
let savedId = null;

async function finishQuiz() {
  const typeKey = topType();
  renderResult({ typeKey, heightCm, goal, motive }, { mine: true });

  if (DB.isConnected()) {
    try {
      savedId = await DB.saveResult({
        result: TEST.types[typeKey].name, // 통계 키 (문자열)
        typeKey,
        heightCm,
        goal,
        motive,
        testTitle: TEST.title,
      });
      enableShare();
      showStats(TEST.types[typeKey].name);
    } catch (e) {
      console.error(e);
      $("#share-note").textContent = "⚠️ 저장 실패 — 콘솔 에러를 확인하세요";
      $("#share-note").classList.remove("hidden");
    }
  } else {
    // 창고 없음: 테스트는 정상 작동, 공유만 대기 (CLAUDE.md 규칙 6)
    $("#btn-share").disabled = true;
    $("#share-note").classList.remove("hidden");
  }
}

function renderResult(data, { mine }) {
  const t = TEST.types[data.typeKey];
  $("#r-label").textContent = mine ? "당신의 다이어트 체질은" : "친구의 다이어트 체질은";
  $("#r-emoji").textContent = t.emoji;
  $("#r-name").textContent = `${t.name} ${t.emoji}`;
  $("#r-oneline").textContent = t.oneLine;
  $("#r-desc").textContent = t.desc;

  // 목표 체중
  const range = calcTargetRange(data.heightCm, data.goal);
  const goalLabel = data.goal === "slim" ? "세련·슬림 무드 🖤" : "귀여운 무드 🎀";
  if (range) {
    $("#r-goal").textContent = `약 ${range.low}~${range.high}kg 💗`;
    $("#r-goal-card").querySelector(".card-title").textContent = `💗 목표 체중 방향 (${goalLabel})`;
    $("#r-goal-card").classList.remove("hidden");
  } else {
    $("#r-goal-card").classList.add("hidden");
  }

  // 관리 정도 게이지
  const hearts = "💗".repeat(t.gauge) + "🤍".repeat(5 - t.gauge);
  $("#r-gauge").textContent = hearts;
  const gaugeNote = { 2: "지금처럼만 유지해요!", 3: "습관만 살짝 교정하면 OK 🎀", 4: "꾸준함이 핵심이에요, 같이 해봐요 💪" };
  $("#r-gauge-note").textContent = gaugeNote[t.gauge] || "";

  // 처방
  $("#r-rx-exercise").textContent = t.rx.exercise;
  $("#r-rx-diet").textContent = t.rx.diet;

  // 궁합
  const good = TEST.types[t.match.good.key];
  const bad = TEST.types[t.match.bad.key];
  $("#r-match").innerHTML =
    `<p class="good">💕 찰떡 궁합: <b>${good.emoji} ${good.name}</b> — ${t.match.good.why}</p>` +
    `<p>💥 상극 궁합: <b>${bad.emoji} ${bad.name}</b> — ${t.match.bad.why}</p>`;

  // 동기 멘트
  const motiveMsg =
    data.motive === "crush"
      ? "그 사람 앞에서 더 빛날 당신을 응원해 💕"
      : "누구보다 나를 위한 다이어트, 예쁘다 진짜 🎀";
  $("#r-motive").textContent = motiveMsg;

  show("result");
}

function enableShare() {
  const btn = $("#btn-share");
  btn.disabled = false;
  $("#share-note").classList.add("hidden");
  btn.addEventListener("click", async () => {
    const url = `${location.origin}${location.pathname}?id=${savedId}`;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = "✅ 복사됨! 카톡에 붙여넣으세요 💌";
    } catch {
      prompt("아래 링크를 복사하세요:", url); // 클립보드 미지원 브라우저 대비
    }
  });
}

async function showStats(resultName) {
  try {
    const { total, counts } = await DB.getStats();
    if (!total) return;
    const pct = Math.round(((counts[resultName] || 0) / total) * 100);
    $("#r-stats").textContent = `지금까지 ${total}명 참여 — 당신과 같은 체질은 ${pct}% 💗`;
  } catch (e) {
    console.error(e);
  }
}

// ---------- 공유 모드: ?id= 로 열렸을 때 (CLAUDE.md 규칙 4) ----------
async function openSharedResult(id) {
  try {
    const data = DB.isConnected() ? await DB.loadResult(id) : null;
    if (data && data.typeKey && TEST.types[data.typeKey]) {
      renderResult(data, { mine: false });
      showStats(data.result);
    } else {
      show("start");
    }
  } catch (e) {
    console.error(e);
    show("start");
  }
  // 공유받은 사람도 직접 풀어볼 수 있게
  $("#btn-share").classList.add("hidden");
  $("#share-note").classList.add("hidden");
  const retry = $("#btn-retry");
  retry.textContent = "나도 해보기 💕";
  retry.classList.remove("ghost");
  retry.classList.add("primary");
}

// ---------- 시작 ----------
$("#btn-start").addEventListener("click", startQuiz);
$("#btn-retry").addEventListener("click", () => {
  location.href = location.pathname; // ?id= 없는 기본 주소로
});

const sharedId = new URLSearchParams(location.search).get("id");
if (sharedId) {
  openSharedResult(sharedId);
} else {
  show("start");
  if (DB.isConnected()) {
    DB.getStats()
      .then(({ total }) => {
        if (total) $("#start-stats").textContent = `지금까지 ${total}명이 참여했어요 💕`;
      })
      .catch(() => {});
  }
}
