/* 미국 일상영어 회화 코넬 노트 데이터 (vs1) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "vs-frequency-map",
 "s": "vs",
 "area": "어휘 지도와 빈도",
 "title": "5000단어 수준의 의미: 빈도 대역·커버리지·학습 전략",
 "kw": [
  "word family",
  "lexical coverage",
  "high-frequency words",
  "Sorry, what's a ___?",
  "What do you mean by ___?",
  "Just to make sure I got the gist",
  "What's the word for ___?",
  "So basically, ___"
 ],
 "cues": [
  [
   "점심 전에 동료가 \"I've got a few errands to run.\"라고 했는데 errand를 모른다. 대화를 끊지 않고 뜻을 확인하려면?",
   "\"Sorry, errands, like picking stuff up?\" 또는 \"Sorry, what's an errand?\"처럼 모르는 단어만 되짚어 묻는다. 추측을 붙여 묻는 첫 번째가 더 자연스럽고, 상대는 \"Yeah, exactly\"로 짧게 확인해 준다. 95% 커버리지(20단어 중 1개 모름)는 이렇게 한두 단어를 빠르게 메우며 듣는 상태라는 뜻이다. errand는 이 사이트 도구로 10K+지만 미국 생활에서는 매주 듣는 상황 어휘다."
  ],
  [
   "동료가 빠르게 설명했고 세부는 놓쳤지만 요지는 잡았다. 요지가 맞는지 확인하는 말은?",
   "\"Just to make sure I got the gist: we're pushing the release to Friday, right?\" 또는 \"So basically, you want me to handle the rollback?\" 핵심만 다시 말해 확인하는 것이 \"Could you say that again?\"보다 낫다. 같은 말을 처음부터 반복시키지 않고, 내가 이해한 부분과 놓친 부분이 어디인지 상대에게 보여 주기 때문이다."
  ],
  [
   "말하다가 receipt라는 단어가 생각나지 않는다. 우회해서 말하는 법은?",
   "\"What's the word... the paper they give you after you pay?\" 또는 \"the thing you use to... \" 패턴으로 기능을 설명하면 점원이 \"A receipt?\"라고 채워 준다. 수용 어휘(들으면 앎)와 산출 어휘(바로 꺼냄)는 크기가 다르기 때문에, 산출 쪽 빈칸은 이렇게 우회 표현(circumlocution)으로 메우는 능력이 회화 실력의 일부다."
  ],
  [
   "면접 스몰토크에서 \"How long have you been speaking English?\"라는 질문을 받았다. \"My English is not good\"처럼 깎아내리지 않고 수준을 솔직하게 설명하려면?",
   "\"I use English at work every day, so I'm comfortable in meetings. Fast casual conversation with lots of slang is still a stretch sometimes.\" 할 수 있는 것과 아직 어려운 것을 구체적으로 나눠 말한다. 지나친 겸손(\"My English is poor\")은 미국 직장에서 자신감 부족으로 읽힐 수 있다. 한동안 안 써서 녹슬었다면 \"My Spanish is a little rusty\"처럼 rusty를 쓴다."
  ],
  [
   "Nation(2006)의 '95%'와 '98%'는 듣기에서 각각 무엇을 뜻하고, 이 사이트의 '5000단어 수준'은 어디에 놓이나?",
   "비대본 구어에서 3,000 word families + 고유명사면 95% 넘게, 6,000~7,000 families면 98%를 커버한다(Nation 2006). van Zeeland & Schmitt(2012)는 듣기에는 95%가 합리적 기준이라고 봤다. 95%는 20단어에 1개, 98%는 50단어에 1개를 모르는 상태다. 이 사이트의 '5000단어 수준'은 95%선을 넘어 98%선으로 가는 구간이다. 이 구간의 실력은 핵심어로 만드는 phrasal verbs와 collocations, 그리고 3K~5K 어휘에서 갈린다."
  ],
  [
   "이 사이트 도구에서 errand·refill·chore가 10K+로 나온다. '드문 단어니 나중에'라고 판단하면 왜 틀렸나?",
   "band.py는 wordfreq 3.1(위키백과·자막·뉴스·책·웹·SNS를 섞은 말뭉치)의 단어형 빈도에서 굴절형만 합쳐 순위를 추정한다. 장르가 섞인 말뭉치에서는 a prescription refill, run errands, do chores처럼 미국 생활의 특정 장면에서만 집중적으로 나오는 단어가 뒤로 밀린다. 빈도 목록은 '평균적인 텍스트'를 반영할 뿐 내 생활 장면을 반영하지 않는다. 그래서 상황 어휘(situational vocabulary)는 빈도와 별도로 장면 단위로 챙겨야 한다."
  ]
 ],
 "notes": "## 1. 상황 한눈에\n- \"5000단어 수준\"을 '단어장 5,000개 암기'로 읽으면 방향을 잃는다. 이 사이트의 정의는 **비대본 구어에서 95% 커버리지 선을 넘어 98% 선으로 가는 구간**이다.\n- Nation(2006, Canadian Modern Language Review 63(1)): 토크 라디오·일상 대화 같은 비대본 구어는 **3,000 단어 가족 + 고유명사로 95% 넘게**, **6,000~7,000 단어 가족이면 98%** 커버(문어는 98%에 8,000~9,000 가족). 상위 2,000 가족만으로는 고유명사를 빼고 약 89%였다.\n- van Zeeland & Schmitt(2012): 듣기 이해에서는 **95%가 합리적 기준**이다. 실험에서 95% 이상 조건은 이해도가 비교적 고르게 나왔지만, 90% 조건은 사람마다 편차가 컸다.\n- 체감 환산: 95%는 20단어에 1개, 98%는 50단어에 1개를 모르는 상태. 앞쪽은 \"대충 따라가며 한두 번 되묻는\" 수준이고, 뒤쪽은 \"모르는 단어가 대화를 거의 끊지 않는\" 수준이다.\n- NGSL-Spoken(Browne & Culligan, 721어)은 비대본 구어의 **최대 약 90%**를 커버한다. 구어의 대부분이 소수의 핵심어로 돌아간다는 뜻이고, 나머지 10%가 바로 의미를 좌우하는 내용어다.\n- Milton & Alexiou(2009): 최빈 5,000어 중 몇 개를 알아보는지(X_Lex, 예·아니요 인지 검사)를 CEFR에 대응시킨 **지표**는 B1 2,750~3,250, B2 3,250~3,750, C1 3,750~4,500, C2 4,500~5,000이다. 인지(수용) 어휘 기준이고 절대 기준이 아니다.\n## 2. 핵심 개념\n| 용어 | 뜻 | 왜 중요한가 | 예 |\n|---|---|---|---|\n| word form | 철자 그대로 한 형태 | 빈도 목록의 기본 단위, 가장 잘게 쪼갬 | decide, decides, decided |\n| lemma | 기본형 + 굴절형(같은 품사) | 이 사이트 대역 계산에 가까운 단위 | decide 계열 전체 |\n| word family | lemma + 파생형 | Nation(2006)이 쓴 단위(접사 80여 개 포함) | decide, decision, decisive, indecisive |\n| lexical coverage | 텍스트 속 아는 단어 비율 | 95%·98%가 이해의 문턱 | 100단어 중 95개 앎 = 95% |\n| receptive vs productive | 들으면 아는 어휘 vs 바로 꺼내 쓰는 어휘 | 산출 어휘는 수용 어휘보다 작다 | reluctant를 듣고 알지만 말로는 안 나옴 |\n| situational vocabulary | 특정 생활 장면에 몰려 나오는 어휘 | 빈도 순위는 낮아도 그 장면에서는 필수 | errand, refill, copay |\n## 3. 이 사이트의 어휘 대역은 어떻게 계산하나\n- 도구: tools/band.py, wordfreq 3.1 영어 데이터. wordfreq는 위키백과·영화 자막·뉴스·책·웹·트위터·레딧을 섞은 말뭉치이고 약 2021년 시점에서 데이터가 멈췄다.\n- 계산법: 기본형 빈도에 흔한 굴절형(-s, -ed, -ing, 비교급 등) 빈도를 더한 뒤, **상위 60,000 단어형 목록**에서 몇 번째쯤인지로 순위를 추정한다 → 1K·2K·3K·4K·5K·6-10K·10K+.\n- 해석 주의 ①: 파생형(decision, decisive)은 합치지 않으므로 **단어 가족 순위보다 엄격**하다. Nation의 \"3,000 가족\"과 이 사이트의 \"3K\"는 같은 단위가 아니고, 같은 단어라도 가족 순위보다 뒤에 놓이기 쉽다.\n- 해석 주의 ②: 장르가 섞인 말뭉치라 **생활 장면 어휘가 뒤로 밀린다**. 이게 이 사이트의 핵심 통찰이다. 빈도 목록만으로는 상황 어휘를 놓친다.\n- 해석 주의 ③: 구(句)는 대역이 없다. run errands, take a look의 난도는 구성 단어 대역으로 판단하지 않는다.\n| 단어 | 도구 대역 | 관찰 |\n|---|---|---|\n| thing, stuff, pretty, guess | 1K | 구어를 떠받치는 막연한 말들 |\n| awesome, weird | 2K | 감정 반응어는 이미 핵심 구간 |\n| kinda | 3K | 구어 축약형도 목록에 들어 있음 |\n| awkward, accent | 5K | 일상 대화에 자주 나오는데 5K |\n| commute, fridge, vibe | 6-10K | 매일 쓰는 말인데 5K 밖 |\n| errand, refill, chore, hassle, grumpy | 10K+ | 상황 어휘·구어 감정어가 크게 밀림 |\n## 4. 대역별 학습 전략\n| 구간 | 상태 진단 | 전략 |\n|---|---|---|\n| 1K~2K | 뜻은 알지만 쓰임이 얕음 | get·take·make의 여러 의미, 구동사·연어로 깊이 확장(핵심 동사 주제) |\n| 3K~5K | 들으면 알지만 바로 안 나옴 | 예문째 간격 반복, 듣기 많이 하기, 직접 말해 보기로 수용→산출 전환 |\n| 6-10K·10K+ 상황 어휘 | 장면에 들어가면 막힘 | 빈도 순서 말고 장면 단위(약국·정비소·학교)로 묶어 미리 익힘 |\n| 구 단위 | 단어는 아는데 덩어리를 모름 | PHaVE List(COCA 기반 최빈 구동사 150개, 핵심 의미가 용례의 75% 이상) 같은 목록 활용 |\n## 5. 교과서 영어 vs 원어민 구어: 모를 때의 대처\n| 교과서식 | 원어민이 실제로 | 왜 |\n|---|---|---|\n| I don't know the meaning of this word. | Sorry, what's an errand? | 모르는 단어만 되짚어 대화 속도 유지 |\n| Could you repeat it again? | Sorry, I missed that last part. | 놓친 위치를 알려 줌, again 중복 제거 |\n| I understood. | Got it. 또는 Makes sense. | 짧은 수신 확인 |\n| What is the English word for 영수증? | What's the word... the paper you get after you pay? | 기능 설명으로 상대가 단어를 채워 줌 |\n| My English is poor. | I'm still working on fast casual conversation. | 구체적·긍정적으로 수준 설명 |\n## 6. 대화 예시\n~~~dialog\nCoworker: I gotta run a couple of errands at lunch. Need anything?\n→ 점심때 볼일 몇 개 보러 가야 해. 뭐 필요한 거 있어?\nMe: Errands, like picking stuff up?\n→ 볼일이라면, 뭐 사 오고 그런 거?\nCoworker: Yeah, exactly. Post office, then a refill at the pharmacy.\n→ 응, 맞아. 우체국 갔다가 약국에서 리필 받고.\nMe: Oh, got it. Could you grab me a coffee on the way back?\n→ 아, 알겠어. 오는 길에 커피 하나 사다 줄 수 있어?\nCoworker: Sure, the usual?\n→ 그래, 늘 마시던 걸로?\nMe: Yeah. Wait, what's a refill exactly? Like, the same medicine again?\n→ 응. 잠깐, 리필이 정확히 뭐야? 같은 약을 또 받는 거?\nCoworker: Pretty much. Same prescription, new bottle.\n→ 거의 그렇지. 같은 처방전, 새 약병.\nMe: Okay, I'm stealing that word.\n→ 오케이, 그 단어 내가 써먹을게.\n~~~\n## 7. 한국어 화자의 함정\n- **\"5000단어 = 단어장 5,000개\"**: 시험 단어장은 문어·학술어 비중이 크다. 회화의 98%선은 핵심어의 구동사·연어와 생활 장면 어휘에서 갈린다.\n- **\"1K 단어는 다 안다\"**: get의 뜻을 하나만 알면 get to work, get it, get going을 놓친다. 고빈도어일수록 의미가 많다.\n- **빈도 순위 맹신**: errand(10K+)를 \"드문 단어\"로 미루면 미국 생활 첫 주부터 막힌다. 순위는 말뭉치의 성격을 반영할 뿐이다.\n- **수용=산출 착각**: 들으면 아는 단어를 \"아는 단어\"로 세면 산출 실력을 과대평가한다. 메타인지 점검은 \"1초 안에 내 문장으로 말할 수 있나\"로 한다.\n- **모르면 침묵**: 95% 커버리지에서도 모르는 단어는 계속 나온다. 되묻는 기술이 없으면 커버리지가 높아도 대화가 끊긴다.\n## 8. 실전 연결\n- 오스틴 생활: 약국(refill), 집(chore), 출퇴근(commute), 주말(errand) 같은 장면별로 상황 어휘 묶음을 만들어 둔다.\n- 직장: 회의 요지를 \"So basically...\"로 되말하는 습관은 듣기 커버리지가 낮은 날의 안전망이다.\n- 듣기 요령: 모르는 단어가 들리면 일단 넘기고 문맥으로 추측한 뒤, 같은 단어가 두 번 나오면 그때 묻는다.\n> 메타인지 포인트: 어떤 단어를 \"안다\"고 할 때 수용(들으면 앎)인지 산출(바로 꺼냄)인지, 단어형인지 가족인지를 구분해 세어 보라. 대역 숫자보다 \"이 장면에서 막힐 단어가 무엇인가\"가 실력 점검의 기준이다.",
 "sum": "이 사이트의 '5000단어 수준'은 비대본 구어 95% 커버리지(3,000 word families + 고유명사)를 넘어 98%(6,000~7,000 families)로 가는 구간이다. 이 구간의 실력은 핵심어로 만드는 구동사·연어, 3K~5K 어휘, 그리고 빈도 목록이 놓치는 상황 어휘(errand, refill)에서 갈린다. 모르는 단어는 \"Sorry, what's a ___?\"나 \"So basically...\"로 빠르게 메운다.",
 "vocab": [
  {
   "w": "fluent",
   "ko": "유창한(언어를 막힘없이 쓰는)",
   "ex": "She's fluent in Spanish and Korean.",
   "band": "10K+",
   "rank": 12721
  },
  {
   "w": "phrase",
   "ko": "구, 표현(단어 덩어리)",
   "ex": "Is there a better phrase for that?",
   "band": "4K",
   "rank": 3203
  },
  {
   "w": "gist",
   "ko": "요지, 대강의 뜻",
   "ex": "I didn't catch every word, but I got the gist.",
   "band": "10K+",
   "rank": 22559
  },
  {
   "w": "rephrase",
   "ko": "다른 말로 바꿔 말하다",
   "ex": "Let me rephrase that.",
   "band": "10K+",
   "rank": 31422
  },
  {
   "w": "jargon",
   "ko": "(분야) 전문 용어, 업계 말",
   "ex": "Sorry, too much jargon. What does that mean in plain English?",
   "band": "10K+",
   "rank": 21125
  },
  {
   "w": "rusty",
   "ko": "(오래 안 써서) 녹슨, 무뎌진",
   "ex": "My French is pretty rusty these days.",
   "band": "10K+",
   "rank": 12721
  },
  {
   "w": "familiar",
   "ko": "익숙한, 들어 본",
   "ex": "Sorry, I'm not familiar with that word.",
   "band": "3K",
   "rank": 2424
  },
  {
   "w": "recall",
   "ko": "기억해 내다, 떠올리다",
   "ex": "I know the word, I just can't recall it right now.",
   "band": "3K",
   "rank": 2378
  },
  {
   "w": "context",
   "ko": "문맥, 맥락",
   "ex": "You can usually guess it from context.",
   "band": "3K",
   "rank": 2190
  },
  {
   "w": "vocabulary",
   "ko": "어휘(량)",
   "ex": "Watching sitcoms really helped my vocabulary.",
   "band": "6-10K",
   "rank": 9129
  },
  {
   "w": "verbatim",
   "ko": "말 그대로, 토씨 하나 안 틀리고",
   "ex": "I can't tell you verbatim, but that's what he said.",
   "band": "10K+",
   "rank": 26314
  },
  {
   "w": "retain",
   "ko": "(기억에) 유지하다, 남기다",
   "ex": "I retain new words better when I use them the same day.",
   "band": "3K",
   "rank": 2604
  },
  {
   "w": "blank",
   "ko": "(머리가) 하얘진, 빈",
   "ex": "My mind just went blank when she asked me.",
   "band": "5K",
   "rank": 4911
  }
 ],
 "essay": {
  "q": "영어 스터디 모임 첫날, 미국인 진행자에게 자기 어휘 수준과 앞으로 3개월 학습 계획을 60~90초로 설명한다. 커버리지 개념과 상황 어휘 전략을 넣고, 겸손하되 자신을 깎아내리지 않는 톤으로.",
  "intro": "I use English at work every day, so meetings are fine, but fast casual conversation is still where I get lost. (현재 수준을 구체적으로)",
  "body": [
   "From what I've read, about three thousand word families give you ninety-five percent coverage of everyday speech, so I think I'm around that line. (근거를 들어 위치 진단)",
   "My gap isn't really the high-frequency words themselves. It's the phrasal verbs and collocations built on them, like get around to or run errands. (약점 특정)",
   "So for the next three months, I'm going to learn words in context, from podcasts and sitcoms, and review them with spaced repetition. (전략 1)",
   "I'm also making situational word lists, like pharmacy words or car repair words, because frequency lists miss a lot of those. (전략 2: 상황 어휘)"
  ],
  "concl": "If you hear me use a word in a weird way, please just tell me. That's exactly what I'm here for.",
  "kw": [
   "coverage",
   "word families",
   "high-frequency",
   "phrasal verbs",
   "collocations",
   "in context",
   "spaced repetition",
   "situational"
  ]
 },
 "rel": [
  "vs-word-families",
  "vs-core-verbs",
  "vs-collocations"
 ]
},
{
 "id": "vs-core-verbs",
 "s": "vs",
 "area": "어휘 지도와 빈도",
 "title": "핵심 동사의 의미망: get·have·make·take·do·go",
 "kw": [
  "I get it.",
  "get home",
  "take a look",
  "have a seat",
  "make a decision",
  "do me a favor",
  "And he goes,",
  "I'll go with"
 ],
 "cues": [
  [
   "동료가 배포 절차를 설명했다. 이해했을 때와 이해 못 했을 때 각각 짧게 반응하려면?",
   "이해했으면 \"Got it.\" 또는 \"Okay, I get it.\" 이해 못 했으면 \"I don't really get the second part. Could you walk me through it again?\" 여기서 get은 understand 뜻이다. \"I understand\"보다 가볍고 구어적이다. \"I don't get it\"만 단독으로 말하면 농담을 못 알아들었다는 뜻으로도 들리니, 어느 부분인지 붙이면 좋다."
  ],
  [
   "슬랙에서 동료에게 \"이 PR 잠깐 봐 줄 수 있어?\"라고 부탁하려면?",
   "\"Could you take a quick look at this PR?\" 미국 영어에서는 take a look이 기본이고 have a look은 영국 영어에서 더 흔하다. 샤워도 같은 경향이라 미국에서는 \"I took a shower\", 영국에서는 \"I had a shower\"를 더 쓴다. 더 가볍게 하려면 \"Can you give this a quick look?\"도 된다."
  ],
  [
   "\"실수했어\", \"결정했어\", \"설거지는 내가 할게\"를 각각 영어로?",
   "\"I made a mistake.\" / \"I made a decision.\" (또는 그냥 \"I decided.\") / \"I'll do the dishes.\" make는 결과물·결정·변화를 만들어 낼 때, do는 정해진 일이나 활동을 수행할 때 쓴다. \"do a mistake\"는 한국어 화자의 대표 오류다. 집안일은 do the laundry, do the dishes처럼 do를 쓴다."
  ],
  [
   "집에 온 손님이 서 있다. \"앉으세요\"를 공손하고 자연스럽게 말하려면?",
   "\"Have a seat.\" 또는 \"Go ahead and have a seat.\" have a seat은 권유의 명령문이라 정중하다. \"Sit down.\"은 억양에 따라 지시나 꾸중처럼 들릴 수 있다. \"Please sit down\"도 문법은 맞지만 교실이나 공식 자리 느낌이 난다."
  ],
  [
   "친구에게 이야기를 전하면서 \"그래서 걔가 '말도 안 돼' 그러더라\"를 구어로 말하려면?",
   "\"So he goes, 'No way!'\" 또는 \"So he was like, 'No way!'\" go는 구어 이야기에서 '말하다'로 쓰인다(Merriam-Webster: 주로 구어 서술에서). 현재형으로 생생하게 전하는 경우가 많다. 친구끼리의 이야기에 맞는 말투이고, 회의 보고에서는 \"He said...\"를 쓴다."
  ],
  [
   "\"I will make a party this Saturday.\"가 어색한 이유와 고친 문장은?",
   "한국어 '파티를 하다'를 직역한 것이다. 영어에서는 \"I'm throwing a party this Saturday.\" 또는 \"I'm having a party\", 작은 모임이면 \"I'm having some people over.\"라고 한다. 이미 잡힌 가까운 계획이라 will보다 현재진행형이 자연스럽다. make a party는 원어민 귀에 '파티라는 물건을 만든다'처럼 들린다."
  ],
  [
   "\"I've got a car\"와 \"I've gotten a car\"는 미국 영어에서 어떻게 다른가?",
   "북미 영어에서 have got은 소유(= I have a car), have gotten은 얻게 된 과정(= I've obtained/bought a car)으로 구분하는 경향이 있다. 예: \"I've gotten a lot better at this.\"(나아졌다) / \"I've got two kids.\"(있다). 원어민도 늘 엄격하게 구분하지는 않는다. gotta(= have got to)는 의무를 뜻한다: \"I gotta go.\""
  ]
 ],
 "notes": "## 1. 상황 한눈에\n- 이 사이트 도구로 본 추정 순위는 have 19, do 35, get·go 44, make 64, take 87이다. 여섯 개 모두 1K의 맨 앞에 있다. 학습자는 이 단어들을 \"안다\"고 생각하지만, 실제 회화에서 막히는 지점은 대개 이 동사들의 **두 번째·세 번째 의미**와 **구동사·경동사 구문**이다.\n- 고빈도 동사는 뜻이 약해서(의미가 뒤에 오는 명사나 불변화사로 옮겨 감) 여러 덩어리의 재료가 된다. take a break, have a seat, make sense, do lunch처럼 **동사+명사 덩어리째 외워야** 한다.\n- 구동사 상세는 구동사 ①·② 주제에서 다루고, 여기서는 동사별 의미 지도와 선택 기준을 다룬다.\n## 2. get의 의미 지도\n| 의미 | 패턴 | 예문 | 메모 |\n|---|---|---|---|\n| 받다(receive) | get + 명사 | Did you get my text? | receive보다 구어적 |\n| 사다·구하다(obtain) | get + 명사 (+ for 사람) | I'll get coffee for everyone. | buy보다 가벼움 |\n| 되다(become) | get + 형용사·과거분사 | It's getting cold. 또는 They got married. | 변화의 과정 강조 |\n| 도착하다(arrive) | get + to 장소 또는 home·here | What time did you get home? | home·here·there 앞엔 to 없음 |\n| 이해하다(understand) | get + it·사람 | I get it. 또는 I don't get why. | 농담 이해에도 씀 |\n| 시키다·하게 하다 | get + 사람 + to 동사 또는 get + 사물 + 과거분사 | I got my car fixed. | have보다 '애써서' 느낌 |\n| 수동 | get + 과거분사 | He got fired. | 사건·불운에 자주 |\n| 소유·의무 | have got, gotta | I've got a meeting. 또는 I gotta go. | gotta는 구어 |\n## 3. have·take·make·do·go 선택 기준\n| 동사 | 핵심 그림 | 대표 덩어리 | 함정 |\n|---|---|---|---|\n| have | 경험·소유·먹고 마심 | have lunch, have a seat, have a good one, have people over | 미국에선 have a shower보다 take a shower |\n| take | 시간·기회·동작 하나를 취함 | take a break, take a look, take a nap, take time | take a picture는 OK, take a party는 X |\n| make | 무언가를 만들어 냄(결과·결정·변화) | make a decision, make a mistake, make sense, make it | make a party, make homework는 X |\n| do | 정해진 일·활동을 수행 | do the dishes, do laundry, do me a favor, do well | do a mistake는 X |\n| go | 이동·진행·변화·말하기 | go hiking, How did it go?, go bad, And he goes, | go to shopping은 X(go shopping) |\n- **make vs do 판정 질문**: \"끝나면 새로운 무언가(결과물·결정·소리·돈)가 생기나?\" → make. \"해야 할 일 목록의 한 항목인가?\" → do.\n- **have vs take**: 둘 다 되는 경우(have/take a look, a break)는 미국 영어에서 take 쪽이 더 기본값이다. 먹고 마시는 건 have(have dinner), 손님에게 권할 때 have a seat이 고정 표현이다.\n- **go의 구어 용법**: go = become(The milk went bad), go = say(구어 서술), go with = 고르다(I'll go with the salmon), go for it = 해 봐.\n## 4. 교과서 영어 vs 원어민 구어\n| 교과서식 | 원어민이 실제로 | 왜 |\n|---|---|---|\n| I understand. | Got it. 또는 I get it. | 짧은 수신 확인 |\n| I arrived at home at 7. | I got home at 7. | arrive는 공항·도착 안내 톤, home 앞 at 불필요 |\n| Please sit down. | Have a seat. | 권유형이라 더 환대하는 느낌 |\n| I will look at it. | I'll take a look. | 경동사 구문이 구어 기본값 |\n| I received a promotion. | I got promoted. | get 수동이 대화체 |\n| She said, \"Really?\" | She goes, \"Really?\" | 이야기 전달의 생생한 현재형(캐주얼) |\n| I want to rest a little. | I need to take a break. | 덩어리 표현 |\n## 5. 대화 예시\n~~~dialog\nA: Hey, you look beat. Rough day?\n→ 야, 너 완전 지쳐 보인다. 힘든 하루였어?\nB: Yeah, I made a dumb mistake in a config file, and the whole thing went down.\n→ 응, 설정 파일에서 바보 같은 실수를 해서 전체가 다운됐어.\nA: Oof. Did you get it fixed?\n→ 헉. 고쳤어?\nB: Eventually. My manager took a look and goes, \"It's just one line.\" I wanted to disappear.\n→ 결국은. 매니저가 보더니 \"한 줄짜리네\" 이러는 거야. 사라지고 싶었어.\nA: Happens to everyone. Take a break. Wanna grab dinner?\n→ 누구나 그래. 좀 쉬어. 저녁 먹으러 갈래?\nB: Sure. I'll go with whatever you want. I just don't wanna make any more decisions today.\n→ 좋아. 네가 먹고 싶은 걸로 할게. 오늘은 더 이상 아무것도 결정하기 싫어.\nA: Ha, I get it. I'll do the deciding, then.\n→ 하, 이해해. 그럼 결정은 내가 할게.\n~~~\n## 6. 한국어 화자의 함정\n- **'하다' 직역**: 파티를 하다 → make a party(X), 실수를 하다 → do a mistake(X), 숙제를 하다 → make homework(X). 한국어 '하다' 하나가 영어에서는 have·make·do·take·throw로 갈라진다.\n- **arrive 과다 사용**: 일상에서는 get to work, get home이 기본이다. arrive는 공항 안내나 배송 알림 같은 사무적 톤으로 들린다.\n- **get 회피**: 작문 시간에 배운 \"get은 비격식이니 피하라\"를 회화에까지 적용하면 문장이 딱딱해진다. 대화에서 get은 자연스럽고, 피해야 할 곳은 공식 문서 정도다.\n- **get 과잉 사용**: 반대로 모든 걸 get으로 때우면 모호해진다. \"I got it\"이 '이해했다'인지 '내가 할게'인지 '샀다'인지 문맥이 약할 때는 I understand, I'll handle it, I bought it으로 분명히 한다.\n- **gotten과 got 혼동**: 미국 영어에서 \"I've gotten better\"(변화)와 \"I've got a car\"(소유)는 다른 의미로 쓰이는 경향이 있다. 영국식 교재로 배운 경우 gotten을 틀린 형태로 오해하기 쉽다.\n## 7. 확장 표현·대체 동사 (3K~5K와 상황 어휘)\n- 받다·구하다: grab(가볍게 사거나 가져옴: grab lunch), snag(운 좋게 얻음: snag a ticket), obtain(공식 문서 톤).\n- 해내다: tackle(문제를 붙잡고 씨름), accomplish(목표를 이룸), make it(제때 도착하거나 성공).\n- 경동사 확장: take a nap, take a peek, take a sip, take a stroll, take a quick glance. 동사 하나(nap, peek)보다 덩어리가 더 구어적이고 '잠깐·한 번'의 느낌을 준다.\n- 구어 대체: crash(남의 집에서 자다), bail(약속을 펑크 내다). 둘 다 친구 사이 표현이다.\n## 8. 실전 연결\n- 직장: 코드 리뷰 요청은 \"Can you take a look?\", 장애 보고는 \"It went down at 3\", 회고는 \"We made the call to roll back\".\n- 면접: \"I made the decision to...\"는 주도성을 보여 준다. \"I got the chance to...\"는 기회를 겸손하게 말하는 표현이다.\n- 듣기: got it, get it, gotta는 연음으로 \"가릿\", \"게릿\", \"가러\"처럼 들린다(상세는 연음 주제).\n> 메타인지 포인트: get의 의미 여섯 가지를 예문 없이 각각 내 문장으로 1초 안에 말할 수 있는지 점검하라. \"make vs do\"를 감으로 고르고 있다면 '결과물이 생기나?' 질문으로 근거를 댈 수 있어야 진짜 아는 것이다.",
 "sum": "get·have·make·take·do·go는 모두 1K 최상위지만 뜻이 약해 덩어리의 재료가 된다. get은 받다·되다·도착하다·이해하다(I get it), make는 결과를 만들 때(make a decision), do는 정해진 일(do the dishes), 미국 영어는 take a look·take a shower 쪽이 기본값이다. '하다' 직역(make a party, do a mistake)을 피하고, go는 구어 서술에서 '말하다'(And he goes...)로도 쓴다.",
 "vocab": [
  {
   "w": "grab",
   "ko": "(가볍게) 사다·가져오다·먹다",
   "ex": "Let's grab lunch after the standup.",
   "band": "2K",
   "rank": 1808
  },
  {
   "w": "crash",
   "ko": "(남의 집에서) 자다, 곯아떨어지다",
   "ex": "Can I crash at your place tonight?",
   "band": "2K",
   "rank": 1710
  },
  {
   "w": "obtain",
   "ko": "얻다, 취득하다(공식 톤)",
   "ex": "You'll need to obtain a permit first.",
   "band": "2K",
   "rank": 1622
  },
  {
   "w": "tackle",
   "ko": "(문제를) 붙잡고 해결하려 하다",
   "ex": "Let's tackle the flaky tests first.",
   "band": "4K",
   "rank": 3594
  },
  {
   "w": "accomplish",
   "ko": "이루다, 해내다",
   "ex": "What do you want to accomplish this quarter?",
   "band": "4K",
   "rank": 3347
  },
  {
   "w": "fetch",
   "ko": "가서 가져오다(미국 구어에선 go get이 더 흔함)",
   "ex": "Could you fetch the charger from my desk?",
   "band": "6-10K",
   "rank": 8230
  },
  {
   "w": "snag",
   "ko": "(운 좋게) 잡다·구하다",
   "ex": "I snagged a parking spot right by the door.",
   "band": "10K+",
   "rank": 14257
  },
  {
   "w": "bail",
   "ko": "(약속을) 펑크 내다, 빠지다",
   "ex": "Sorry I bailed on you last night.",
   "band": "6-10K",
   "rank": 5568
  },
  {
   "w": "nap",
   "ko": "낮잠(take a nap)",
   "ex": "I'm gonna take a quick nap before dinner.",
   "band": "6-10K",
   "rank": 7520
  },
  {
   "w": "glance",
   "ko": "힐끗 봄(take a glance)",
   "ex": "Can you take a quick glance at my slides?",
   "band": "6-10K",
   "rank": 6320
  },
  {
   "w": "peek",
   "ko": "살짝 엿봄(take a peek)",
   "ex": "Take a peek at the new office, it's nice.",
   "band": "6-10K",
   "rank": 9129
  },
  {
   "w": "sip",
   "ko": "한 모금(take a sip)",
   "ex": "Take a sip, it's not that spicy.",
   "band": "6-10K",
   "rank": 8111
  },
  {
   "w": "stroll",
   "ko": "산책, 느긋한 걸음(take a stroll)",
   "ex": "We took a stroll around Lady Bird Lake.",
   "band": "6-10K",
   "rank": 9009
  }
 ],
 "essay": {
  "q": "금요일 오후, 친한 동료에게 이번 주에 있었던 일(실수 하나, 결정 하나, 주말 계획)을 60~90초로 캐주얼하게 이야기한다. get·have·make·take·do·go의 덩어리 표현을 최대한 자연스럽게 섞어라.",
  "intro": "Man, this week was a lot. Do you have a minute? (화제 열기)",
  "body": [
   "On Tuesday I made a pretty dumb mistake in a deploy script, and the staging cluster went down for like an hour. (실수: make a mistake, go down)",
   "My lead took a look and goes, 'Oh, it's just a missing flag.' I wanted to crawl under my desk. (구어 서술: take a look, goes)",
   "But I got it fixed, and we made the decision to add a check so it doesn't happen again. (결과와 결정: get it fixed, make the decision)",
   "This weekend I'm just gonna take it easy, do some laundry, and maybe have a few friends over on Sunday. (주말 계획: take it easy, do laundry, have people over)"
  ],
  "concl": "Anyway, I need to take a break. Wanna grab a coffee?",
  "kw": [
   "made a mistake",
   "went down",
   "took a look",
   "goes",
   "got it fixed",
   "made the decision",
   "do some laundry",
   "have a few friends over",
   "take a break"
  ]
 },
 "rel": [
  "vs-phrasal-move",
  "vs-collocations",
  "vs-frequency-map"
 ]
},
{
 "id": "vs-word-families",
 "s": "vs",
 "area": "어휘 지도와 빈도",
 "title": "단어 가족·접사로 어휘 넓히기",
 "kw": [
  "seven-ish",
  "rewatching",
  "underrated",
  "overthinking",
  "doable",
  "Just google it.",
  "deal-breaker",
  "biweekly"
 ],
 "cues": [
  [
   "친구와 저녁 약속을 잡는데 정확한 시간은 모르겠고 \"7시쯤\"이라고 가볍게 말하려면?",
   "\"Let's meet at seven-ish.\" 또는 \"around seven\". -ish는 '대략'이라는 뜻의 접미사다(Merriam-Webster: fortyish처럼 나이, 같은 사전의 어린이용 정의에는 eight-ish처럼 시간 예시). 단독으로 \"Are you done?\" \"Ish.\"처럼 '대충 그렇다'는 뜻으로도 쓴다. Oxford Learner's는 이 단독 ish를 informal·영국식으로 표시하지만 미국 구어에서도 들린다."
  ],
  [
   "친구에게 \"그 드라마 다시 보는 중인데, 진짜 저평가됐어\"라고 말하려면?",
   "\"I'm rewatching it right now. It's so underrated.\" re-(다시)+watch, under-(덜)+rated(평가된). 반대는 overrated(과대평가된)다. \"That place is overrated.\"는 식당이나 관광지를 평가할 때 자주 쓰는 구어 표현이다."
  ],
  [
   "동료가 \"I tend to overcommit.\"이라고 했다. 처음 듣는 단어지만 뜻을 추측하고 확인하는 말은?",
   "over-(지나치게)+commit(약속하다) → '너무 많은 일을 떠맡다'로 추측한다. 확인: \"You mean you take on too much?\" over-는 overthink, overshare, oversleep처럼 '지나치게'라는 뜻으로 생산적으로 붙는다. 다만 overlook(놓치다, 내려다보다)이나 oversee(감독하다)처럼 '지나치게'가 아닌 경우도 있어서 추측한 뒤 확인하는 게 안전하다."
  ],
  [
   "창고 안전 표지에 \"INFLAMMABLE\"이 붙어 있다. 한국어 화자가 접사로 추측할 때 생기는 위험과 올바른 뜻은?",
   "in-을 부정 접두사로 보면 '불에 안 타는'으로 오해하기 쉽지만, inflammable은 flammable과 같은 뜻(불붙기 쉬운)이다(Merriam-Webster). in-이 부정이 아니라 inflame(불붙이다)에서 왔기 때문이다. 그래서 표지에는 flammable/nonflammable이 권장된다. 같은 유형의 함정: priceless(값을 매길 수 없을 만큼 귀한), invaluable(매우 귀중한)."
  ],
  [
   "동료가 회의가 \"biweekly\"라고 했다. 오해를 막으려면 어떻게 확인하나?",
   "\"Biweekly as in every two weeks, or twice a week?\" Merriam-Webster도 bi-가 '2마다'와 '2번' 둘 다 될 수 있어 biweekly는 본질적으로 모호하다고 설명한다. 주 2회라면 semiweekly나 twice a week가 분명하다. 급여 일정이나 반복 일정처럼 돈과 시간이 걸린 말은 늘 이렇게 되물어 확인한다."
  ],
  [
   "\"검색해 봐\", \"문자 줘\"를 원어민처럼 한 단어 동사로 말하려면? 그리고 명사·동사로 둘 다 쓰는 단어에서 생기는 발음 차이는?",
   "\"Just google it.\" / \"Text me.\" 명사를 그대로 동사로 쓰는 품사 전환이다(google은 Merriam-Webster에 소문자 동사로 실려 있음). 반대로 동사를 명사로 쓰는 a must-have, a good read도 흔하다. 두 음절 단어는 품사에 따라 강세가 바뀌기도 한다: a REfill(명사) vs to reFILL(동사), a REcord vs to reCORD."
  ]
 ],
 "notes": "## 1. 상황 한눈에\n- 단어 가족(word family)은 기본형 + 굴절형 + 파생형의 묶음이다(decide, decides, decision, decisive, indecisive). Nation(2006)의 커버리지 연구는 접사 80여 개를 포함하는 이 단위로 셌다.\n- 이 사이트 도구(굴절형만 합침)로 보면 차이가 선명하다: **decide 1K, decision 1K, decisive 6-10K, indecisive 10K+**. 단어형 순위로는 멀리 떨어진 단어들이 가족 단위로는 한 칸이다. 핵심어 하나와 접사 지식이 있으면 6-10K·10K+ 단어 상당수를 \"거의 공짜로\" 알아들을 수 있다.\n- 하지만 **수용은 공짜, 산출은 유료**다. decisive가 '결단력 있는'(a decisive leader)과 '결정적인'(a decisive win) 두 뜻을 갖는 것처럼, 파생어는 뜻과 연어가 따로 굳어 있다. 들을 때는 추측하고, 말할 때는 확인된 덩어리를 쓴다.\n## 2. 생산적 접사: 구어에서 새 단어를 만드는 부품\n| 접사 | 뜻 | 구어 예 | 뉘앙스·주의 |\n|---|---|---|---|\n| un- | 아님 / 되돌림 | unbelievable, unplug, unfollow | 동사 앞 un-은 '반대 동작'(unplug = 플러그 뽑기) |\n| re- | 다시 | rewatch, redo, rethink | rethink는 '재고하다', 비판적 뉘앙스도 |\n| over- / under- | 지나치게 / 덜 | overthink, overshare, underrated, underestimate | overlook·oversee처럼 '과다'가 아닌 예외 있음 |\n| -able | ~할 수 있는 | doable, relatable, reusable | doable은 \"빡빡하지만 가능\" 뉘앙스 |\n| -ish | 대략, 좀 ~한 | seven-ish, tired-ish, reddish | 단독 \"Ish.\"는 캐주얼(Oxford Learner's: informal) |\n| -y | ~한 성질의 | picky, bossy, moody, sleepy | 사람 성격에 붙으면 대개 비판적 |\n| -ie | 애칭, ~광 | foodie, techie, selfie | 친근하고 가벼운 말투 |\n| mis- / out- | 잘못 / 넘어서 | misread, outgrow, outdo | outgrow는 '커서 못 입게 되다'·'졸업하다' |\n## 3. 품사 전환·합성어\n- **품사 전환(zero derivation)**: 형태 변화 없이 품사만 바뀐다. google it(Merriam-Webster 동사 표제, 첫 용례 2000), text me, a must-have, a must-see, a good read, a quick fix. 앱·브랜드 이름을 동사로 쓰는 말은 구어에서 흔하지만, 사전 등재 여부는 단어마다 다르다.\n- **강세 이동**: 두 음절 명사·동사 쌍은 명사는 앞, 동사는 뒤에 강세가 오는 경우가 많다(REfill/reFILL, PERmit/perMIT, PREsent/preSENT). 상세는 강세·억양 주제.\n- **합성어**: life hack(Merriam-Webster 두 단어 표기, 첫 용례 2004), deal-breaker(붙임표 표기가 표제, dealbreaker·deal breaker도 허용, 1965), workaround, downside, no-brainer, go-to(my go-to place). 띄어쓰기·붙임표는 사전마다 다르므로 글로 쓸 때는 사전을 확인한다.\n## 4. 교과서 영어 vs 원어민 구어\n| 교과서식 | 원어민이 실제로 | 왜 |\n|---|---|---|\n| I will watch it again. | I'm rewatching it. | 접두사 하나로 압축 |\n| It is evaluated lower than it deserves. | It's so underrated. | 평가형 파생어가 구어 기본값 |\n| I think about it too much. | I'm overthinking it. | over-로 '과다' 표현 |\n| It is possible, but difficult. | It's doable. | -able 형용사 한 단어 |\n| Please search on the internet. | Just google it. | 명사→동사 전환 |\n| around seven o'clock | seven-ish | 캐주얼한 근사치 |\n| That is a reason I cannot accept. | That's a deal-breaker. | 합성 명사 한 단어 |\n## 5. 대화 예시\n~~~dialog\nA: So what are you up to this weekend?\n→ 그래서 이번 주말에 뭐 해?\nB: Honestly? Rewatching an old show. It's super underrated.\n→ 솔직히? 옛날 드라마 다시 보기. 진짜 저평가된 작품이야.\nA: Nice. Wanna get tacos Saturday? Like, seven-ish?\n→ 좋네. 토요일에 타코 먹을래? 한 7시쯤?\nB: Seven's doable. Just not that new place on South Congress. It's way overpriced.\n→ 7시 가능해. 근데 사우스 콩그레스에 새로 생긴 데는 빼고. 너무 비싸.\nA: Fair. Parking there is a deal-breaker anyway.\n→ 인정. 어차피 거기 주차가 최악이라 안 돼.\nB: Ha, I was overthinking where to go. Let's just do the usual.\n→ 하, 어디 갈지 괜히 고민했네. 그냥 늘 가던 데 가자.\n~~~\n## 6. 한국어 화자의 함정\n- **접사 추측의 덫**: inflammable(= 불붙기 쉬운), priceless(= 값을 매길 수 없이 귀한), invaluable(= 매우 귀중한), restless(= 가만히 못 있는, 불안한). 형태만 보고 부정으로 읽으면 뜻이 정반대가 된다.\n- **비슷한 파생어 혼동**: sensible(분별 있는) vs sensitive(예민한), economic(경제의) vs economical(절약되는), historic(역사적으로 중요한) vs historical(역사에 관한). 같은 가족이라도 접미사에 따라 뜻이 갈린다.\n- **bi- 모호성**: biweekly·bimonthly는 사전도 모호하다고 인정한다. 회의·급여·청구 주기를 들으면 every two weeks인지 twice a week인지 되묻는다.\n- **-y의 평가 뉘앙스**: picky, bossy, moody는 대개 비판이다. 상사나 동료를 직접 묘사할 때는 detail-oriented, decisive처럼 중립적인 말로 바꾼다.\n- **만든 단어 남용**: 부정 접두사는 단어마다 정해져 있다(impolite이지 unpolite가 아니고, impossible이지 unpossible이 아님). 아무 접사나 붙이면 어색하다. 듣고 추측하는 것은 자유롭게 하고, 말할 때는 실제로 들은 형태를 쓴다.\n## 7. 확장 표현·어휘 (3K~5K와 상황 어휘)\n- 평가: underrated, overrated, relatable, decisive, handy(쓸모 있는: That's a handy trick).\n- 일·생활: workaround(임시 해결책, IT 업계에서도 흔함), downside(단점, 반대는 upside), doable, unplug(전원을 뽑다, 휴대폰 끄고 쉬다).\n- 성격: picky(입맛·취향이 까다로운), underestimate(과소평가하다).\n## 8. 실전 연결\n- 직장: \"It's doable, but tight.\" \"What's the downside?\" \"There's a workaround for now.\" 일정과 위험을 말할 때 자주 쓰는 파생어다.\n- 생활: 식당과 동네 평가(overrated, overpriced), 약속 시간(seven-ish), 디지털 디톡스(unplug for the weekend).\n- 듣기: 모르는 긴 단어는 접사를 떼어 핵심어를 찾는다(un+believ+able). 핵심어가 1K~2K면 그 자리에서 거의 추측할 수 있다.\n> 메타인지 포인트: 단어 하나를 배울 때 가족(동사·명사·형용사형)을 함께 말할 수 있는지 점검하라. 접사로 추측한 뜻은 \"확인 전까지는 가설\"로 다루고, inflammable처럼 반대로 읽히는 예외 목록을 따로 관리하라.",
 "sum": "단어 가족 단위로 보면 decide(1K)를 아는 순간 decisive(6-10K)·indecisive(10K+)도 거의 공짜로 알아듣는다. un-·re-·over-·under-·-able·-ish·-y 같은 생산적 접사, google it 같은 품사 전환, deal-breaker 같은 합성어가 구어 어휘를 빠르게 넓힌다. 다만 inflammable·priceless·biweekly처럼 추측이 틀리는 함정이 있으므로, 들을 때는 추측하고 말할 때는 확인된 형태를 쓴다.",
 "vocab": [
  {
   "w": "decisive",
   "ko": "결단력 있는; 결정적인",
   "ex": "We need someone decisive to make the call.",
   "band": "6-10K",
   "rank": 8506
  },
  {
   "w": "unbelievable",
   "ko": "믿을 수 없는, 엄청난",
   "ex": "The traffic on I-35 was unbelievable today.",
   "band": "6-10K",
   "rank": 6203
  },
  {
   "w": "overthink",
   "ko": "지나치게 생각하다",
   "ex": "You're overthinking it. Just send the email.",
   "band": "10K+",
   "rank": 25647
  },
  {
   "w": "doable",
   "ko": "(빡빡하지만) 할 수 있는",
   "ex": "Friday is tight, but it's doable.",
   "band": "10K+",
   "rank": 27041
  },
  {
   "w": "underrated",
   "ko": "과소평가된, 저평가된",
   "ex": "Honestly, that taco place is so underrated.",
   "band": "10K+",
   "rank": 12721
  },
  {
   "w": "relatable",
   "ko": "공감되는, 내 얘기 같은",
   "ex": "That meme is way too relatable.",
   "band": "10K+",
   "rank": 18740
  },
  {
   "w": "downside",
   "ko": "단점, 불리한 면",
   "ex": "The only downside is the commute.",
   "band": "10K+",
   "rank": 12721
  },
  {
   "w": "workaround",
   "ko": "임시 해결책, 우회 방법",
   "ex": "There's no fix yet, but we found a workaround.",
   "band": "10K+",
   "rank": 34359
  },
  {
   "w": "rewatch",
   "ko": "다시 보다",
   "ex": "I'm rewatching the whole series this weekend.",
   "band": "10K+",
   "rank": 20277
  },
  {
   "w": "picky",
   "ko": "(입맛·취향이) 까다로운",
   "ex": "My kid is a really picky eater.",
   "band": "10K+",
   "rank": 18230
  },
  {
   "w": "handy",
   "ko": "유용한, 편리한; 손재주 있는",
   "ex": "That's a handy little trick.",
   "band": "6-10K",
   "rank": 7090
  },
  {
   "w": "underestimate",
   "ko": "과소평가하다, 얕보다",
   "ex": "Don't underestimate how long the migration will take.",
   "band": "6-10K",
   "rank": 8001
  },
  {
   "w": "unplug",
   "ko": "(전원을) 뽑다; 디지털 기기에서 벗어나 쉬다",
   "ex": "I'm gonna unplug this weekend, no laptop.",
   "band": "10K+",
   "rank": 17526
  }
 ],
 "essay": {
  "q": "친구에게 최근 본 드라마나 다녀온 식당을 추천하며 장단점과 약속 제안을 60~90초로 말한다. 접두사·접미사 파생어와 합성어를 5개 이상 자연스럽게 넣어라.",
  "intro": "Okay, so I've been rewatching this show, and I think it's seriously underrated. (화제 제시: 파생어로 평가)",
  "body": [
   "The characters are super relatable, especially the guy who overthinks everything. That's basically me. (공감 포인트)",
   "The only downside is that the first season is kinda slow, so you have to push through it. (단점)",
   "But once it picks up, it's unbelievable. I finished the second season in like two days. (반전과 강조)",
   "If you want, come over Saturday and we can watch a couple episodes. Seven-ish works for me. (제안: 근사 시간)"
  ],
  "concl": "And if you hate it after one episode, that's not a deal-breaker. We'll just order pizza and talk.",
  "kw": [
   "rewatching",
   "underrated",
   "relatable",
   "overthinks",
   "downside",
   "unbelievable",
   "seven-ish",
   "deal-breaker"
  ]
 },
 "rel": [
  "vs-frequency-map",
  "vs-stress-intonation",
  "vs-register-nuance"
 ]
}
);
