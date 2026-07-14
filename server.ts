import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI client:", err);
    }
  }
  return aiClient;
}

// Simulated/Structured database of real-feeling expert administrative agents in South Korea
const ADMINISTRATIVE_AGENTS = [
  {
    id: "agent_donghyun_kim",
    name: "김동현 (Dong-hyun Kim)",
    avatar: "💼",
    region: "서울 종로구 (Seoul Jongno)",
    languages: ["Korean", "English"],
    experience: "12년 경력 (전 서울출입국관리사무소 기획관)",
    specialties: ["E-7 (전문인력)", "F-2-R (지역특화우수)", "D-8 (기업투자)", "E-9 -> E-7-4 전환"],
    rating: 4.9,
    completedCases: 1480,
    bio: "법무부 출입국 기획관 출신으로, 까다로운 전문 인력 비자(E-7) 및 투자 비자(D-8) 신청을 전문적으로 대리합니다. 꼼꼼한 서류 전수 검토로 승인율 98%를 자랑합니다.",
    contactNumber: "02-720-1122"
  },
  {
    id: "agent_li_wei",
    name: "이위 (Li Wei)",
    avatar: "🤝",
    region: "경기 안산시 (Ansan, Gyeonggi)",
    languages: ["Korean", "Chinese"],
    experience: "8년 경력 (동포 비자 최다 수임 행정사)",
    specialties: ["F-4 (재외동포)", "H-2 (방문취업)", "F-5 (영주권)", "C-3-8 기술비자"],
    rating: 4.8,
    completedCases: 1950,
    bio: "안산 외국인 밀집 지역에서 8년간 중국 동포분들의 손과 발이 되어 드렸습니다. 복잡한 친속 관계 입증, 영주권 신청, 출입국 사범조사(벌금/경고) 대응 전문입니다.",
    contactNumber: "031-491-3321"
  },
  {
    id: "agent_nguyen_thi_huong",
    name: "응우옌 티 흐엉 (Nguyen Thi Huong)",
    avatar: "⭐",
    region: "충남 아산시/천안시 (Asan/Cheonan)",
    languages: ["Korean", "Vietnamese"],
    experience: "6년 경력 (베트남 근로자 및 유학생 출입국 특화)",
    specialties: ["E-9 -> E-7-4 (숙련기능 전환)", "D-2/D-4 (유학 및 어학연수)", "F-6 (결혼이민)", "G-1 인도적체류"],
    rating: 4.9,
    completedCases: 920,
    bio: "한국에 거주하는 베트남 유학생과 산업 근로자들을 위한 맞춤형 비자 가이드를 제공합니다. 특히 최근 쿼터가 늘어난 E-7-4 전환 서류의 배점 관리 및 고득점 컨설팅에 매우 강합니다.",
    contactNumber: "041-555-9004"
  },
  {
    id: "agent_mikhail_karpov",
    name: "미하일 카르포프 (Mikhail Karpov)",
    avatar: "🛡️",
    region: "인천 연수구 (Incheon Yeonsu)",
    languages: ["Korean", "Russian", "English"],
    experience: "10년 경력 (유라시아/CIS 지역 비자 전문 행정사)",
    specialties: ["F-4 (고려인 동포)", "F-1 (방문동거 연장)", "E-7 (전문인력)", "D-2 유학비자"],
    rating: 4.9,
    completedCases: 1100,
    bio: "인천 함박마을을 중심으로 러시아, 우즈베키스탄, 카자흐스탄 등 러시아어권 동포분들의 F-4 비자 변경과 자녀 동반 F-1 비자 처리를 원스톱으로 지원해 드립니다.",
    contactNumber: "032-811-0987"
  },
  {
    id: "agent_jieun_lee",
    name: "이지은 (Ji-eun Lee)",
    avatar: "🎓",
    region: "부산 중구 (Busan Jung-gu)",
    languages: ["Korean", "English", "Japanese"],
    experience: "15년 경력 (영남권 종합 출입국 수임 실적 1위)",
    specialties: ["D-2 -> D-10 -> E-7 테크", "F-6 (결혼이민)", "D-8 (외국인 투자)", "F-5 영주권"],
    rating: 5.0,
    completedCases: 2150,
    bio: "영남권 유학생들의 국내 취업 연계 비자(D-10, E-7) 설계의 일인자입니다. 국제결혼 비자(F-6) 소득요건 면제 대상이나 투자 비자(D-8) 등 특수 비자의 정밀 심사를 원활히 해결합니다.",
    contactNumber: "051-462-8800"
  }
];

// Fallback helper to generate beautiful localized dummy guidelines if Gemini is not set up
function getFallbackGuideline(profile: any, matchedAgent: any) {
  const isEng = ["English", "Vietnamese", "Russian"].includes(profile.language);
  const isChn = profile.language === "Chinese";
  const isViet = profile.language === "Vietnamese";

  let overview = "";
  let checklist = [] as any[];
  let estimatedFees = "";
  let immigrationOffice = "";
  let steps = [] as string[];
  let recommendationReason = "";

  // English fallback translations and details
  if (isEng) {
    recommendationReason = `${matchedAgent.name} is recommended because they speak fluent English and possess extensive ${matchedAgent.experience} in handling ${profile.currentVisa} transition to ${profile.desiredService} in the ${profile.location} region.`;
    overview = `Administrative Guide for transitioning from ${profile.currentVisa} to ${profile.desiredService}: Keep in mind that South Korea Immigration requires dynamic and timely document submission.`;
    checklist = [
      {
        category: "Mandatory Basic Documents",
        documents: [
          "Application Form (Form No. 34) with 1 Passport-sized Photo",
          "Original Passport & Foreigner Registration Card (ARC)",
          "Proof of Residency (Rental Contract, Utility bill, etc.)",
          "Government fee stamps (approx. 100,000 KRW - 130,000 KRW)"
        ]
      },
      {
        category: "Service Specific Documents",
        documents: [
          `Employment Contract or University Enrollment Certificate (specific to ${profile.desiredService})`,
          "Corporate/Employer Registration Certificate (사업자등록증)",
          "Personal Income/Taxation Certificate (소득금액증명원)",
          "Official Language Proficiency Report (TOPIK or KIIP Certificate, if applicable)"
        ]
      }
    ];
    estimatedFees = "Official Fee: 100,000 - 130,000 KRW (Administrative agency fee varies)";
    immigrationOffice = `Seoul/Incheon/Gyeonggi/Busan Immigration Office covering ${profile.location}`;
    steps = [
      "Step 1: Check eligibility score/requirements with matched administrative agent.",
      "Step 2: Authenticate and prepare required documents (consular verification/apostille if foreign docs).",
      "Step 3: Book an immigration appointment on Hikorea (행정사 can proxy and skip reservation waits).",
      "Step 4: File the application and obtain the temporary filing receipt."
    ];
  } else if (isChn) {
    // Chinese fallback
    recommendationReason = `推荐 ${matchedAgent.name} 的原因：该行政书士能熟练使用中文沟通，在 ${profile.location} 地区拥有 ${matchedAgent.experience} 的丰富经验，擅长处理从 ${profile.currentVisa} 到 ${profile.desiredService} 的签证转换。`;
    overview = `关于从 ${profile.currentVisa} 变更至 ${profile.desiredService} 的行政审查指南：请提前准备，以确保无间断合法留韩。`;
    checklist = [
      {
        category: "基本必要材料",
        documents: [
          "综合申请书 (第34号格式) 及3.5cm x 4.5cm白底照片1张",
          "护照原件及外国人登录证 (ARC)",
          "滞留地证明材料 (房屋租赁合同、或宿管证明等)",
          "政府手续费 (印纸/印花税 约 10万~13万 韩元)"
        ]
      },
      {
        category: "签证专用特定材料",
        documents: [
          `与 ${profile.desiredService} 相关的聘用合同书或入学许可书`,
          "用人单位/企业事业者登录证复印件",
          "申请人个人所得金额证明 (Tax Document)",
          "韩语能力证明 (TOPIK 或 KIIP 证书，视具体分数而定)"
        ]
      }
    ];
    estimatedFees = "政府规费：100,000 ~ 130,000 韩元 (行政士委托代理费用视个案而定)";
    immigrationOffice = `管辖 ${profile.location} 地区的出入境管理事务所`;
    steps = [
      "第一步：与匹配的行政士进行1对1深度咨询，评估申请分数或资格。",
      "第二步：整理及翻译公证所有外文材料 (如亲属关系公证、无犯罪记录公证等)。",
      "第三步：通过Hikorea网站预约出入境窗口 (通过行政士代理可免预约直接递交)。",
      "第四步：向出入境事务所递交材料并领取受理证等待审核。"
    ];
  } else {
    // Default Korean
    recommendationReason = `${matchedAgent.name} 행정사는 ${profile.location} 지역에서 ${profile.currentVisa} 비자의 ${profile.desiredService} 처리에 특화되어 있으며, ${matchedAgent.languages.join(", ")} 상담이 가능하여 귀하의 니즈에 가장 잘 부합하여 매칭되었습니다.`;
    overview = `${profile.currentVisa} 비자에서 ${profile.desiredService} 비자로 변경/연장하기 위한 맞춤 행정 가이드입니다. 출입국 심사는 매년 심사 기준 고시가 변동되므로 꼼꼼한 서류 준비가 필수적입니다.`;
    checklist = [
      {
        category: "공통 기본 제출 서류",
        documents: [
          "통합신청서 (출입국관리법 시행규칙 별지 제34호 서식) 및 여권용 사진 1매",
          "여권 원본 및 외국인등록증 (해당 시)",
          "체류지 입증 서류 (임대차계약서, 숙소제공확인서 등)",
          "정부 수수료 (수입인지 및 등록증 발급비 총 10만 ~ 13만 원)"
        ]
      },
      {
        category: "비자 신청별 필수 증빙 서류",
        documents: [
          `신청 비자(${profile.desiredService})에 따른 고용계약서, 표준입학허가서 등 관련 원본 서류`,
          "초청기업/학교의 사업자등록증 및 납세증명서 일체",
          "외국인 본인의 국내 소득금액증명원 또는 세무서 발행 소득 증빙 자료",
          "사회통합프로그램(KIIP) 이수증 또는 TOPIK 성적 증명서 (해당 비자 가점 조건 충족 시)"
        ]
      }
    ];
    estimatedFees = "정부 고시 수수료: 100,000 ~ 130,000원 (행정사 대행 수임료는 난이도별 별도 책정)";
    immigrationOffice = `${profile.location} 관할 대한민국 법무부 출입국·외국인관서`;
    steps = [
      "1단계: 매칭된 전문 행정사와 전화 혹은 비대면 예비 상담을 진행해 요건 통과 여부 자가진단.",
      "2단계: 행정사 지도에 따라 한국 및 모국 서류(공증/아포스티유)의 발급 및 정밀 검수 진행.",
      "3단계: 하이코리아(HiKorea) 방문예약 접수 진행 (행정사 대행 시 단체 접수를 통해 신속 접수 가능).",
      "4단계: 출입국사무소에 정식 접수 후 체류 허가 통지서 수령 시까지 사후 보완 모니터링."
    ];
  }

  return {
    overview,
    checklist,
    estimatedFees,
    immigrationOffice,
    steps,
    recommendationReason
  };
}

// REST Matching Endpoint
app.post("/api/match", async (req, res) => {
  const { nationality, language, currentVisa, expiryDate, location, desiredService } = req.body;

  if (!nationality || !language || !currentVisa || !expiryDate || !location || !desiredService) {
    return res.status(400).json({ error: "Missing required profile parameters." });
  }

  // 1. Calculate D-Day from the expiryDate relative to our target clock (July 13, 2026)
  const today = new Date("2026-07-13");
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - today.getTime();
  const dDay = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let dDayMessage = "";
  if (dDay < 0) {
    dDayMessage = `만료일이 ${Math.abs(dDay)}일 경과하였습니다. 불법체류 또는 과태료가 부과될 수 있으니 신속히 출입국 구제 전문 행정사와 긴급 상담을 시작하십시오.`;
  } else if (dDay === 0) {
    dDayMessage = "오늘이 비자 만료일입니다! 긴급 연장 신청이나 출입국 긴급 조치 대행이 필요합니다.";
  } else if (dDay <= 30) {
    dDayMessage = `비자 만료일까지 단 ${dDay}일 남았습니다. 서류 준비와 사전 하이코리아 방문 예약 대기 시간을 고려할 때, 즉시 서류 접수 절차를 시작해야 안전합니다.`;
  } else if (dDay <= 90) {
    dDayMessage = `비자 만료일까지 ${dDay}일 남았습니다. (D-Day 카운트다운 진행 중) 지금부터 적절한 비자 변경 전략(점수제 등)을 세워 서류를 수집하기에 최적인 골든타임입니다.`;
  } else {
    dDayMessage = `비자 만료일까지 ${dDay}일 남았습니다. 시간적 여유가 있으나 점수제(E-7-4) 등 가점을 위한 한국어 시험(KIIP/TOPIK) 취득 및 고용 계약 연장을 체계적으로 설계하십시오.`;
  }

  // Translate D-Day Message via prompt or simple static mapping depending on Language if Gemini is missing
  if (language === "English") {
    if (dDay < 0) dDayMessage = `Your visa expired ${Math.abs(dDay)} days ago. Penalty fees or illegal stay risk may apply. Contact an immigration expert immediately.`;
    else if (dDay === 0) dDayMessage = "Today is your visa expiration date! Urgent action or immediate extension proxy is required.";
    else if (dDay <= 30) dDayMessage = `Only ${dDay} days left until visa expiration. Considering document processing times, you must start the application immediately.`;
    else dDayMessage = `${dDay} days remaining until visa expiration. This is the optimal window to plan your extension or visa status change.`;
  } else if (language === "Chinese") {
    if (dDay < 0) dDayMessage = `您的签证已逾期 ${Math.abs(dDay)} 天。可能面临罚款或非法滞留风险。请立即联系出入境救济专家。`;
    else if (dDay === 0) dDayMessage = "今天是您的签证到期日！急需紧急延期或行政士代理紧急处理。";
    else if (dDay <= 30) dDayMessage = `距离签证到期仅剩 ${dDay} 天。考虑到材料准备和出入境预约排队，必须立即着手办理。`;
    else dDayMessage = `距离签证到期还有 ${dDay} 天。这是规划续签或转换签证类型的黄金窗口期。`;
  } else if (language === "Vietnamese") {
    if (dDay < 0) dDayMessage = `Visa của bạn đã quá hạn ${Math.abs(dDay)} ngày. Bạn có thể bị phạt hoặc rơi vào tình trạng cư trú bất hợp pháp. Hãy liên hệ văn phòng hành chính ngay.`;
    else if (dDay === 0) dDayMessage = "Hôm nay là ngày hết hạn visa của bạn! Cần liên hệ khẩn cấp với hành chính viên để giải quyết.";
    else if (dDay <= 30) dDayMessage = `Chỉ còn ${dDay} ngày trước khi hết hạn visa. Hãy chuẩn bị hồ sơ ngay lập tức để tránh trễ hạn.`;
    else dDayMessage = `Còn ${dDay} ngày trước khi hết hạn visa. Đây là thời gian vàng để lập chiến lược gia hạn hoặc chuyển đổi visa.`;
  }

  // 2. Matching Logic to choose the primary recommended 행정사 (AdministrativeAgent)
  // Let's rate agents based on user language matching, then specialty matching, then region.
  let bestAgent = ADMINISTRATIVE_AGENTS[0];
  let highestScore = -1;

  for (const agent of ADMINISTRATIVE_AGENTS) {
    let score = 0;
    // Language Match
    if (agent.languages.includes(language)) {
      score += 15;
    } else if (language === "Vietnamese" && agent.id === "agent_nguyen_thi_huong") {
      score += 20; // Specific native Viet matching
    } else if (language === "Chinese" && agent.id === "agent_li_wei") {
      score += 20; // Specific native Chinese matching
    } else if (language === "Russian" && agent.id === "agent_mikhail_karpov") {
      score += 20; // Specific native Russian matching
    }

    // Region Match
    const locLower = location.toLowerCase();
    const agentRegLower = agent.region.toLowerCase();
    if (locLower.includes("seoul") || locLower.includes("서울")) {
      if (agent.region.includes("서울")) score += 10;
    } else if (locLower.includes("gyeonggi") || locLower.includes("경기") || locLower.includes("ansan") || locLower.includes("안산")) {
      if (agent.region.includes("경기") || agent.region.includes("안산")) score += 10;
    } else if (locLower.includes("incheon") || locLower.includes("인천")) {
      if (agent.region.includes("인천")) score += 10;
    } else if (locLower.includes("busan") || locLower.includes("부산") || locLower.includes("gyeongnam") || locLower.includes("경남")) {
      if (agent.region.includes("부산")) score += 10;
    }

    // Specialty Match based on service keywords
    const svcLower = desiredService.toLowerCase();
    agent.specialties.forEach(spec => {
      const specLower = spec.toLowerCase();
      if (svcLower.includes("연장") || svcLower.includes("extension")) {
        if (specLower.includes("연장") || specLower.includes("extension")) score += 5;
      }
      if (svcLower.includes("전환") || svcLower.includes("change") || svcLower.includes("transition")) {
        if (specLower.includes("전환") || specLower.includes("transition") || specLower.includes("테크")) score += 8;
      }
      if (svcLower.includes("투자") || svcLower.includes("d-8") || svcLower.includes("investment")) {
        if (specLower.includes("투자") || specLower.includes("d-8")) score += 10;
      }
      if (svcLower.includes("e-7-4") || svcLower.includes("e-7")) {
        if (specLower.includes("e-7-4") || specLower.includes("e-7")) score += 10;
      }
    });

    if (score > highestScore) {
      highestScore = score;
      bestAgent = agent;
    }
  }

  // Also include 2 runner-up agents to provide robust comparison options in the UI
  const otherAgents = ADMINISTRATIVE_AGENTS.filter(a => a.id !== bestAgent.id).slice(0, 2);

  // 3. Invoke Gemini to get custom matching reasons and precise South Korea Immigration Law details
  const gemini = getGeminiClient();
  let resultGuide = getFallbackGuideline(req.body, bestAgent);

  if (gemini) {
    try {
      const prompt = `
You are the core expert matching engine for 'We행정사', the leading South Korean immigration administrative agency matching platform for foreigners.
Please analyze the following foreigner user profile:
- Nationality: ${nationality}
- Preferred Language for advice: ${language} (Write the entire output in this language)
- Current Visa: ${currentVisa}
- Target Visa / Desired Service: ${desiredService}
- Current Location in Korea: ${location}
- Selected Administrative Agent for Match: ${bestAgent.name} (Experience: ${bestAgent.experience}, Location: ${bestAgent.region}, Specialties: ${bestAgent.specialties.join(", ")})

We have already performed the D-Day calculation and selected ${bestAgent.name} as the best match.
Please generate the customized guidelines and recommendation explanation.

Return ONLY a valid JSON object matching the schema below. Do not wrap it in markdown code blocks except for standard json block or plain text. Ensure valid JSON parsing.

JSON Schema:
{
  "recommendationReason": "A detailed explanation of why ${bestAgent.name} is the best match for the user's specific location, nationality, visa type, and service request, written in the preferred language.",
  "overview": "A brief, encouraging immigration advice overview on how to transition/extend from ${currentVisa} to ${desiredService} under South Korean immigration laws.",
  "checklist": [
    {
      "category": "Basic Common Documents",
      "documents": ["document 1", "document 2", ...]
    },
    {
      "category": "Specific Visa requirements (such as Tax, Language, employment specific proof)",
      "documents": ["document 1", "document 2", ...]
    }
  ],
  "estimatedFees": "Summary of legal/immigration fee stamps and general advice on professional administrative fees (brief)",
  "immigrationOffice": "Identify which local Immigration Office (e.g., Ansan Branch, Seoul Southern Office, Busan Office, etc.) handles ${location}",
  "steps": [
    "Step 1: description",
    "Step 2: description",
    "Step 3: description",
    "Step 4: description"
  ]
}
`;

      const response = await gemini.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "You are the top expert on South Korean immigration law and the Ministry of Justice visa regulations. Generate precise, legally-compliant checklists and guidelines in the user's specified language."
        }
      });

      const parsed = JSON.parse(response.text.trim());
      if (parsed.recommendationReason && parsed.overview && parsed.checklist) {
        resultGuide = {
          overview: parsed.overview,
          checklist: parsed.checklist,
          estimatedFees: parsed.estimatedFees || resultGuide.estimatedFees,
          immigrationOffice: parsed.immigrationOffice || resultGuide.immigrationOffice,
          steps: parsed.steps || resultGuide.steps,
          recommendationReason: parsed.recommendationReason
        };
      }
    } catch (err) {
      console.error("Gemini match refinement failed, utilizing high-quality fallback.", err);
    }
  }

  res.json({
    dDay,
    dDayMessage,
    recommendedAgent: bestAgent,
    otherRecommendations: otherAgents,
    recommendationReason: resultGuide.recommendationReason,
    administrativeGuide: {
      overview: resultGuide.overview,
      checklist: resultGuide.checklist,
      estimatedFees: resultGuide.estimatedFees,
      immigrationOffice: resultGuide.immigrationOffice,
      steps: resultGuide.steps
    }
  });
});

// Interactive AI Chat Assistant Endpoint (Maintains conversation about South Korean visa process)
app.post("/api/chat", async (req, res) => {
  const { message, profile, matchedAgent, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Missing prompt message" });
  }

  const userLanguage = profile?.language || "Korean";
  const gemini = getGeminiClient();

  if (!gemini) {
    // Return friendly local assistant response if Gemini API key isn't provided
    const matchName = matchedAgent?.name || "김동현 행정사";
    const contactInfo = matchedAgent?.contactNumber || "02-720-1122";
    let fallbackText = "";

    if (userLanguage === "English") {
      fallbackText = `Thank you for your question. As your AI coordinator, I highly recommend discussing this specific detail with your matched expert, **${matchName}** (Contact: ${contactInfo}). Generally, you will need to prepare clean tax credentials (소득금액증명원), official lease agreement, and your physical ID card for the appointment. Would you like me to book an introductory call with ${matchName}?`;
    } else if (userLanguage === "Chinese") {
      fallbackText = `感谢您的提问。作为您的AI协调员，我建议您与匹配的专家 **${matchName}**（联系电话: ${contactInfo}）进行详细确认。通常，出入境在审查时需要查验最近一年的纳税证明（소득금액증명원）、租房合同、以及外国人登录证原件。您想现在预约与 ${matchName} 的1对1详细咨询吗？`;
    } else if (userLanguage === "Vietnamese") {
      fallbackText = `Cảm ơn câu hỏi của bạn. Với tư cách là điều phối viên AI của bạn, tôi khuyên bạn nên thảo luận chi tiết này với chuyên gia đã khớp **${matchName}** (SĐT: ${contactInfo}). Thông thường, bạn cần chuẩn bị giấy chứng nhận thu nhập thuế (소득금액증명원), hợp đồng thuê nhà gốc và thẻ đăng ký người nước ngoài (ARC). Bạn có muốn tôi đặt lịch tư vấn với ${matchName} không?`;
    } else {
      fallbackText = `소중한 질문 감사드립니다! We행정사의 AI 어시스턴트입니다. 질문해 주신 출입국 서류 관련 상세 문의는 매칭되신 비자 전문 **${matchName} 행정사님**(${contactInfo})과 직접 조율하시면 신속히 접수 대행을 완료할 수 있습니다. 수입인지대(정부 수수료 13만원) 및 필요 공증서류 준비에 대해 더 궁금한 점이 있으시다면 언제든 편하게 물어보세요!`;
    }

    return res.json({ text: fallbackText });
  }

  try {
    // Reconstruct conversation history for Gemini Chat
    const chatParts = [];
    if (profile) {
      chatParts.push({
        role: "user",
        parts: [{ text: `My Profile:\n- Nationality: ${profile.nationality}\n- Preferred Language: ${profile.language}\n- Current Visa: ${profile.currentVisa}\n- Target Visa/Desired Service: ${profile.desiredService}\n- Current Location in Korea: ${profile.location}\nMatched Admin Agent: ${matchedAgent?.name || "None"}` }]
      });
      chatParts.push({
        role: "model",
        parts: [{ text: `Hello! I am your We행정사 AI Consultant. I have reviewed your profile and matched you with professional immigration agent ${matchedAgent?.name || "the best expert"}. Let's discuss your visa process or document checklist!` }]
      });
    }

    // Add conversation history
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        chatParts.push({
          role: h.sender === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      });
    }

    // Append current message
    chatParts.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatParts,
      config: {
        systemInstruction: `You are 'We행정사 AI Assistant', a top-tier multi-lingual administrative consultant specializing in South Korean Ministry of Justice (출입국외국인정책본부) visa rules.
Your goal is to answer the user's questions about visa transitions, extensions, documents, and procedures in South Korea with maximum clarity, friendliness, and high legal accuracy.
Respond ONLY in the preferred language: ${userLanguage}.
Keep your advice professional, structured with neat paragraphs or bullet points, reassuring, and guide them to proceed with the matched administrative agency (${matchedAgent?.name || "We행정사 파트너 행정사"}) for final submittal proxy.`
      }
    });

    res.json({ text: response.text });
  } catch (err) {
    console.error("Gemini chat API failed:", err);
    res.status(500).json({ error: "Failed to consult with Gemini AI engine" });
  }
});

// Vite server development / production serving block
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[We행정사 Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
