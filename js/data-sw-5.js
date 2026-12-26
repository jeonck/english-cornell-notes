/* 미국 일상영어 회화 코넬 노트 데이터 (sw5) — 생성 파일 */
window.TOPICS = window.TOPICS || [];
window.TOPICS.push(
{
 "id": "sw-messages",
 "s": "sw",
 "area": "직장·커리어",
 "title": "업무 메시지: 이메일·슬랙 구어체",
 "kw": [
  "Hey, quick q",
  "Sounds good",
  "On it",
  "Just following up",
  "LMK",
  "No rush",
  "EOD",
  "Looping in"
 ],
 "cues": [
  [
   "슬랙에서 바쁜 시니어 엔지니어에게 질문하고 싶다. \"Hi\" 한 줄 보내고 답을 기다리지 않고 한 메시지로 끝내려면?",
   "\"Hey Dana, quick q — do you know if the staging cluster is still on 1.36? No rush, just planning the upgrade.\" 인사·질문·급한 정도를 한 메시지에 담는다. \"Hi\" 하나만 보내고 기다리면 상대가 알림을 두 번 확인해야 해서 많은 팀이 꺼린다(팀 문화마다 다름). quick q는 '짧은 질문' 신호, No rush는 압박을 낮추는 완충어."
  ],
  [
   "매니저가 \"Can you take a look at the alert noise on payments?\"라고 보냈다. 지금 바로 맡겠다는 뜻과, 계획에 동의만 한다는 뜻을 각각 짧게 답하면?",
   "바로 착수: \"On it!\" 또는 \"Will do — I'll dig in after standup.\" 계획에 동의: \"Sounds good.\" 또는 \"Works for me.\" Sounds good은 '그 계획 좋다'라는 동의라서 그 자체로는 내가 한다는 약속이 아니다. 행동을 맡을 때는 On it / Will do / I'll take it처럼 주어가 나인 표현을 쓰고, 가능하면 언제까지 할지 덧붙인다."
  ],
  [
   "외부 벤더에게 보낸 메일에 사흘째 답이 없다. 재촉하는 느낌 없이 리마인드하는 첫 문장과, 피해야 할 표현은?",
   "\"Just following up on this — any update on the renewal quote? Happy to hop on a quick call if that's easier.\" Just로 부담을 낮추고 대안(통화)을 제시한다. \"As per my last email\"이나 \"Did you see my email?\"은 '내 말 안 읽었냐'로 읽혀 수동 공격적으로 들릴 수 있다. 같은 스레드에 답장(reply)으로 올려 맥락을 유지하는 것이 기본."
  ],
  [
   "동료에게 보내는 메일마다 \"I hope this email finds you well.\"로 시작하고 있다. 무엇이 문제이고, 상황별 대안은?",
   "사내 동료에게 매번 쓰면 형식적이고 기계적으로 들린다. 동료: \"Hi Sam,\" 다음 바로 용건. 월요일: \"Hope you had a good weekend!\" 오랜만의 외부 연락: \"Hope you're doing well.\" 한 번 정도. 스레드가 이어지는 중에는 인사 없이 \"Thanks, Sam — that works.\"처럼 바로 답하는 것이 자연스럽다."
  ],
  [
   "다음 메시지가 어색하거나 무례하게 들리는 이유와 고친 문장은? \"Please check this and reply me ASAP.\" ",
   "① reply는 자동사라 reply to me가 맞다. ② ASAP는 마감 없이 압박만 줘서 무례하게 들리기 쉽다. ③ 명령형 Please check this가 딱딱하다. 고친 문장: \"Could you take a look when you get a chance? Ideally by EOD Thursday, since the release is Friday.\" 이유와 구체적 시한을 주면 정중하면서도 분명하다."
  ],
  [
   "동료가 \"Can we move the sync to 3?\"라고 물었는데 \"Ok.\"라고만 답했더니 화났냐는 말을 들었다. 왜 그렇게 읽혔고, 어떻게 답하면 좋았을까?",
   "짧은 답 + 마침표는 문자·채팅에서 퉁명스럽게(curt) 읽힐 수 있다는 인식이 흔하다(세대·회사 문화차 있음). \"Sure, 3 works!\" / \"Yep, works for me 👍\" / \"Sounds good, see you then.\"처럼 한두 단어를 더하거나 느낌표·이모지 반응으로 온도를 올린다. 이메일에서는 마침표가 표준이니 채팅 이야기로 한정."
  ]
 ],
 "notes": "## 1. 상황 한눈에\n- 미국 테크 직장의 글쓰기는 **이메일(격식 중간~높음)**과 **슬랙·팀즈 채팅(구어에 가까움)**으로 갈린다. 채팅은 말하듯 쓰되, 글에는 억양·표정이 없어서 **짧음이 차가움으로, 정중함이 거리감으로** 오해받는다.\n- 원칙 세 가지: ① 한 메시지에 용건을 끝낸다(BLUF, bottom line up front) ② 요청에는 이유와 시한을 붙인다 ③ 톤은 단어 하나(Just, No rush, Thanks!)와 문장부호로 조절한다.\n- 어휘 관점: 이 영역의 핵심은 1K 단어로 만드는 덩어리(follow up, loop in, take a look, get back to)와 약어다. ping(6-10K), nudge(10K+), recap(10K+)처럼 빈도 대역은 낮아도 직장에서는 매일 쓰는 상황 어휘가 많다.\n\n## 2. 핵심 표현\n| 표현 | 기능·뉘앙스 | 격식 | 예문 |\n|---|---|---|---|\n| Hey, quick q | 짧은 질문 예고, 부담 낮춤 | 캐주얼(채팅) | Hey, quick q — is the deploy freeze still on? |\n| Sounds good / Works for me | 계획·제안에 동의 | 캐주얼~중간 | Sounds good, let's do 2:30. |\n| On it / Will do | 내가 맡아 바로 한다 | 캐주얼 | On it — I'll have a fix up by noon. |\n| Just following up | 답이 없을 때 리마인드 | 중간(메일·채팅) | Just following up on the access request. |\n| LMK (let me know) | 답·의견을 달라 | 캐주얼(채팅만) | LMK if you want me to pair on it. |\n| No rush / Whenever you get a chance | 급하지 않음 표시 | 캐주얼~중간 | No rush, sometime this week is fine. |\n| Looping in Priya | 새 사람을 대화에 참여시킴 | 중간 | Looping in Priya, who owns the billing service. |\n| Circling back | 미뤄 둔 주제로 돌아옴 | 중간(남용 시 회사 말투) | Circling back on the on-call rotation question. |\n\n### 약어(채팅 위주, 이메일에선 절제)\n- **FYI** 참고로 / **EOD** 그날 업무 종료 시점 / **EOW** 주말 전 / **OOO** 부재중(out of office) / **PTO** 유급휴가 / **WFH** 재택 / **ETA** 예상 완료 시각 / **TL;DR** 요약 / **IMO** 내 생각엔 / **TBD** 미정.\n- EOD는 시간대마다 다르다. 분산 팀이면 \"by 5 p.m. CT\" 또는 \"EOD Central\"처럼 못 박는다. ASAP는 상사·외부인에게 쓰면 압박으로 들리기 쉬우니 구체 시각으로 바꾼다.\n\n## 3. 교과서 영어 vs 원어민 구어\n| 교과서식 | 원어민이 실제로 | 왜 |\n|---|---|---|\n| I would like to ask you a question. | Hey, quick q — | 채팅에서 예고문은 군더더기 |\n| I hope this email finds you well. | Hi Sam, (바로 용건) | 동료 사이 매번 쓰면 기계적 |\n| I am writing to inform you that ... | Heads up — ... / FYI, ... | 알림은 짧게 |\n| Please reply as soon as possible. | Could you get back to me by Thursday? | 시한이 구체적이어야 정중하고 명확 |\n| I understood. | Got it, thanks! | understood만 쓰면 군대식으로 딱딱 |\n| Please find attached the file. | I've attached the doc. / Attached is the doc. | 앞의 것은 낡은 격식체 |\n\n## 4. 대화 예시\n~~~dialog\nPriya: Hey, quick q — are you still seeing those 502s on checkout?\n→ 저기 짧게 하나만, 체크아웃에서 502 아직 보여?\nMe: Yep, a few every hour. I'm digging into it now.\n→ 응, 시간당 몇 개씩. 지금 파보는 중이야.\nPriya: Cool. LMK if you need access to the LB logs.\n→ 좋아. 로드밸런서 로그 권한 필요하면 말해.\nMe: Will do. Looping in Marcus since he touched the ingress config last week.\n→ 그럴게. 마르쿠스도 불러올게, 지난주에 인그레스 설정 건드렸거든.\nMarcus: Ah, that might be me. Taking a look 👀\n→ 아, 나 때문일 수도. 볼게.\nMe: No rush, it's not customer-blocking. I'll post a recap in the thread by EOD.\n→ 급하진 않아, 고객이 막힌 건 아니라서. 오늘 퇴근 전까지 스레드에 정리 올릴게.\n~~~\n\n~~~text\n이메일 뼈대: Hi Jordan, → 용건 한 줄(BLUF) → 배경 2~3줄 → 요청 + 시한 → Thanks, / Best,\n맺음말 격식: Thanks! (캐주얼) < Thanks, (기본) < Best, / Best regards, (외부·격식)\n~~~\n\n## 5. 한국어 화자의 함정\n- **\"Hi\" 한 줄 후 대기**: 한국식 예의(인사 먼저)지만 비동기 채팅에선 상대 시간을 두 번 쓴다. 인사와 용건을 한 메시지에.\n- **Sounds good ≠ 내가 할게**: 동의만 해 놓고 아무도 안 맡는 일이 생긴다. 행동은 On it / I'll take it.\n- **\"Kindly\", \"Please revert\"**: 일부 국제 영어에서 쓰지만 미국 직장에선 어색하거나 낡게 들린다. revert(되돌리다)를 '회신하다'로 쓰면 미국인은 헷갈린다. → get back to me, let me know.\n- **사과 과잉**: \"Sorry to bother you, sorry for the late reply\" 반복은 자신감 없어 보인다. → \"Thanks for your patience!\"로 바꾸기.\n- **마침표·느낌표 온도 차**: 채팅에서 \"Ok.\" \"Fine.\"은 차갑게, 느낌표 한 개는 친근하게 읽히기 쉽다. 다만 느낌표 연발은 가벼워 보이니 한 메시지에 하나 정도.\n- **Reply All 남용과 cc 누락**: 사람을 추가할 때는 \"Looping in ~\"으로 이유를 알리고, 빼줄 때는 \"Moving Kim to bcc to spare her inbox.\"라고 밝힌다.\n\n## 6. 확장 표현·어휘 (3K~5K와 상황 어휘)\n- thread(3K): reply in thread(스레드로 답하기)는 채널 소음을 줄이는 기본 매너.\n- urgent(5K)와 overdue(10K+): 진짜 급하면 제목에 [Urgent] 대신 영향과 시한을 쓴다. \"This is blocking the release at 3.\"\n- ping(6-10K)·nudge(10K+): \"I'll ping him\"은 메시지 보내기, \"Gentle nudge on this\"는 부드러운 재촉.\n- recap(10K+)·skim(10K+): 긴 회의 후 recap을 보내면 상대가 skim(훑어보기)할 수 있게 글머리표로.\n- curt(10K+)·abrupt(6-10K): 메시지가 '퉁명스럽다'는 평가 어휘. concise(10K+)는 긍정적 '간결함'.\n- 구동사: follow up on, loop in, get back to, circle back, hop on (a call). 상세는 \"구동사 ②: 관계·소통·문제 해결\".\n\n## 7. 실전 연결\n- 오스틴 회사 슬랙에서는 \"Hey y'all\"이 흔하게 보이는 편이고 성별 중립이라 \"Hey guys\" 대신 쓰기 좋다(회사 문화마다 다름). \"Hi all\", \"Hi team\"도 무난.\n- 이모지 반응(👍 ✅ 👀)은 '봤다/처리 중/완료' 신호로 쓰인다. 팀마다 의미 약속이 다르니 처음엔 남들이 어떻게 쓰는지 관찰.\n- 부탁 문장 자체의 공손 수위는 \"부탁·요청: 정중함 수위 조절\", 회의 후 정리 메일은 \"회의: 끼어들기·정리·후속 조치\" 참고.\n\n> 메타인지 포인트: 약어 뜻을 아는 것과 **언제 쓰면 안 되는지**(외부·상사 메일의 LMK, 시간대 없는 EOD)를 아는 것은 다르다. 내가 최근 보낸 메시지 5개를 다시 읽고 ① 한 메시지에 용건이 끝났는지 ② 시한이 있는지 ③ 마침표 하나로 차갑게 읽히지 않는지 점검해 보라.",
 "sum": "업무 채팅은 인사·용건·급한 정도를 한 메시지에 담고(Hey, quick q — ... No rush), 동의(Sounds good)와 착수(On it)를 구분한다. 리마인드는 Just following up으로 부드럽게, 시한은 ASAP 대신 EOD + 시간대처럼 구체적으로 쓴다. 채팅에서는 짧은 답 + 마침표가 차갑게 읽힐 수 있어 단어 하나·느낌표·이모지로 온도를 조절한다.",
 "vocab": [
  {
   "w": "ping",
   "ko": "(메시지로) 연락하다, 슬쩍 물어보다",
   "ex": "I'll ping Jordan and see if he's free.",
   "band": "6-10K",
   "rank": 8748
  },
  {
   "w": "nudge",
   "ko": "(부드러운) 재촉, 리마인드; 슬쩍 재촉하다",
   "ex": "Just a gentle nudge on the budget numbers.",
   "band": "10K+",
   "rank": 15946
  },
  {
   "w": "thread",
   "ko": "(채팅·메일의) 스레드, 이어진 대화",
   "ex": "Can you reply in the thread so the channel stays clean?",
   "band": "3K",
   "rank": 2655
  },
  {
   "w": "recap",
   "ko": "요약 정리; 요약하다",
   "ex": "I'll send a quick recap after the call.",
   "band": "10K+",
   "rank": 14056
  },
  {
   "w": "concise",
   "ko": "간결한(긍정적)",
   "ex": "Your update was super concise. Thanks!",
   "band": "10K+",
   "rank": 14874
  },
  {
   "w": "curt",
   "ko": "퉁명스러운, 무뚝뚝하게 짧은",
   "ex": "His reply felt a little curt, but I think he was just busy.",
   "band": "10K+",
   "rank": 22273
  },
  {
   "w": "abrupt",
   "ko": "갑작스럽고 무뚝뚝한",
   "ex": "Sorry if that message came off as abrupt.",
   "band": "6-10K",
   "rank": 9840
  },
  {
   "w": "urgent",
   "ko": "급한, 긴급한",
   "ex": "Is this urgent, or can it wait till Monday?",
   "band": "5K",
   "rank": 4815
  },
  {
   "w": "attachment",
   "ko": "첨부 파일",
   "ex": "The attachment didn't come through. Can you resend it?",
   "band": "6-10K",
   "rank": 7193
  },
  {
   "w": "overdue",
   "ko": "기한이 지난, 밀린",
   "ex": "The security review is a week overdue.",
   "band": "10K+",
   "rank": 14874
  },
  {
   "w": "skim",
   "ko": "훑어보다",
   "ex": "I only had time to skim it, but it looks good.",
   "band": "10K+",
   "rank": 13450
  },
  {
   "w": "typo",
   "ko": "오타",
   "ex": "Oops, typo. I meant Thursday, not Tuesday.",
   "band": "10K+",
   "rank": 15312
  },
  {
   "w": "draft",
   "ko": "초안; 초안을 쓰다",
   "ex": "I drafted a reply. Mind giving it a once-over?",
   "band": "2K",
   "rank": 1808
  }
 ],
 "essay": {
  "q": "같은 팀 동료 Alex에게 슬랙 DM으로, 지난주 부탁한 대시보드 접근 권한이 아직 안 나왔다고 리마인드하고, 금요일 데모 때문에 목요일까지 필요하다는 점을 친근하지만 분명한 톤으로 6~8줄 메시지 대화로 써라(Alex의 답 포함).",
  "intro": "Hey Alex, quick q — just following up on the Grafana access I asked about last week. (인사·리마인드를 한 메시지에)",
  "body": [
   "No rush on your end, but I've got a demo Friday morning, so ideally I'd have it by EOD Thursday, Central. (압박 낮추기 + 구체 시한·시간대)",
   "If it's easier, I can file a ticket instead. LMK which you prefer. (대안 제시)",
   "Alex: Oh shoot, totally slipped through the cracks. On it! (상대의 착수 답)",
   "Me: Thanks! I'll confirm once I can log in. (확인 약속)"
  ],
  "concl": "Me: Got it, works on my end 🙌 Really appreciate it! (마무리 감사, 온도 조절)",
  "kw": [
   "quick q",
   "just following up",
   "no rush",
   "EOD",
   "LMK",
   "on it",
   "works on my end",
   "appreciate it"
  ]
 },
 "rel": [
  "sw-requests",
  "sw-meetings",
  "vs-register-nuance"
 ]
},
{
 "id": "sw-interview",
 "s": "sw",
 "area": "직장·커리어",
 "title": "면접과 자기 PR",
 "kw": [
  "Tell me about yourself",
  "In my current role",
  "I was responsible for",
  "As a result",
  "That's a great question",
  "let me think about that",
  "What does success look like",
  "Is there any flexibility"
 ],
 "cues": [
  [
   "면접 첫 질문 \"Tell me about yourself.\"에 60~90초로 답하는 뼈대(현재-과거-미래)를 영어로 시작해 보라.",
   "\"Sure. I'm a platform engineer with about eight years of experience, mostly in Kubernetes and SRE. In my current role, I lead our internal developer platform... Before that, I built out on-prem infrastructure at ... And what draws me to this role is ...\" 현재(지금 하는 일) → 과거(그 근거가 된 경력 한두 개) → 미래(왜 이 자리)의 순서. 출생지·학력부터 연대순으로 읊는 것은 피한다."
  ],
  [
   "행동 질문 \"Tell me about a time you had to deal with a major incident.\"에서 STAR의 Action과 Result를 말할 때 쓸 문장 두 개는?",
   "Action: \"I pulled in the database team, rolled back the config, and set up a status page so support wasn't flying blind.\" Result: \"As a result, we restored service in about 40 minutes, and the postmortem led to a canary check that's caught two similar issues since.\" 행동은 I 주어로 내가 한 일을, 결과는 숫자와 이후 변화(lesson learned)로 끝낸다. MIT 커리어센터 가이드는 답의 대부분(약 60%)을 Action에 쓰라고 권한다."
  ],
  [
   "예상 못 한 질문에 머리가 하얘졌다. 침묵을 어색하지 않게 몇 초 버는 표현과, 남용하면 안 되는 것은?",
   "\"That's a great question — let me think about that for a second.\" / \"Hmm, let me make sure I pick the right example.\" / \"Can I take a moment to think?\" 3~5초 생각하는 것은 괜찮다. 다만 모든 질문에 \"That's a great question\"을 붙이면 습관어처럼 들리니 한두 번만. 질문이 모호하면 \"Just to make sure I understand, are you asking about ...?\"로 되묻는 것도 시간 벌기."
  ],
  [
   "약점 질문 \"What's your biggest weakness?\"에 상투적이지 않게 답하는 방법은?",
   "진짜이지만 직무에 치명적이지 않은 약점 + 개선 행동 + 현재 진행 상황. \"Early on, I tended to take on too much myself instead of delegating. I've been working on that — now I break work into tickets other people can pick up, and I check in on capacity in our weekly planning.\" \"I'm a perfectionist\" / \"I work too hard\"는 회피로 들리는 대표 상투구."
  ],
  [
   "리크루터가 첫 통화에서 \"What are your salary expectations?\"라고 묻는다. 숫자를 먼저 던지지 않고 범위를 물어보려면? 또 범위를 말해야 한다면?",
   "\"I'd love to learn more about the scope first, but could you share the range budgeted for this role?\" 범위를 말해야 하면 조사한 시장 데이터 기준으로: \"Based on my research for senior SRE roles in Austin, I'm looking at something in the range of X to Y in base, but I'm flexible depending on the overall package.\" 텍사스에는 주 차원의 급여 범위 공개 의무가 없어서(SHRM 정리 기준) 공고에 범위가 없을 수 있다. 협상은 조언이 아니라 표현 예시로만 참고."
  ],
  [
   "면접 끝에 \"Do you have any questions for us?\"라고 물을 때 \"No, I think you covered everything.\"이 아쉬운 이유와 대신 할 질문 두 개는?",
   "질문이 없으면 관심이 적어 보일 수 있다. \"What does success look like in the first 90 days?\" / \"What are the biggest challenges the team's facing right now?\" / \"How does the team handle on-call?\" 질문으로 역할의 실체를 확인하고, 내 경험과 연결할 기회를 만든다."
  ]
 ],
 "notes": "## 1. 상황 한눈에\n- 미국 테크 면접 흐름: 리크루터 스크린(phone screen) → 채용 매니저 면접 → 기술·시스템 디자인 → 행동(behavioral) 면접 → 오퍼·협상. 단계마다 언어 과제가 다르다.\n- 영어 면접에서 한국어 화자가 잃는 점수는 실력보다 **구조와 주어**에서 나온다. 구조 없이 길게 말하거나, 공을 we에 돌려 내 기여가 안 보이는 경우가 많다.\n- 행동 질문 답의 표준 틀은 **STAR**(Situation, Task, Action, Result). MIT 커리어센터 가이드는 대략 상황 20%, 과제 10%, 행동 60%, 결과 10%로 배분하고 I 문장으로 소유권을 보여 주라고 권한다.\n- 어휘 관점: accomplishment(6-10K), quantify(10K+), stakeholder(10K+)처럼 빈도는 낮아도 면접에서 반드시 듣고 써야 하는 단어가 있다. 반면 실제 답은 1K 동사(led, built, fixed, cut)로 짧고 힘 있게 말하는 쪽이 원어민답다.\n\n## 2. 핵심 표현\n| 표현 | 기능·뉘앙스 | 격식 | 예문 |\n|---|---|---|---|\n| In my current role, I ... | 현재 경력 소개의 시작 | 중간 | In my current role, I own the CI/CD platform. |\n| I was responsible for ... | STAR의 Task | 중간 | I was responsible for cutting our cloud bill. |\n| So what I did was ... | Action 전환, 구어적 | 캐주얼~중간 | So what I did was set up per-team cost dashboards. |\n| As a result, ... | Result 전환 | 중간 | As a result, we cut spend by about 20%. |\n| Looking back, I'd ... | 교훈, 성찰 | 중간 | Looking back, I'd involve security earlier. |\n| That's a great question — let me think | 생각할 시간 | 중간 | That's a great question — let me think about that. |\n| What does success look like ...? | 역할 기대치 질문 | 중간 | What does success look like in the first six months? |\n| Is there any flexibility on ...? | 조건 협상 | 중간(정중) | Is there any flexibility on the base salary? |\n\n## 3. 교과서 영어 vs 원어민 구어\n| 교과서식 | 원어민이 실제로 | 왜 |\n|---|---|---|\n| I was born in Seoul and graduated from ... | I'm a platform engineer with eight years in ... | 자기소개는 현재 역할부터 |\n| We solved the problem together. | I led the rollback, and we restored service in 40 minutes. | 내 기여 + 숫자 |\n| My weakness is that I am a perfectionist. | I used to over-own tasks; here's how I fixed it. | 상투구는 회피로 들림 |\n| I don't have any questions. | What are the biggest challenges for the team right now? | 관심·적합성 신호 |\n| How much is the salary? | Could you share the range for this role? | 직설 질문보다 범위 요청이 관례적 |\n| Thank you for your time. (구두로만) | Thanks again for your time today — I really enjoyed ... (메일) | 면접 후 감사 메일이 흔한 관행 |\n\n## 4. 대화 예시\n~~~dialog\nInterviewer: Tell me about a time you disagreed with a teammate.\n→ 동료와 의견이 달랐던 경험을 말해 주세요.\nMe: Sure. Last year, a senior dev wanted to skip load testing to hit a launch date.\n→ 네. 작년에 한 시니어 개발자가 출시일을 맞추려고 부하 테스트를 건너뛰자고 했어요.\nMe: I was responsible for the platform's reliability, so I was pretty worried about it.\n→ 제가 플랫폼 안정성 담당이라 꽤 걱정됐죠.\nMe: So what I did was propose a scaled-down test we could run in two hours, not two days.\n→ 그래서 이틀이 아니라 두 시간이면 되는 축소 테스트를 제안했어요.\nInterviewer: How did they react?\n→ 그분 반응은 어땠나요?\nMe: Skeptical at first, but the test caught a connection pool limit. As a result, we launched on time without an outage.\n→ 처음엔 반신반의했는데, 테스트에서 커넥션 풀 한도 문제가 잡혔어요. 그 결과 장애 없이 제때 출시했습니다.\nMe: Looking back, I'd bring the data to that conversation even earlier.\n→ 돌아보면 그 대화에 데이터를 더 일찍 들고 갔을 것 같아요.\n~~~\n\n~~~text\nTell me about yourself 뼈대 (60~90초)\n현재: I'm a ___ with ___ years in ___. In my current role, I ___.\n과거: Before that, I ___, where I ___ (숫자 하나).\n미래: What draws me to this role is ___.\n~~~\n\n## 5. 한국어 화자의 함정\n- **겸손이 소극성으로 읽힘**: \"I just helped a little\"은 한국에선 미덕이지만 미국 면접에선 기여가 없었다는 뜻이 된다. 사실대로 I led / I designed / I proposed.\n- **we와 I 혼동**: 팀 이야기는 we, 내 행동은 I로 분리. 면접관은 \"What was your part?\"를 되묻게 된다.\n- **Result 없이 끝남**: 이야기가 Action에서 멈추면 \"So what happened?\"를 듣는다. 숫자(시간, 비용, 장애 횟수)와 이후 변화로 닫는다.\n- **과한 사과·자기 영어 비하**: \"Sorry, my English is not good\"으로 시작하지 않는다. 막히면 \"Let me rephrase that.\"\n- **연봉 질문에 즉답 또는 회피만**: 범위를 묻거나, 조사한 범위를 base와 total compensation(주식·보너스 포함)을 구분해 말한다. 텍사스는 주 차원의 급여 이력 질문 금지·급여 범위 공개 의무가 없다(SHRM 정리 기준, 법은 바뀔 수 있음). 반면 캘리포니아·콜로라도·워싱턴·뉴욕 등은 공고에 급여 범위를 쓰도록 한다. 실제 협상·법률 판단은 전문가·공식 안내를 따르라.\n- **부적절한 질문 대처**: 나이·종교·출신 등 보호 특성 질문은 EEOC가 피하라고 권하는 영역이다. 표현만 준비: \"I'm not sure how that relates to the role, but I'm happy to talk about my experience with ...\"\n\n## 6. 확장 표현·어휘 (3K~5K와 상황 어휘)\n- initiative(3K): \"I took the initiative to ~\"는 자발성 강조의 정석 표현.\n- ownership(4K): \"I took ownership of the migration\" — 미국 테크 문화에서 자주 평가되는 가치어.\n- negotiate(4K), salary(4K), compensation(5K), equity(5K): 오퍼 단계 필수. equity는 '주식 보상', base는 기본급, sign-on bonus는 입사 보너스.\n- weakness(5K), setback(10K+): \"a setback I learned from\"처럼 실패 질문에 쓴다.\n- recruiter(10K+), stakeholder(10K+), quantify(10K+): \"I always try to quantify impact.\"\n- 감사 메일: \"Thanks again for taking the time to chat today. I especially enjoyed hearing about ~. Looking forward to next steps.\" 보통 당일~하루 안에 보내는 편이 일반적(회사마다 다름).\n\n## 7. 실전 연결\n- 오스틴의 반도체·엔터프라이즈 AI 회사 면접에서는 \"Why Austin?\" \"Are you open to hybrid?\"가 자주 나온다. \"I'm based in Austin and I'm open to hybrid, ideally two or three days in the office.\"처럼 조건을 문장 하나로.\n- 화상 면접에서 안 들리면 \"Sorry, you cut out for a second. Could you repeat the last part?\" — 연결 탓으로 돌리는 자연스러운 되묻기.\n- 질문을 다시 확인하는 표현은 \"질문 형태와 짧은 대답\", 군말로 시간 버는 방법은 \"군말·완곡·얼버무리기\" 참고.\n\n> 메타인지 포인트: STAR를 '안다'와 **2분 안에 숫자로 끝나는 이야기를 5개 꺼낼 수 있다**는 다르다. 갈등·실패·리더십·장애·영향력 다섯 범주에 이야기 하나씩을 녹음해 보고, Action이 I 문장인지, Result에 숫자가 있는지 확인하라.",
 "sum": "Tell me about yourself는 현재 역할 → 근거 경력 → 이 자리를 원하는 이유 순으로 60~90초에 말한다. 행동 질문은 STAR로, Action은 I 주어(So what I did was ...), Result는 As a result + 숫자로 닫는다. 막히면 That's a great question — let me think about that으로 시간을 벌고, 연봉은 범위를 묻거나 조사한 범위를 말하며 Is there any flexibility on ...?로 조정한다.",
 "vocab": [
  {
   "w": "compensation",
   "ko": "보상(기본급+보너스+주식 전체)",
   "ex": "What's the total compensation, including equity?",
   "band": "5K",
   "rank": 4057
  },
  {
   "w": "negotiate",
   "ko": "협상하다",
   "ex": "Is the start date something we can negotiate?",
   "band": "4K",
   "rank": 3996
  },
  {
   "w": "salary",
   "ko": "연봉, 급여",
   "ex": "The salary is a bit below what I was expecting.",
   "band": "4K",
   "rank": 3037
  },
  {
   "w": "weakness",
   "ko": "약점",
   "ex": "One weakness I've been working on is public speaking.",
   "band": "5K",
   "rank": 4057
  },
  {
   "w": "accomplishment",
   "ko": "성취, 이룬 일",
   "ex": "My proudest accomplishment was cutting our deploy time in half.",
   "band": "6-10K",
   "rank": 6856
  },
  {
   "w": "equity",
   "ko": "(보상으로서의) 주식, 지분",
   "ex": "How does the equity vest?",
   "band": "5K",
   "rank": 4057
  },
  {
   "w": "relocate",
   "ko": "이주하다, 근무지를 옮기다",
   "ex": "Would I need to relocate, or is this role remote?",
   "band": "6-10K",
   "rank": 8882
  },
  {
   "w": "quantify",
   "ko": "수치로 나타내다",
   "ex": "Can you quantify the impact of that change?",
   "band": "10K+",
   "rank": 14257
  },
  {
   "w": "stakeholder",
   "ko": "이해관계자",
   "ex": "I kept the stakeholders updated every week.",
   "band": "10K+",
   "rank": 11827
  },
  {
   "w": "initiative",
   "ko": "자발성, 솔선; 계획",
   "ex": "I took the initiative to write the runbook.",
   "band": "3K",
   "rank": 2873
  },
  {
   "w": "ownership",
   "ko": "주인의식, 책임지고 맡음",
   "ex": "I took ownership of the on-call process.",
   "band": "4K",
   "rank": 3594
  },
  {
   "w": "recruiter",
   "ko": "채용 담당자, 리크루터",
   "ex": "The recruiter said I'd hear back by Friday.",
   "band": "10K+",
   "rank": 14257
  },
  {
   "w": "setback",
   "ko": "차질, 좌절",
   "ex": "That project hit a big setback, but we learned a lot.",
   "band": "10K+",
   "rank": 12897
  }
 ],
 "essay": {
  "q": "오스틴의 한 AI 인프라 회사 시니어 SRE 면접. 면접관이 \"Tell me about a time you made a mistake.\"라고 묻는다. STAR 구조로 60~90초 답변을 영어로 말하거나 써라(실수 인정 → 대응 → 결과 숫자 → 교훈).",
  "intro": "That's a great question — let me think about that for a second. Sure, about two years ago, I pushed a network policy change that blocked traffic to our metrics stack. (시간 벌기 + 상황)",
  "body": [
   "I was responsible for the cluster's security baseline, so the change was mine to own. (Task, 책임 명시)",
   "So what I did was roll it back within ten minutes, post an update in the incident channel, and walk the team through what happened. (Action, I 주어)",
   "As a result, we lost about fifteen minutes of metrics but no customer traffic. (Result, 숫자)",
   "Looking back, I'd test policy changes in a staging namespace first, and that's now part of our checklist. (교훈과 개선)"
  ],
  "concl": "So it was a tough lesson, but it made our rollout process a lot safer.",
  "kw": [
   "that's a great question",
   "I was responsible for",
   "so what I did was",
   "as a result",
   "looking back",
   "own",
   "about two years ago"
  ]
 },
 "rel": [
  "sw-storytelling",
  "lf-introductions",
  "vs-fillers-hedging"
 ]
},
{
 "id": "sw-feedback-conflict",
 "s": "sw",
 "area": "직장·커리어",
 "title": "피드백 주고받기·갈등 다루기",
 "kw": [
  "One thing I'd suggest",
  "Have you considered",
  "That's fair",
  "I hear you",
  "Can you walk me through",
  "That's on me",
  "I'm at capacity",
  "Let's find a middle ground"
 ],
 "cues": [
  [
   "주니어 동료의 PR을 리뷰하다가 재시도 로직이 함수 곳곳에 흩어져 있는 것을 봤다. 기를 꺾지 않으면서 고쳐 달라고 코멘트를 남기면?",
   "\"Nice work overall — the tests are really thorough. One thing I'd suggest is pulling the retry logic into its own helper. That way it's easier to test and reuse. Happy to pair on it if you want.\" 구체적 칭찬 → 제안(One thing I'd suggest) → 이유(That way ...) → 도움 제안. \"You should ~\" / \"This is wrong\"보다 행동과 이유에 초점을 둔다."
  ],
  [
   "매니저가 \"Your updates in standup are a bit hard to follow.\"라고 했다. 방어적이지 않게 받고, 구체적 예를 요청하려면?",
   "\"That's fair, thanks for telling me. Can you walk me through an example, so I know what to change?\" 또는 \"I hear you. Would it help if I led with the blocker first?\" \"Yes, but ...\"로 바로 변명하면 방어적으로 들린다. 먼저 인정(That's fair) → 명확화 요청 → 개선안 제시 순서."
  ],
  [
   "설계 회의에서 동료가 모든 서비스를 한 번에 마이그레이션하자고 한다. 존중하면서 반대 의견을 내고 대안을 제시하려면?",
   "\"I see where you're coming from — doing it in one go would save a lot of coordination. I'd push back a little on the risk, though. What if we start with two low-traffic services and expand from there?\" 상대 논리 인정 → 우려(I'd push back a little / I'm a bit worried about) → 질문형 대안(What if we ...?). 의견을 사람이 아닌 계획에 향하게 한다."
  ],
  [
   "내가 리뷰에서 놓친 설정 변경 때문에 장애가 났다. 회고 자리에서 책임을 깔끔하게 인정하고 재발 방지를 말하려면?",
   "\"That's on me — I approved the change without checking the timeout values. Here's what I'm doing so it doesn't happen again: I've added a config diff check to the pipeline.\" That's on me / I dropped the ball로 짧게 인정하고 바로 개선 행동으로 넘어간다. \"Sorry, sorry, I'm so sorry\" 반복이나 \"Mistakes were made\" 같은 수동태 회피는 둘 다 신뢰를 깎는다."
  ],
  [
   "이미 일이 넘치는데 PM이 새 작업을 또 맡기려 한다. 관계를 해치지 않고 경계를 세우려면?",
   "\"I'd love to help, but honestly I'm at capacity this sprint. If this is a priority, which of my current tasks should I push to next sprint?\" 또는 \"I don't have the bandwidth right now, but I could look at it Thursday.\" 거절만 하지 말고 우선순위 결정을 상대에게 돌려주거나 대안 시점을 준다. 상세 거절 표현은 \"거절·핑계·미루기\" 참고."
  ],
  [
   "I hear you / I understand / I agree 세 가지의 차이와, I hear you가 오히려 상대를 화나게 하는 경우는?",
   "I agree는 동의. I understand는 이해했다는 뜻으로 중립. I hear you는 '네 입장·감정을 받아들였다'는 인정이지 동의는 아니다. 그래서 \"I hear you, but ...\"를 반복하거나 감정이 큰 상대에게 기계적으로 쓰면 '듣는 척'으로 받아들여질 수 있다. 진심을 보이려면 상대 말을 요약해 돌려준다: \"So the main issue is the late handoffs, right?\" "
  ]
 ],
 "notes": "## 1. 상황 한눈에\n- 미국 직장의 피드백 문화는 **직접적이되 부드럽게**다. 문제는 분명히 말하지만, 사람이 아니라 행동과 영향에 초점을 맞추고 완충어(One thing, a little, I wonder if)로 온도를 낮춘다.\n- 유명한 틀 둘: ① **SBI**(Situation-Behavior-Impact, Center for Creative Leadership): 상황을 특정하고, 구체적 행동을 묘사하고, 그 영향을 설명한다. ② 칭찬→개선→격려(흔히 feedback sandwich라 부름). 후자는 칭찬이 형식적이면 '빵'만 남고 핵심이 묻힌다는 비판도 있어, 칭찬은 구체적일 때만 쓴다.\n- 갈등 장면의 공식: **인정(acknowledge) → 내 관점 → 질문형 대안 → 합의 확인**.\n- 어휘 관점: defensive(4K), compromise(4K), boundary(4K), capacity(2K)는 대역은 높지만 이 맥락의 쓰임(be at capacity, set boundaries)이 핵심. pushback·bandwidth(둘 다 10K+)는 사전 대역은 낮아도 테크 직장 회의에서 자주 쓰인다.\n\n## 2. 핵심 표현\n| 표현 | 기능·뉘앙스 | 격식 | 예문 |\n|---|---|---|---|\n| One thing I'd suggest is ... | 부드러운 개선 제안 | 중간 | One thing I'd suggest is adding alerts for that. |\n| Have you considered ...? | 질문형 제안, 상대 판단 존중 | 중간 | Have you considered caching the response? |\n| That's fair. | 비판 수용, 방어 해제 | 캐주얼~중간 | That's fair, I rushed that doc. |\n| I hear you. | 감정·입장 인정(동의 아님) | 캐주얼 | I hear you. That deadline was tight. |\n| Can you walk me through ...? | 구체적 설명 요청 | 중간 | Can you walk me through what you saw? |\n| I'd push back a little on ... | 부드러운 반대 | 중간 | I'd push back a little on the timeline. |\n| That's on me. | 짧고 깔끔한 책임 인정 | 캐주얼~중간 | That's on me, I missed that alert. |\n| I'm at capacity. | 과부하 경계 설정 | 중간 | I'm at capacity until the migration's done. |\n| Let's find a middle ground. | 절충 제안 | 중간 | Let's find a middle ground. Ship Friday with a flag? |\n\n## 3. 교과서 영어 vs 원어민 구어\n| 교과서식 | 원어민이 실제로 | 왜 |\n|---|---|---|\n| You made a mistake here. | I think this might break if the list is empty. | 사람이 아닌 코드·행동에 초점 |\n| You must fix this. | This needs a fix before we merge. | must는 명령조로 강함 |\n| I disagree with you. | I see it a bit differently. | 같은 반대라도 온도 낮춤 |\n| I am sorry. It is my fault. | That's on me. Here's the fix. | 짧은 인정 + 해결로 전환 |\n| I cannot do it. | I don't have the bandwidth this week. | 거절 대신 용량 문제로 표현 |\n| Thank you for your feedback. (형식적) | Thanks, that's really helpful. I'll try that next time. | 구체적 다음 행동이 진정성 |\n\n## 4. 대화 예시\n~~~dialog\nLead: Got a sec? I wanted to chat about yesterday's demo.\n→ 잠깐 시간 돼? 어제 데모 얘기 좀 하고 싶어서.\nMe: Sure, what's up?\n→ 그럼, 무슨 일이야?\nLead: In the demo, you jumped into the architecture before explaining the problem. A couple of execs looked lost.\n→ 데모에서 문제 설명 전에 아키텍처로 바로 들어갔잖아. 임원 몇 분이 길을 잃은 것 같았어.\nMe: Hmm, that's fair. I was worried about running out of time.\n→ 음, 맞는 말이야. 시간 모자랄까 봐 걱정했거든.\nLead: Totally get it. One thing I'd suggest is opening with the customer pain in one slide.\n→ 충분히 이해해. 하나 제안하자면 고객 고충을 슬라이드 한 장으로 먼저 보여 주는 거야.\nMe: That makes sense. Can you walk me through how you'd frame it for execs?\n→ 일리 있네. 임원용이면 어떻게 잡을지 같이 짚어 줄 수 있어?\nLead: Yeah, let's grab 20 minutes tomorrow.\n→ 응, 내일 20분 잡자.\n~~~\n\n~~~dialog\nSam: We need the new auth flow by Friday. No exceptions.\n→ 새 인증 흐름 금요일까지 필요해. 예외 없어.\nMe: I hear you, Friday matters for the launch. I'm worried we won't have time to test the edge cases, though.\n→ 알아, 금요일이 출시에 중요하지. 근데 예외 케이스 테스트할 시간이 없을까 걱정돼.\nSam: So what are you suggesting?\n→ 그래서 제안이 뭔데?\nMe: Let's find a middle ground. We ship Friday behind a feature flag and turn it on for everyone Tuesday.\n→ 중간 지점을 찾자. 금요일에 기능 플래그 뒤로 배포하고, 화요일에 전체에 켜는 거지.\n~~~\n\n## 5. 한국어 화자의 함정\n- **\"Yes, but ...\" 반사**: 피드백을 받자마자 이유를 설명하면 변명으로 들린다. 먼저 That's fair / Good point를 말하고 숨 한 번.\n- **너무 돌려 말해 안 들림**: 한국식 간접 표현을 영어로 옮기면 \"Maybe it could be possibly better...\"처럼 핵심이 사라진다. 완충어는 하나만 쓰고 제안 내용은 구체적으로.\n- **반대로 너무 직설**: must, wrong, you always는 미국 직장에서도 공격적으로 들린다. 특히 \"You always ~\" 같은 일반화는 갈등을 키운다.\n- **사과 과잉 또는 회피**: 실수는 That's on me 한 번 + 해결책. \"I'm so sorry\"를 반복하면 상대가 나를 달래야 하는 부담이 생긴다. 사과 일반은 \"사과·감사·칭찬에 반응하기\" 참고.\n- **경계 설정을 무례로 착각**: \"I'm at capacity\"는 미국 직장에서 정당한 업무 대화다. 말하지 않고 다 떠안다가 마감을 놓치는 쪽이 더 큰 신뢰 손실.\n- **억양**: \"That's fair\"를 짧게 뚝 끊어 평조로 말하면 비꼼처럼 들릴 수 있다. fair에 부드럽게 강세를 주고 끝을 살짝 내린다. 상세는 \"강세·억양·리듬으로 의미 바꾸기\".\n\n## 6. 확장 표현·어휘 (3K~5K와 상황 어휘)\n- acknowledge(3K): \"I want to acknowledge that this was a tough quarter.\" 인정·공로 표시에 쓰는 약간 격식 있는 동사.\n- defensive(4K): \"I didn't mean to sound defensive.\" 방어적이었다면 스스로 짚어 주는 것도 회복 기술.\n- compromise(4K), boundary(4K): \"set boundaries\"는 근무시간 외 메시지 등에 대한 선 긋기.\n- constructive(6-10K), blunt(6-10K), candid(10K+), tactful(10K+): 피드백 스타일 평가어. blunt는 무뚝뚝하게 직설, candid는 솔직함(긍정), tactful은 요령 있게 배려하는.\n- accountable(6-10K), escalate(6-10K): \"hold someone accountable\", \"escalate to the manager\"(상위로 올리다)는 해결이 안 될 때의 단계.\n- 구동사: push back (on), walk through, own up to, talk it out, hash out. 상세는 \"구동사 ②: 관계·소통·문제 해결\".\n\n## 7. 실전 연결\n- 1:1 미팅에서 먼저 피드백을 요청하면 관계가 좋아진다: \"Is there anything I could be doing differently?\" / \"What's one thing I could improve on?\"\n- 갈등이 감정적으로 번지면 장소를 바꾼다: \"Want to hop on a quick call? I think it'll be easier to talk it out.\" 슬랙에서 길게 다투지 않는 것이 미국 직장의 흔한 감각.\n- 텍스트 피드백(PR 코멘트)은 nit:(사소함), suggestion:, question: 같은 머리말로 강도를 표시하는 팀이 많다(팀마다 다름).\n- 의견 말하기·동의·반대 일반 표현은 \"의견 말하기·동의·반대\", 공감 리액션은 \"공감·위로·격려 리액션\" 참고.\n\n> 메타인지 포인트: That's fair, I hear you를 '안다'고 느껴도 실제 비판을 들은 순간엔 Yes, but이 먼저 나온다. 최근 받은 피드백 하나를 떠올려 ① 인정 ② 명확화 질문 ③ 다음 행동을 영어 세 문장으로 말해 보고, 녹음해서 억양이 비꼬듯 들리지 않는지 확인하라.",
 "sum": "피드백을 줄 때는 구체적 칭찬 뒤에 One thing I'd suggest / Have you considered로 행동과 이유를 짚고(SBI: 상황-행동-영향), 받을 때는 That's fair로 인정한 뒤 Can you walk me through ...?로 예를 요청한다. 반대는 I see where you're coming from, but I'd push back a little로, 실수는 That's on me + 해결책으로, 과부하는 I'm at capacity와 우선순위 질문으로 다룬다.",
 "vocab": [
  {
   "w": "constructive",
   "ko": "건설적인",
   "ex": "Thanks, that's really constructive feedback.",
   "band": "6-10K",
   "rank": 9277
  },
  {
   "w": "defensive",
   "ko": "방어적인",
   "ex": "Sorry, I didn't mean to get defensive.",
   "band": "4K",
   "rank": 3540
  },
  {
   "w": "accountable",
   "ko": "책임을 지는, 책임 있는",
   "ex": "I want to hold myself accountable for the delay.",
   "band": "6-10K",
   "rank": 8230
  },
  {
   "w": "candid",
   "ko": "솔직한(긍정적)",
   "ex": "Can I be candid with you about the rollout?",
   "band": "10K+",
   "rank": 14257
  },
  {
   "w": "blunt",
   "ko": "무뚝뚝하게 직설적인",
   "ex": "He's pretty blunt, but he means well.",
   "band": "6-10K",
   "rank": 7193
  },
  {
   "w": "tactful",
   "ko": "요령 있게 배려하는",
   "ex": "Is there a more tactful way to say this?",
   "band": "10K+",
   "rank": 37303
  },
  {
   "w": "capacity",
   "ko": "(처리) 여력, 용량",
   "ex": "I'm at capacity until the migration's done.",
   "band": "2K",
   "rank": 1885
  },
  {
   "w": "bandwidth",
   "ko": "(사람의) 여유, 처리 여력",
   "ex": "I don't have the bandwidth for another project right now.",
   "band": "10K+",
   "rank": 12535
  },
  {
   "w": "pushback",
   "ko": "반발, 반대 의견",
   "ex": "We got some pushback from the security team.",
   "band": "10K+",
   "rank": 37785
  },
  {
   "w": "escalate",
   "ko": "(상위로) 올리다, 확대되다",
   "ex": "If we can't agree, let's escalate it to Maria.",
   "band": "6-10K",
   "rank": 8633
  },
  {
   "w": "compromise",
   "ko": "타협(하다), 절충",
   "ex": "Feature flags felt like a good compromise.",
   "band": "4K",
   "rank": 3734
  },
  {
   "w": "boundary",
   "ko": "경계, 선",
   "ex": "I'm trying to set better boundaries around after-hours pings.",
   "band": "4K",
   "rank": 3037
  },
  {
   "w": "acknowledge",
   "ko": "인정하다, 공로를 표시하다",
   "ex": "I want to acknowledge how much work you put into this.",
   "band": "3K",
   "rank": 2770
  }
 ],
 "essay": {
  "q": "팀원 Jordan이 최근 세 번 연속 코드 리뷰 요청에 이틀 넘게 답하지 않아 릴리스가 밀렸다. 1:1에서 Jordan에게 비난하지 않되 분명하게 피드백을 주고, Jordan의 사정(과부하)을 듣고 절충안을 합의하는 6~10줄 대화문을 영어로 써라.",
  "intro": "Me: Hey Jordan, got a sec? I wanted to talk about code reviews — nothing big, just want us on the same page. (가벼운 오프닝)",
  "body": [
   "Me: The last three PRs I sent sat for over two days, and that pushed the release back. (SBI: 상황·행동·영향)",
   "Jordan: Ugh, that's fair. Honestly, I've been at capacity with the on-call stuff. (인정 + 사정)",
   "Me: I hear you, on-call's been brutal. Can you walk me through what a typical day looks like right now? (공감 + 명확화)",
   "Me: One thing I'd suggest is a quick heads-up if you can't get to a review, so I can ping someone else. (구체적 제안)",
   "Jordan: Yeah, that works. Maybe we split reviews by service so it's not all on me? (상대 대안)"
  ],
  "concl": "Me: Love that. Let's find a middle ground — split by service, and we'll check in again in two weeks.",
  "kw": [
   "got a sec",
   "that's fair",
   "at capacity",
   "I hear you",
   "walk me through",
   "one thing I'd suggest",
   "middle ground",
   "check in"
  ]
 },
 "rel": [
  "sw-opinions",
  "sw-apologizing",
  "sw-refusing"
 ]
}
);
