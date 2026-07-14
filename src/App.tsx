import React, { useState, useEffect, useRef } from "react";
import { 
  Briefcase, 
  MapPin, 
  Globe2, 
  Calendar, 
  CheckCircle2, 
  Send, 
  Sparkles, 
  Phone, 
  ArrowRight, 
  FileText, 
  ChevronRight, 
  Download, 
  AlertCircle, 
  User, 
  MessageSquare, 
  RefreshCw, 
  Flame, 
  Award,
  HelpCircle
} from "lucide-react";
import { UserProfile, MatchResult, ChatMessage, AdministrativeAgent } from "./types";

// Translation dictionary to provide seamless multi-lingual interface
const TRANSLATIONS: Record<string, any> = {
  English: {
    appSubtitle: "Korea's #1 Foreigner Visa & Immigration Expert Matching Engine",
    myProfile: "My Profile",
    inputSectionTitle: "1. Enter Visa Profile",
    nationality: "Nationality",
    preferredLanguage: "Consulting Language",
    currentVisa: "Current Visa",
    visaExpiryDate: "Visa Expiry Date",
    currentLocation: "Current Location",
    desiredService: "Desired Service",
    findExpert: "Analyze & Match Expert",
    visaStatusDiagnosis: "Visa Status Diagnosis",
    currentStatus: "Current Status",
    daysUntilExpiry: "Days until expiry",
    urgentWarning: "Urgent action may be required to prevent fines or visa lapse.",
    legalNotice: "* Republic of Korea Immigration Law requires extension applications to be submitted at least 30 days before expiration to avoid severe penalties.",
    topRecommendedSpecialist: "Top Recommended Specialist",
    whyThisMatch: "Why this match?",
    contactAgent: "Contact Expert",
    bookConsultation: "Book Free consultation",
    administrativeGuideline: "Required Checklist & Immigration Guidelines",
    downloadChecklist: "Download Form Checklist (PDF/Print)",
    checklistSubtitle: "Mark off items you already have to see what's missing",
    estimatedFees: "Estimated Fees",
    immigrationOffice: "Jurisdiction Immigration Office",
    stepsTitle: "Step-by-Step Action Plan",
    chatWithAI: "We행정사 Live AI Coordinator",
    chatPlaceholder: "Ask me about TOPIK scores, points, or documents...",
    clearChat: "Reset Chat",
    otherOptions: "Other Expert Recommendations for Comparison",
    matchRate: "Match Rate",
    completedCases: "Cases Completed",
    experience: "Experience",
    specialties: "Specialties",
    bookingModalTitle: "Schedule Visa Consultation",
    bookingSuccess: "Your request has been registered! Administrative agency will contact you shortly.",
    close: "Close",
    enterName: "Your Full Name",
    enterPhone: "Phone Number",
    confirmBooking: "Confirm Appointment request",
    selectLang: "Language Selection",
    noMatchYet: "Please enter your profile details on the left and click 'Analyze & Match Expert' to get personalized administrative checklists and AI guidance."
  },
  Korean: {
    appSubtitle: "대한민국 최초 외국인 출입국/비자 전문 행정사 매칭 서비스",
    myProfile: "마이 프로필",
    inputSectionTitle: "1. 비자 프로필 입력",
    nationality: "국적",
    preferredLanguage: "상담 희망 언어",
    currentVisa: "현재 비자 자격",
    visaExpiryDate: "비자 만료일",
    currentLocation: "현재 체류 지역/근무지",
    desiredService: "원하는 행정 서비스",
    findExpert: "맞춤 행정사 분석 및 매칭",
    visaStatusDiagnosis: "비자 상태 자가 진단",
    currentStatus: "현재 비자 상태",
    daysUntilExpiry: "만료일까지 남은 일수",
    urgentWarning: "비자 만료일이 촉박합니다! 서류 미비 시 불법 체류 등의 불이익이 생길 수 있습니다.",
    legalNotice: "* 대한민국 출입국관리법에 의거, 비자 연장 신청은 만료일 최소 30일 이전에 접수하는 것을 강력히 권고합니다.",
    topRecommendedSpecialist: "가장 추천하는 비자 전문 행정사",
    whyThisMatch: "행정사 추천 이유",
    contactAgent: "행정사 직통 연락처",
    bookConsultation: "1:1 무료 상담 예약하기",
    administrativeGuideline: "행정 가이드라인 및 필수 서류 체크리스트",
    downloadChecklist: "서류 체크리스트 인쇄/다운로드",
    checklistSubtitle: "이미 준비된 서류를 체크하여 누락된 준비물을 확인하세요",
    estimatedFees: "예상 정부 고시 수수료",
    immigrationOffice: "관할 출입국 관리사무소",
    stepsTitle: "출입국 행정 처리 단계별 가이드",
    chatWithAI: "We행정사 AI 비자 코디네이터",
    chatPlaceholder: "KIIP 가점 점수나 준비 서류 보완 방안을 편하게 질문하세요...",
    clearChat: "대화 초기화",
    otherOptions: "비교를 위한 추가 전문 행정사 추천",
    matchRate: "매칭률",
    completedCases: "수임 완료 건수",
    experience: "경력 사항",
    specialties: "전문 분야",
    bookingModalTitle: "비자 행정사 상담 신청",
    bookingSuccess: "상담 예약 접수가 성공적으로 완료되었습니다! 매칭된 행정사 사무소에서 직접 연락을 드릴 예정입니다.",
    close: "닫기",
    enterName: "성함 (영문/국문)",
    enterPhone: "연락처",
    confirmBooking: "예약 신청 완료",
    selectLang: "언어 선택",
    noMatchYet: "좌측의 프로필 정보를 입력하고 '맞춤 행정사 분석 및 매칭' 버튼을 누르면 정밀 비자 진단 결과와 함께 다국어 행정 가이드를 받아보실 수 있습니다."
  },
  Vietnamese: {
    appSubtitle: "Động cơ ghép cặp Chuyên gia Hành chính & Visa số 1 Hàn Quốc",
    myProfile: "Hồ sơ của tôi",
    inputSectionTitle: "1. Nhập hồ sơ Visa",
    nationality: "Quốc tịch",
    preferredLanguage: "Ngôn ngữ tư vấn",
    currentVisa: "Visa hiện tại",
    visaExpiryDate: "Ngày hết hạn Visa",
    currentLocation: "Địa điểm cư trú hiện tại",
    desiredService: "Dịch vụ hành chính mong muốn",
    findExpert: "Phân tích & Ghép chuyên gia",
    visaStatusDiagnosis: "Chẩn đoán tình trạng Visa",
    currentStatus: "Tình trạng hiện tại",
    daysUntilExpiry: "Số ngày trước khi hết hạn",
    urgentWarning: "Cần hành động khẩn cấp để tránh phạt hành chính hoặc cư trú bất hợp pháp.",
    legalNotice: "* Theo luật quản lý xuất nhập cảnh Hàn Quốc, bạn nên nộp đơn xin gia hạn trước khi hết hạn ít nhất 30 ngày.",
    topRecommendedSpecialist: "Chuyên gia được đề xuất hàng đầu",
    whyThisMatch: "Lý do đề xuất này?",
    contactAgent: "Liên hệ trực tiếp với chuyên gia",
    bookConsultation: "Đặt lịch tư vấn miễn phí",
    administrativeGuideline: "Danh sách hồ sơ cần chuẩn bị & Hướng dẫn hành chính",
    downloadChecklist: "Tải xuống/In danh sách hồ sơ (PDF)",
    checklistSubtitle: "Đánh dấu những hồ sơ bạn đã chuẩn bị để kiểm tra những gì còn thiếu",
    estimatedFees: "Lệ phí nhà nước ước tính",
    immigrationOffice: "Văn phòng quản lý xuất nhập cảnh thẩm quyền",
    stepsTitle: "Kế hoạch hành động từng bước",
    chatWithAI: "Trợ lý AI điều phối We행정사",
    chatPlaceholder: "Hỏi tôi về điểm KIIP, TOPIK hoặc hồ sơ chuyển đổi...",
    clearChat: "Xóa đoạn hội thoại",
    otherOptions: "Các đề xuất chuyên gia khác để so sánh",
    matchRate: "Tỷ lệ phù hợp",
    completedCases: "Số hồ sơ đã hoàn thành",
    experience: "Kinh nghiệm",
    specialties: "Lĩnh vực chuyên môn",
    bookingModalTitle: "Đăng ký tư vấn Visa chuyên sâu",
    bookingSuccess: "Đăng ký tư vấn thành công! Chuyên gia hành chính sẽ liên hệ với bạn trong thời gian sớm nhất.",
    close: "Đóng",
    enterName: "Họ và tên của bạn",
    enterPhone: "Số điện thoại liên lạc",
    confirmBooking: "Xác nhận đăng ký tư vấn",
    selectLang: "Chọn ngôn ngữ",
    noMatchYet: "Vui lòng nhập thông tin hồ sơ của bạn ở bên trái và nhấp vào 'Phân tích & Ghép chuyên gia' để nhận hướng dẫn hành chính chi tiết và trò chuyện cùng trợ lý AI."
  },
  Chinese: {
    appSubtitle: "韩国首家外国人出入境/签证专业行政士匹配平台",
    myProfile: "我的个人资料",
    inputSectionTitle: "1. 输入签证基本信息",
    nationality: "国籍",
    preferredLanguage: "咨询语言",
    currentVisa: "当前签证类型",
    visaExpiryDate: "签证到期日",
    currentLocation: "当前居住地/工作地",
    desiredService: "希望办理的业务",
    findExpert: "匹配专业行政士",
    visaStatusDiagnosis: "签证状态自测诊断",
    currentStatus: "当前状态",
    daysUntilExpiry: "距离到期天数",
    urgentWarning: "签证即将到期！请尽快处理，以避免非法滞留或罚款风险。",
    legalNotice: "* 根据大韩民国出入境管理法，续签申请强烈建议在到期日前至少30天提交，以避免巨额罚款。",
    topRecommendedSpecialist: "最推荐的签证专业行政士",
    whyThisMatch: "匹配及推荐理由",
    contactAgent: "行政士直线电话",
    bookConsultation: "预约1对1免费咨询",
    administrativeGuideline: "出入境必备材料清单与行政指南",
    downloadChecklist: "下载材料清单(打印级 PDF)",
    checklistSubtitle: "勾选已备齐的材料，轻松筛查还需要补办哪些证明",
    estimatedFees: "预估政府规费",
    immigrationOffice: "管辖出入境管理事务所",
    stepsTitle: "出入境行政申报步骤分解",
    chatWithAI: "We行政士 专属AI协调员",
    chatPlaceholder: "向AI提问关于TOPIK成绩、KIIP积分计算或雇主变更详情...",
    clearChat: "清空对话",
    otherOptions: "其他匹配专家（供对比参考）",
    matchRate: "匹配率",
    completedCases: "成功案例数",
    experience: "从业资历",
    specialties: "核心强项",
    bookingModalTitle: "预约专业行政士咨询",
    bookingSuccess: "您的预约申请已登记！所匹配的行政士事务所会尽快给您拨打电话。",
    close: "关闭",
    enterName: "您的中文/英文全名",
    enterPhone: "联系电话",
    confirmBooking: "提交咨询申请",
    selectLang: "语言选择",
    noMatchYet: "请在左侧填写您的个人签证档案，并点击‘匹配专业行政士’。系统将即刻提供深度诊断评估、量身定制的必备材料清单以及AI法务顾问解答。"
  }
};

const NATIONALITIES = [
  "Vietnam (베트남)", 
  "China (중국)", 
  "Uzbekistan (우즈베키스탄)", 
  "Nepal (네팔)", 
  "Philippines (필리핀)", 
  "Indonesia (인โด네시아)", 
  "Mongolia (몽골)", 
  "Thailand (태국)", 
  "Cambodia (캄보디아)", 
  "Myanmar (미얀마)",
  "United States (미국)",
  "Russia (러시아)"
];

const VISAS = [
  "E-9 (Non-Professional / 비전문취업)",
  "D-2 (Student / 유학)",
  "D-10 (Job Seeking / 구직)",
  "E-7 (Professional Employment / 전문인력)",
  "F-4 (Overseas Korean / 재외동포)",
  "H-2 (Working Visit / 방문취업)",
  "F-1 (Family Visit / 방문동거)",
  "F-6 (Marriage Migrant / 결혼이민)",
  "D-4 (Language Trainee / 어학연수)"
];

const SERVICES = [
  "E-7-4 Points-based Visa Transition (E-7-4 숙련기능 전환)",
  "F-2-R Region-specific Visa Transition (F-2-R 지역특화 전환)",
  "Visa Period Extension (비자 체류 기간 연장 신청)",
  "Change of Workplace/Employer (근무처 변경 허가 및 신고)",
  "F-5 Permanent Residency Status (F-5 영주권 신청)",
  "F-6 Marriage Visa Application (F-6 결혼비자 신규/변경)",
  "D-10 Job Seeking Conversion (D-10 구직비자 전환 및 계획서)",
  "Immigration Fine/Exclusion Remedy (출입국 사범조사 대응 및 구제)"
];

const LOCATIONS = [
  "Ansan, Gyeonggi (경기 안산)",
  "Seoul Jongno (서울 종로)",
  "Seoul Southern / Yeongdeungpo (서울 영등포)",
  "Incheon Yeonsu / Hambak (인천 연수)",
  "Suwon, Gyeonggi (경기 수원)",
  "Asan / Cheonan, Chungnam (충남 아산/천안)",
  "Busan Jung-gu (부산 중구)",
  "Daegu (대구)",
  "Gwangju (광주)",
  "Ulsan (울산)"
];

const PRESET_USER: UserProfile = {
  nationality: "Vietnam (베트남)",
  language: "Vietnamese",
  currentVisa: "E-9 (Non-Professional / 비전문취업)",
  expiryDate: "2026-08-25", // Close to our July 13 2026 clock
  location: "Ansan, Gyeonggi (경기 안산)",
  desiredService: "E-7-4 Points-based Visa Transition (E-7-4 숙련기능 전환)"
};

export default function App() {
  // Current app language state: "English" | "Korean" | "Vietnamese" | "Chinese"
  const [appLang, setAppLang] = useState<string>("English");
  
  // Profile state
  const [profile, setProfile] = useState<UserProfile>(PRESET_USER);
  const [loading, setLoading] = useState<boolean>(false);
  const [matchResult, setMatchResult] = useState<MatchResult | null>(null);

  // Checked documents persistence
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  // Chatbot states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // Booking modal state
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingAgent, setBookingAgent] = useState<AdministrativeAgent | null>(null);
  const [bookingName, setBookingName] = useState<string>("");
  const [bookingPhone, setBookingPhone] = useState<string>("");
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState<boolean>(false);

  // Active comparison agent modal / details state
  const [activeTab, setActiveTab] = useState<"primary" | "checklist" | "chat">("primary");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Language auto-sync to profile.language when switching App language
  const syncProfileLang = (lang: string) => {
    setAppLang(lang);
    setProfile(prev => ({
      ...prev,
      language: lang
    }));
  };

  // Perform standard matching on load or manual trigger
  const handleMatch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setCheckedDocs({}); // Reset checklist on new search

    try {
      const response = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      const data = await response.json();
      setMatchResult(data);
      
      // Auto-set chatbot greeting based on language
      const t = TRANSLATIONS[appLang] || TRANSLATIONS.English;
      const agentName = data.recommendedAgent?.name || "Expert";
      
      let initGreeting = "";
      if (appLang === "English") {
        initGreeting = `Hello! I am your We행정사 AI Assistant. I have analyzed your ${profile.currentVisa} visa profile. You have been successfully matched with ${agentName}. How can I assist you with the necessary requirements today?`;
      } else if (appLang === "Vietnamese") {
        initGreeting = `Xin chào! Tôi là Trợ lý AI của We행정사. Tôi đã phân tích hồ sơ visa ${profile.currentVisa} của bạn và ghép cặp bạn với Chuyên gia hành chính ${agentName}. Tôi có thể giúp gì cho bạn về các thủ tục xuất nhập cảnh hôm nay?`;
      } else if (appLang === "Chinese") {
        initGreeting = `您好！我是 We行政士 智能客服。我已经分析了您的 ${profile.currentVisa} 签证档案，并成功为您匹配了 ${agentName}。关于向出入境申报的各类材料和加分项，您有什么想问的吗？`;
      } else {
        initGreeting = `반갑습니다! We행정사 AI 비자 어시스턴트입니다. 입력해주신 ${profile.currentVisa} 정보를 바탕으로 최적의 전문 행정사 **${agentName}** 님을 매칭해 드렸습니다. 체류 자격 연장이나 변경 서류에 관해 추가로 궁금하신 점을 물어보시면 상세히 안내해 드릴게요!`;
      }

      setChatMessages([
        {
          id: "init",
          sender: "bot",
          text: initGreeting,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (error) {
      console.error("Match matching failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // Run match automatically once when the application starts
  useEffect(() => {
    handleMatch();
  }, []);

  // Handle Chat Submit
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: "user",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          profile: profile,
          matchedAgent: matchResult?.recommendedAgent,
          history: chatMessages.filter(m => m.id !== "init")
        })
      });
      const data = await response.json();
      
      setChatMessages(prev => [...prev, {
        id: Math.random().toString(),
        sender: "bot",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      console.error("Chat consult failed:", error);
      setChatMessages(prev => [...prev, {
        id: Math.random().toString(),
        sender: "bot",
        text: "Immigration connection timeout. Please check your network or consult directly with your matched agent.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  // Handle toggling of individual document checklists
  const toggleDoc = (docName: string) => {
    setCheckedDocs(prev => ({
      ...prev,
      [docName]: !prev[docName]
    }));
  };

  // Booking Consultation handler
  const openBookingModal = (agent: AdministrativeAgent) => {
    setBookingAgent(agent);
    setBookingName("");
    setBookingPhone("");
    setBookingSuccessMsg(false);
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccessMsg(true);
    setTimeout(() => {
      setIsBookingOpen(false);
      setBookingSuccessMsg(false);
    }, 4500);
  };

  // Print/Download checklist representation
  const handlePrint = () => {
    window.print();
  };

  const t = TRANSLATIONS[appLang] || TRANSLATIONS.English;

  // Visual variables from "Natural Tones" Design theme
  // #F8F7F3 (Bone background), #5A5A40 (Olive active), #2D2D24 (Dark text), #C45E3D (Terracotta alert)
  return (
    <div className="min-h-screen bg-[#F8F7F3] flex flex-col font-sans text-[#4A4A40]">
      {/* Top Banner & Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E6E6DF] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5A5A40] rounded-xl flex items-center justify-center shadow-md shadow-[#5A5A40]/10 transition-transform hover:scale-105">
              <span className="text-white font-serif font-bold text-xl">W</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-serif font-bold tracking-tight text-[#2D2D24]">We행정사</h1>
                <span className="text-xs bg-[#F1F1EB] text-[#5A5A40] font-bold px-2 py-0.5 rounded-sm">KOREA VISA</span>
              </div>
              <p className="text-xs text-[#8A8A7A] mt-0.5">{t.appSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex bg-[#F1F1EB] rounded-lg p-1 gap-1">
              {Object.keys(TRANSLATIONS).map((lang) => (
                <button
                  key={lang}
                  onClick={() => syncProfileLang(lang)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    appLang === lang 
                      ? "bg-[#5A5A40] text-white shadow-xs" 
                      : "text-[#8A8A7A] hover:text-[#2D2D24]"
                  }`}
                >
                  {lang === "Korean" ? "한국어" : lang === "Chinese" ? "中文" : lang === "Vietnamese" ? "Tiếng Việt" : "English"}
                </button>
              ))}
            </div>

            <button 
              onClick={() => alert("We행정사 matches verified administrative agents licensed under Korea Ministry of Justice. 24/7 service center: 1644-8899")}
              className="px-4 py-1.5 rounded-full border border-[#5A5A40]/30 text-xs font-semibold tracking-wider hover:bg-[#5A5A40] hover:text-white transition-all text-[#5A5A40]"
            >
              Immigration Act Info
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form & Real-time Warning Status (Col-span 4) */}
        <section className="lg:col-span-4 flex flex-col gap-6" id="profile-section">
          {/* Form Input Card */}
          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#E6E6DF]">
            <div className="flex items-center gap-2 mb-4 border-b border-[#F1F1EB] pb-3">
              <Sparkles className="w-5 h-5 text-[#5A5A40]" />
              <h2 className="text-md font-serif font-bold text-[#2D2D24]">{t.inputSectionTitle}</h2>
            </div>

            <form onSubmit={handleMatch} className="space-y-4">
              {/* Nationality */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A8A7A] mb-1.5">
                  {t.nationality}
                </label>
                <div className="relative">
                  <select
                    value={profile.nationality}
                    onChange={(e) => setProfile({ ...profile, nationality: e.target.value })}
                    className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    {NATIONALITIES.map(nat => (
                      <option key={nat} value={nat}>{nat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Consulting Language */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A8A7A] mb-1.5">
                  {t.preferredLanguage}
                </label>
                <select
                  value={profile.language}
                  onChange={(e) => setProfile({ ...profile, language: e.target.value })}
                  className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                >
                  <option value="English">English</option>
                  <option value="Korean">Korean (한국어)</option>
                  <option value="Vietnamese">Vietnamese (Tiếng Việt)</option>
                  <option value="Chinese">Chinese (中文)</option>
                </select>
              </div>

              {/* Current Visa */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A8A7A] mb-1.5">
                  {t.currentVisa}
                </label>
                <select
                  value={profile.currentVisa}
                  onChange={(e) => setProfile({ ...profile, currentVisa: e.target.value })}
                  className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                >
                  {VISAS.map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>

              {/* Visa Expiry Date */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A8A7A] mb-1.5 flex justify-between">
                  <span>{t.visaExpiryDate}</span>
                  <span className="text-[10px] text-amber-600 font-serif">Today: 2026-07-13</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={profile.expiryDate}
                    onChange={(e) => setProfile({ ...profile, expiryDate: e.target.value })}
                    className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A8A7A] mb-1.5">
                  {t.currentLocation}
                </label>
                <select
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                >
                  {LOCATIONS.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Desired Service */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A8A7A] mb-1.5">
                  {t.desiredService}
                </label>
                <select
                  value={profile.desiredService}
                  onChange={(e) => setProfile({ ...profile, desiredService: e.target.value })}
                  className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2 text-sm focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                >
                  {SERVICES.map(svc => (
                    <option key={svc} value={svc}>{svc}</option>
                  ))}
                </select>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 bg-[#5A5A40] text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#4A4A33] transition-all cursor-pointer shadow-md shadow-[#5A5A40]/20 active:scale-98"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>{t.findExpert}</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Real-time Visa Status Diagnosis */}
          {matchResult && (
            <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#E6E6DF] flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[#8A8A7A]">
                    {t.visaStatusDiagnosis}
                  </h2>
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                    matchResult.dDay <= 30 
                      ? "bg-[#C45E3D]/10 text-[#C45E3D]" 
                      : "bg-[#5A5A40]/10 text-[#5A5A40]"
                  }`}>
                    {matchResult.dDay <= 30 ? "EMERGENCY" : "STABLE"}
                  </span>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-[#8A8A7A] mb-0.5">{t.currentStatus}</p>
                  <h3 className="text-lg font-serif font-bold text-[#2D2D24] leading-tight">
                    {profile.currentVisa.split(" (")[0]}
                  </h3>
                  <p className="text-xs text-[#5A5A40] mt-0.5 italic">{profile.desiredService.split(" (")[0]} transition requested</p>
                </div>

                {/* Expiry Widget with Terracotta Alert styling */}
                <div className="bg-[#F1F1EB] rounded-2xl p-5 mb-5 border border-[#E6E6DF]/50">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs font-semibold text-[#8A8A7A]">{t.daysUntilExpiry}</span>
                    <span className={`text-3xl font-serif font-bold ${
                      matchResult.dDay <= 30 ? "text-[#C45E3D]" : "text-[#5A5A40]"
                    }`}>
                      D-{matchResult.dDay}
                    </span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full h-2.5 bg-[#E6E6DF] rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${
                        matchResult.dDay <= 30 ? "bg-[#C45E3D]" : "bg-[#5A5A40]"
                      }`} 
                      style={{ width: `${Math.min(100, Math.max(8, (matchResult.dDay / 120) * 100))}%` }}
                    ></div>
                  </div>
                  <p className="text-[11px] text-[#8A8A7A] mt-2 flex justify-between">
                    <span>Current: 2026-07-13</span>
                    <span>Expiry: {profile.expiryDate}</span>
                  </p>
                </div>

                {/* Status custom warning banner */}
                <div className={`p-4 rounded-xl flex gap-3 ${
                  matchResult.dDay <= 30 ? "bg-[#C45E3D]/5 border border-[#C45E3D]/20 text-[#C45E3D]" : "bg-[#5A5A40]/5 border border-[#5A5A40]/10 text-[#5A5A40]"
                }`}>
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold leading-normal">{matchResult.dDayMessage}</p>
                    {matchResult.dDay <= 30 && <p className="mt-1 opacity-90">{t.urgentWarning}</p>}
                  </div>
                </div>
              </div>

              <p className="text-[10px] text-[#8A8A7A] leading-relaxed mt-6 border-t border-[#F1F1EB] pt-3">
                {t.legalNotice}
              </p>
            </div>
          )}
        </section>

        {/* Right Column: Expert Matching, Guidelines & AI Chat Assistant (Col-span 8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Mobile / Tablet Tab Switcher to keep interface extremely clean */}
          <div className="flex bg-white rounded-xl p-1 shadow-xs border border-[#E6E6DF]">
            <button
              onClick={() => setActiveTab("primary")}
              className={`flex-1 py-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === "primary" ? "bg-[#5A5A40] text-white" : "text-[#4A4A40] hover:bg-[#F1F1EB]"
              }`}
            >
              <User className="w-4 h-4" />
              <span>{t.topRecommendedSpecialist}</span>
            </button>
            <button
              onClick={() => setActiveTab("checklist")}
              className={`flex-1 py-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === "checklist" ? "bg-[#5A5A40] text-white" : "text-[#4A4A40] hover:bg-[#F1F1EB]"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{t.administrativeGuideline}</span>
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={`flex-1 py-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                activeTab === "chat" ? "bg-[#5A5A40] text-white" : "text-[#4A4A40] hover:bg-[#F1F1EB]"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{t.chatWithAI}</span>
            </button>
          </div>

          {/* TAB 1: PRIMARY MATCHED AGENT CARD */}
          {activeTab === "primary" && (
            <div className="space-y-6 animate-fade-in">
              {matchResult ? (
                <>
                  <section className="bg-white rounded-[32px] p-8 shadow-xs border border-[#E6E6DF]">
                    <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-[#8A8A7A]">
                          {t.topRecommendedSpecialist}
                        </h2>
                      </div>
                      <span className="text-xs font-bold px-3 py-1 bg-[#F1F1EB] text-[#5A5A40] rounded-full flex items-center gap-1.5 border border-[#5A5A40]/10">
                        <Award className="w-3.5 h-3.5" />
                        {95 + Math.floor(matchResult.dDay % 5)}% {t.matchRate}
                      </span>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Avatar/Emoji representing professional administrative agent with rich decoration */}
                      <div className="w-full md:w-36 h-44 bg-[#F1F1EB] rounded-2xl flex flex-col items-center justify-center border border-[#E6E6DF] p-4 relative overflow-hidden group">
                        <span className="text-5xl mb-2 filter drop-shadow-md group-hover:scale-110 transition-transform">{matchResult.recommendedAgent.avatar}</span>
                        <span className="text-[10px] font-bold text-[#5A5A40] tracking-wider uppercase bg-white px-2 py-0.5 rounded-md shadow-xs border border-[#E6E6DF]">
                          VERIFIED
                        </span>
                        <div className="absolute top-0 right-0 w-8 h-8 bg-[#5A5A40]/10 rounded-bl-3xl flex items-center justify-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#5A5A40]" />
                        </div>
                      </div>

                      {/* Details of Agent */}
                      <div className="flex-1">
                        <div className="mb-4">
                          <h3 className="text-2xl font-serif font-bold text-[#2D2D24] mb-1">
                            {matchResult.recommendedAgent.name}
                          </h3>
                          <p className="text-xs text-[#5A5A40] font-medium tracking-wide bg-[#5A5A40]/5 px-2.5 py-1 rounded-md inline-block">
                            {matchResult.recommendedAgent.experience}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 pb-5 border-b border-[#F1F1EB]">
                          <div className="text-xs">
                            <p className="text-[#8A8A7A] mb-1 font-medium">{t.experience}</p>
                            <p className="font-semibold text-[#2D2D24]">{matchResult.recommendedAgent.experience}</p>
                          </div>
                          <div className="text-xs">
                            <p className="text-[#8A8A7A] mb-1 font-medium">{t.preferredLanguage}</p>
                            <p className="font-semibold text-[#2D2D24]">
                              {matchResult.recommendedAgent.languages.join(", ")}
                            </p>
                          </div>
                          <div className="text-xs col-span-1 sm:col-span-2">
                            <p className="text-[#8A8A7A] mb-1 font-medium">{t.specialties}</p>
                            <div className="flex flex-wrap gap-1.5 mt-1">
                              {matchResult.recommendedAgent.specialties.map((spec, i) => (
                                <span key={i} className="bg-[#F1F1EB] text-[#4A4A40] text-[10px] px-2 py-1 rounded-md border border-[#E6E6DF]/30">
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Recommendation Reason tailored by Gemini AI */}
                        <div className="p-4 bg-[#F8F7F3] rounded-xl border-l-4 border-[#5A5A40]">
                          <p className="text-xs font-bold text-[#5A5A40] mb-1 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            {t.whyThisMatch}
                          </p>
                          <p className="text-xs leading-relaxed text-[#4A4A40]">
                            {matchResult.recommendationReason}
                          </p>
                        </div>

                        {/* CTA Actions */}
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button
                            onClick={() => openBookingModal(matchResult.recommendedAgent)}
                            className="flex-1 min-w-[200px] py-3.5 bg-[#5A5A40] text-white rounded-xl font-bold hover:bg-[#4A4A33] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#5A5A40]/10"
                          >
                            <Calendar className="w-4 h-4" />
                            <span>{t.bookConsultation}</span>
                          </button>
                          
                          <a
                            href={`tel:${matchResult.recommendedAgent.contactNumber}`}
                            className="px-4 py-3.5 bg-white border border-[#E6E6DF] text-[#4A4A40] rounded-xl font-bold hover:bg-[#F1F1EB] transition-all flex items-center justify-center gap-2"
                          >
                            <Phone className="w-4 h-4 text-[#5A5A40]" />
                            <span className="text-xs">{matchResult.recommendedAgent.contactNumber}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Runner-up recommendations comparison block */}
                  {matchResult.otherRecommendations && matchResult.otherRecommendations.length > 0 && (
                    <div className="bg-white rounded-[24px] p-6 shadow-xs border border-[#E6E6DF]">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#8A8A7A] mb-4">
                        {t.otherOptions}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {matchResult.otherRecommendations.map((agent: AdministrativeAgent) => (
                          <div 
                            key={agent.id}
                            className="bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl p-4 flex gap-3 hover:border-[#5A5A40]/50 transition-all"
                          >
                            <div className="w-10 h-10 bg-[#F1F1EB] rounded-lg flex items-center justify-center text-xl border border-[#E6E6DF]">
                              {agent.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-bold text-[#2D2D24] truncate">{agent.name}</h4>
                              <p className="text-[11px] text-[#8A8A7A] truncate">{agent.experience}</p>
                              <p className="text-[11px] text-[#5A5A40] mt-1 font-medium">
                                Langs: {agent.languages.join(", ")}
                              </p>
                              <div className="mt-2.5 flex items-center justify-between">
                                <span className="text-[10px] bg-white px-2 py-0.5 rounded-sm border border-[#E6E6DF] text-[#8A8A7A]">
                                  ⭐️ {agent.rating} ({agent.completedCases} cases)
                                </span>
                                <button
                                  onClick={() => openBookingModal(agent)}
                                  className="text-[10px] text-[#5A5A40] font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                                >
                                  Inquire <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Next Step / Guided callouts */}
                  <div className="bg-[#5A5A40] rounded-[24px] p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <h4 className="font-serif font-bold text-lg mb-1">Confused about the visa documents?</h4>
                      <p className="text-xs opacity-90">Let We행정사's expert agent review all foreign papers, certificates, and provide rapid translation, notarization, and proxy submission services.</p>
                    </div>
                    <button
                      onClick={() => openBookingModal(matchResult.recommendedAgent)}
                      className="whitespace-nowrap px-6 py-3 bg-white text-[#5A5A40] rounded-xl text-xs font-bold hover:bg-[#F8F7F3] transition-all cursor-pointer"
                    >
                      Connect in 1 Minute
                    </button>
                  </div>
                </>
              ) : (
                <div className="bg-white rounded-[32px] p-12 text-center border border-[#E6E6DF] shadow-xs">
                  <div className="w-16 h-16 bg-[#F1F1EB] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-[#8A8A7A]" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#2D2D24] mb-2">{t.noMatchYet}</h3>
                  <p className="text-xs text-[#8A8A7A] max-w-md mx-auto leading-relaxed">
                    South Korea Immigration is highly structured. Finding the right specialist makes a 90%+ difference in approvals.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: REQUIRED CHECKLIST & DOCUMENTS */}
          {activeTab === "checklist" && (
            <div className="bg-white rounded-[32px] p-8 shadow-xs border border-[#E6E6DF] animate-fade-in">
              {matchResult ? (
                <>
                  <div className="flex justify-between items-start mb-6 pb-4 border-b border-[#F1F1EB] flex-wrap gap-4">
                    <div>
                      <h2 className="text-xl font-serif font-bold text-[#2D2D24] mb-1">
                        {t.administrativeGuideline}
                      </h2>
                      <p className="text-xs text-[#8A8A7A]">
                        {t.checklistSubtitle}
                      </p>
                    </div>

                    <button
                      onClick={handlePrint}
                      className="px-4 py-2 bg-[#F1F1EB] hover:bg-[#E6E6DF] text-[#4A4A40] text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#5A5A40]" />
                      <span>{t.downloadChecklist}</span>
                    </button>
                  </div>

                  <div className="p-4 bg-[#F8F7F3] rounded-xl border-l-4 border-amber-500 mb-6 text-xs text-[#4A4A40]">
                    <span className="font-bold text-[#2D2D24] block mb-1">💡 Real-time Expiry Status Warning:</span>
                    {matchResult.administrativeGuide.overview}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Render checklist categorised by categories */}
                    {matchResult.administrativeGuide.checklist.map((cat, idx) => (
                      <div key={idx} className="bg-white rounded-xl p-5 border border-[#E6E6DF]/70">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] mb-3.5 flex items-center gap-1.5 border-b border-[#F1F1EB] pb-2">
                          <CheckCircle2 className="w-4 h-4 text-[#5A5A40]" />
                          {cat.category}
                        </h4>

                        <div className="space-y-2.5">
                          {cat.documents.map((doc, docIdx) => {
                            const isChecked = !!checkedDocs[doc];
                            return (
                              <label
                                key={docIdx}
                                className={`flex items-start gap-3 p-2.5 rounded-lg border transition-all cursor-pointer ${
                                  isChecked 
                                    ? "bg-emerald-50/50 border-emerald-200 text-emerald-800" 
                                    : "bg-[#F8F7F3]/40 border-transparent hover:bg-[#F8F7F3]"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => toggleDoc(doc)}
                                  className="mt-0.5 rounded-sm border-[#E6E6DF] text-[#5A5A40] focus:ring-[#5A5A40] cursor-pointer"
                                />
                                <span className="text-xs leading-relaxed">{doc}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Estimated fees & Local Immigration office details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-[#F1F1EB]">
                    <div className="bg-[#F1F1EB] rounded-xl p-4 text-xs">
                      <span className="font-bold text-[#5A5A40] block mb-1">{t.estimatedFees}</span>
                      <p className="text-[#4A4A40] font-medium">{matchResult.administrativeGuide.estimatedFees}</p>
                    </div>
                    <div className="bg-[#F1F1EB] rounded-xl p-4 text-xs">
                      <span className="font-bold text-[#5A5A40] block mb-1">{t.immigrationOffice}</span>
                      <p className="text-[#4A4A40] font-medium">{matchResult.administrativeGuide.immigrationOffice}</p>
                    </div>
                  </div>

                  {/* Step by step action plan */}
                  <div className="mt-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#8A8A7A] mb-4">
                      {t.stepsTitle}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {matchResult.administrativeGuide.steps.map((step, idx) => (
                        <div key={idx} className="bg-white border border-[#E6E6DF] rounded-xl p-4 relative flex flex-col justify-between">
                          <div>
                            <span className="absolute top-2 right-3 text-3xl font-serif font-bold text-[#5A5A40]/10">0{idx+1}</span>
                            <p className="text-xs text-[#4A4A40] font-medium pr-6 mt-1 leading-relaxed">
                              {step}
                            </p>
                          </div>
                          <div className="h-1 bg-[#5A5A40]/30 w-1/2 rounded-full mt-4"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center p-12 text-[#8A8A7A]">
                  {t.noMatchYet}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: LIVE AI CONSULTATION CHAT */}
          {activeTab === "chat" && (
            <div className="bg-white rounded-[32px] p-6 shadow-xs border border-[#E6E6DF] flex flex-col h-[600px] animate-fade-in">
              <div className="flex justify-between items-center pb-4 border-b border-[#F1F1EB] mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#5A5A40] flex items-center justify-center text-white">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#2D2D24]">{t.chatWithAI}</h3>
                    <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Gemini 3.5 Flash Online
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setChatMessages([])}
                  className="text-xs text-[#8A8A7A] hover:text-[#2D2D24] bg-[#F1F1EB] px-2.5 py-1 rounded-md transition-all cursor-pointer"
                >
                  {t.clearChat}
                </button>
              </div>

              {/* Chat Message Scroll Space */}
              <div className="flex-1 overflow-y-auto px-1 space-y-4 mb-4 pr-1">
                {chatMessages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <Sparkles className="w-8 h-8 text-[#5A5A40] mb-2 animate-bounce" />
                    <p className="text-xs text-[#4A4A40] font-bold">Ask about any Korea Immigration Procedures!</p>
                    <p className="text-[10px] text-[#8A8A7A] mt-1 max-w-xs">
                      Ask "How many points do I need for E-7-4?" or "Where is the Ansan office?" to receive localized legal expertise in real-time.
                    </p>
                    
                    {/* Quick suggestion tags */}
                    <div className="flex flex-wrap gap-2 justify-center mt-4 max-w-sm">
                      {["How to score E-7-4 points?", "How to apply for ARC?", "Where is the Immigration office?", "Can my family join on F-1?"].map((q) => (
                        <button
                          key={q}
                          onClick={() => {
                            setChatInput(q);
                          }}
                          className="bg-[#F1F1EB] hover:bg-[#E6E6DF] text-[10px] px-2.5 py-1.5 rounded-lg border border-[#E6E6DF] cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[#5A5A40] text-white rounded-tr-none"
                          : "bg-[#F8F7F3] border border-[#E6E6DF] text-[#4A4A40] rounded-tl-none"
                      }`}>
                        {/* Render simple newlines beautifully */}
                        {msg.text.split("\n").map((line, lidx) => (
                          <p key={lidx} className={lidx > 0 ? "mt-1.5" : ""}>{line}</p>
                        ))}
                        <span className="block text-[9px] opacity-60 text-right mt-1.5">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  ))
                )}

                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#F8F7F3] border border-[#E6E6DF] rounded-2xl rounded-tl-none p-4 max-w-[80%] text-xs text-[#8A8A7A] flex items-center gap-2">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#5A5A40]" />
                      <span>Generating immigration response...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendChat} className="flex gap-2 border-t border-[#F1F1EB] pt-4">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={t.chatPlaceholder}
                  className="flex-1 bg-[#F8F7F3] border border-[#E6E6DF] rounded-xl px-3 py-2.5 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#5A5A40]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#5A5A40] hover:bg-[#4A4A33] text-white rounded-xl flex items-center justify-center transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      </main>

      {/* Booking Modal Dialog */}
      {isBookingOpen && bookingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-[24px] max-w-md w-full p-6 shadow-xl border border-[#E6E6DF] animate-fade-in">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-md font-serif font-bold text-[#2D2D24]">
                  {t.bookingModalTitle}
                </h3>
                <p className="text-xs text-[#8A8A7A]">Matched with {bookingAgent.name}</p>
              </div>
              <button
                onClick={() => setIsBookingOpen(false)}
                className="text-xs font-bold text-[#8A8A7A] hover:text-[#2D2D24] p-1"
              >
                {t.close}
              </button>
            </div>

            {bookingSuccessMsg ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-[#2D2D24]">{t.bookingSuccess}</p>
                <p className="text-xs text-[#8A8A7A]">We행정사 supports real-time translation for foreigner consultation calls.</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="p-3 bg-[#F8F7F3] rounded-lg text-xs space-y-1">
                  <p className="font-semibold text-[#2D2D24]">📍 Consulting Agency Details:</p>
                  <p>• Area: {bookingAgent.region}</p>
                  <p>• Languages: {bookingAgent.languages.join(", ")}</p>
                  <p>• Direct office: {bookingAgent.contactNumber}</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#8A8A7A] mb-1">
                    {t.enterName}
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-[#5A5A40]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#8A8A7A] mb-1">
                    {t.enterPhone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    placeholder="e.g. 010-1234-5678"
                    className="w-full bg-[#F8F7F3] border border-[#E6E6DF] rounded-lg px-3 py-2 text-sm focus:outline-hidden focus:ring-1 focus:ring-[#5A5A40]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#5A5A40] hover:bg-[#4A4A33] text-white rounded-xl font-bold text-xs cursor-pointer shadow-md shadow-[#5A5A40]/10"
                  >
                    {t.confirmBooking}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Styled Sticky Footer matching the theme */}
      <footer className="mt-12 bg-white border-t border-[#E6E6DF] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#8A8A7A]">
          <div>
            <p className="font-bold text-[#4A4A40] mb-0.5">We행정사 (WeAdministrative Match Center)</p>
            <p>© 2026 WeAdministrative Co., Ltd. Authorized matching service adhering strictly to Korea Immigration Act.</p>
          </div>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Terms of Service</span>
            <span className="hover:underline cursor-pointer">Immigration Privacy Shield</span>
            <span className="hover:underline cursor-pointer">Support: 1644-8899</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
