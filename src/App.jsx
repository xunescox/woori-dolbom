import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Calculator,
  FileText,
  Share2,
  CheckCircle2,
  Sparkles,
  Heart,
  Baby,
  ShieldCheck,
  Download,
  Copy,
  EyeOff,
  Eye,
  ChevronRight,
  Bell,
  Gift,
  QrCode,
  Smartphone,
  Clock,
  Layers,
  Award,
  ArrowRight,
  Building2,
  UserCheck,
  Stethoscope,
  Star,
  MapPin,
  Users,
  AlertCircle,
  MessageCircle,
  Instagram,
  Sliders,
  Check,
  X,
  Briefcase,
  AlertTriangle,
  TrendingUp,
  Scale,
  BadgeDollarSign,
  Presentation,
  FileCheck2
} from 'lucide-react';

// --- 집과 새싹 브랜드 로고 SVG (두 번째 레퍼런스 이미지 반영) ---
const HouseSproutLogo = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <filter id="clayShadow" x="-10%" y="-10%" width="120%" height="125%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#1B3527" floodOpacity="0.18" />
      </filter>
    </defs>
    {/* 집 외곽선 */}
    <path
      d="M28 52H14C11.7909 52 10 50.2091 10 48V28.8284C10 27.7676 10.4214 26.7501 11.1716 26L29.1716 8C30.7337 6.4379 33.2663 6.4379 34.8284 8L52.8284 26C53.5786 26.7501 54 27.7676 54 28.8284V48C54 50.2091 52.2091 52 50 52H35"
      stroke="#2C4A3E"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#clayShadow)"
    />
    {/* 중앙 줄기 */}
    <path
      d="M32 52V31"
      stroke="#2C4A3E"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    {/* 왼쪽 잎사귀 (Deep Forest Green) */}
    <path
      d="M32 39C24.5 39 20 34.5 20 27C27.5 27 32 31.5 32 39Z"
      fill="#2C4A3E"
    />
    {/* 오른쪽 잎사귀 (Amber Orange) */}
    <path
      d="M32 34C32 25.5 37 20.5 45.5 20.5C45.5 29 40.5 34 32 34Z"
      fill="#E89A3E"
    />
  </svg>
);

// --- 18개월 타임라인 데이터 ---
const MONTHS_LIST = [
  { id: '2027-03', label: '27년 3월', sub: '시작월(M1)', monthIdx: 0 },
  { id: '2027-04', label: '27년 4월', sub: '2개월차', monthIdx: 1 },
  { id: '2027-05', label: '27년 5월', sub: '3개월차', monthIdx: 2 },
  { id: '2027-06', label: '27년 6월', sub: '4개월차', monthIdx: 3 },
  { id: '2027-07', label: '27년 7월', sub: '5개월차', monthIdx: 4 },
  { id: '2027-08', label: '27년 8월', sub: '6개월차', monthIdx: 5 },
  { id: '2027-09', label: '27년 9월', sub: '7개월차', monthIdx: 6 },
  { id: '2027-10', label: '27년 10월', sub: '8개월차', monthIdx: 7 },
  { id: '2027-11', label: '27년 11월', sub: '9개월차', monthIdx: 8 },
  { id: '2027-12', label: '27년 12월', sub: '10개월차', monthIdx: 9 },
  { id: '2028-01', label: '28년 1월', sub: '11개월차', monthIdx: 10 },
  { id: '2028-02', label: '28년 2월', sub: '12개월차', monthIdx: 11 },
  { id: '2028-03', label: '28년 3월', sub: '13개월(연장)', monthIdx: 12 },
  { id: '2028-04', label: '28년 4월', sub: '14개월(연장)', monthIdx: 13 },
  { id: '2028-05', label: '28년 5월', sub: '15개월(연장)', monthIdx: 14 },
  { id: '2028-06', label: '28년 6월', sub: '16개월(연장)', monthIdx: 15 },
  { id: '2028-07', label: '28년 7월', sub: '17개월(연장)', monthIdx: 16 },
  { id: '2028-08', label: '28년 8월', sub: '18개월(연장)', monthIdx: 17 },
];

// --- 모두닥 스타일 검증 난임 병원 데이터 ---
const INFERTILITY_CLINICS = [
  {
    id: 'clinic-1',
    name: '서울마리아 난임의학센터',
    region: '서울·동대문',
    rating: 4.9,
    reviewsCount: 1420,
    certBadge: '보건복지부 지정 난임시술 의료기관',
    tags: ['과배란 설명 꼼꼼해요', '난임휴가 진단서 즉시 발급', '대기시간 실시간 알림'],
    doctor: '김서연 대표원장 (생식내분비학 전문)',
    waitTime: '평균 15분 내외',
  },
  {
    id: 'clinic-2',
    name: '차여성의학연구소 서울역센터',
    region: '서울·중구',
    rating: 4.8,
    reviewsCount: 2180,
    certBadge: '시험관·인공수정 특화 센터',
    tags: ['토요일·야간 직장인 진료', '난임치료휴가 6일 서류 안내', '배아 연구실 최상급'],
    doctor: '박준영 진료부장 (난임·습관성유산)',
    waitTime: '예약제 정시 진료',
  },
  {
    id: 'clinic-3',
    name: '분당봄빛 여성난임클리닉',
    region: '경기·성남',
    rating: 4.9,
    reviewsCount: 865,
    certBadge: '환자만족도 우수 난임병원',
    tags: ['과잉진료 없는 맞춤 프로토콜', '부부 동반 상담 친절해요', '주차 및 접근성 최고'],
    doctor: '이현주 원장 (전 대학병원 난임센터)',
    waitTime: '평균 10분 내외',
  },
];

// --- 초기 휴가·휴직 블록 ---
const INITIAL_BLOCKS = [
  {
    id: 'paternity-1',
    type: 'paternity',
    owner: '배우자',
    title: '출산휴가 1차 (10일)',
    durationText: '10일',
    durationMonths: 1,
    assignedMonth: 0,
    desc: '출산 직후 산후조리·신생아 집중 케어',
  },
  {
    id: 'paternity-2',
    type: 'paternity',
    owner: '배우자',
    title: '출산휴가 2차 (5일)',
    durationText: '5일',
    durationMonths: 1,
    assignedMonth: 1,
    desc: '조리원 퇴소 후 가정 적응기',
  },
  {
    id: 'paternity-3',
    type: 'paternity',
    owner: '배우자',
    title: '출산휴가 3차 (5일)',
    durationText: '5일',
    durationMonths: 1,
    assignedMonth: 2,
    desc: '영유아 검진 및 예방접종 동행',
  },
  {
    id: 'mom-leave-1',
    type: 'mom',
    owner: '나(주양육)',
    title: '육아휴직 1차 (6개월)',
    durationText: '6개월',
    durationMonths: 6,
    assignedMonth: 0,
    desc: '초기 애착 형성 및 집중 돌봄',
  },
  {
    id: 'mom-leave-2',
    type: 'mom',
    owner: '나(주양육)',
    title: '육아휴직 2차 (6개월)',
    durationText: '6개월',
    durationMonths: 6,
    assignedMonth: 6,
    desc: '이유식·성장 발달 케어기',
  },
  {
    id: 'mom-leave-3',
    type: 'mom',
    owner: '나(주양육)',
    title: '육아휴직 3차 (+6개월 연장)',
    durationText: '6개월(특례)',
    durationMonths: 6,
    assignedMonth: 12,
    desc: '1년 6개월 연장 특례 기간 활용',
  },
  {
    id: 'dad-leave-1',
    type: 'dad',
    owner: '배우자',
    title: '배우자 휴직 1차 (3개월)',
    durationText: '3개월',
    durationMonths: 3,
    assignedMonth: 3,
    desc: '부부 각 3개월 특례 충족을 위한 집중 돌봄',
  },
  {
    id: 'dad-leave-2',
    type: 'dad',
    owner: '배우자',
    title: '배우자 휴직 2차 (3개월)',
    durationText: '3개월',
    durationMonths: 3,
    assignedMonth: 9,
    desc: '돌 전후 적응기 맞돌봄',
  },
  {
    id: 'infertility-leave',
    type: 'infertility',
    owner: '부부 공통',
    title: '난임치료휴가 (연 6일)',
    durationText: '연 6일',
    durationMonths: 1,
    assignedMonth: 0,
    desc: '최초 2일 유급 보장 · 1일 단위 분할 가능',
  },
];

export default function App() {
  // --- 최상위 공중 모드 전환 ('parent': 1차 공중 예비·영아 부모용, 'employer': 2차 공중 사업주·HR 모드) ---
  const [audienceMode, setAudienceMode] = useState('parent');

  // --- 화면 뷰 모드 ('focus': 인터랙티브 모바일 웹, 'showcase': 3개 화면 목업 쇼케이스) ---
  const [viewMode, setViewMode] = useState('focus');
  const [step, setStep] = useState(1);

  // --- [사업주·HR 모드] 1분 지원금 vs 과태료 리스크 자가진단 상태 ---
  const [hrStep, setHrStep] = useState(1); // 1: 3클릭 진단 입력, 2: 나란히 비교 결과, 3: 원스톱 키트 & 바통터치 세미나 신청
  const [companySize, setCompanySize] = useState('under30'); // 'under30' | '30to99' | 'over100'
  const [leaveSituation, setLeaveSituation] = useState('parental_6m'); // 'parental_6m' | 'paternity_20d' | 'shortened_hours'
  const [supportPlan, setSupportPlan] = useState('both'); // 'replacement' | 'coworker' | 'both'
  const [hrCompanyName, setHrCompanyName] = useState('(주)새싹테크');
  const [hrManagerEmail, setHrManagerEmail] = useState('hr@saessak.co.kr');
  const [hrSeminarRequested, setHrSeminarRequested] = useState(false);

  // --- 1. 기본 정보 입력 상태 (요구사항 1-a ~ 1-e) ---
  const [familyType, setFamilyType] = useState('couple'); // 'couple' | 'single'
  const [parentStage, setParentStage] = useState('expecting'); // 'expecting' | 'parent' | 'infertility'
  const [hasDisabledChild, setHasDisabledChild] = useState(false);
  const [targetDate, setTargetDate] = useState('2027-03-15');
  const [babyName, setBabyName] = useState('새싹이');
  const [myAnnualSalary, setMyAnnualSalary] = useState(4900); // 만원 단위
  const [spouseAnnualSalary, setSpouseAnnualSalary] = useState(4500); // 만원 단위

  // --- 2. 달력 & 특화 기능 상태 (요구사항 2-a ~ 2-d + 일별 상세 편집) ---
  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [clinicRegion, setClinicRegion] = useState('전체');

  // 월별 <-> 일별 상세 편집 모드 상태
  const [calendarSubMode, setCalendarSubMode] = useState('month'); // 'month' | 'day'
  const [focusedMonthIdx, setFocusedMonthIdx] = useState(0); // 0 ~ 17 (2027-03 ~ 2028-08)
  const [activeBrush, setActiveBrush] = useState('mom'); // 'mom' | 'dad' | 'paternity' | 'infertility' | 'erase'
  const [rangePickMode, setRangePickMode] = useState(false); // 시작일~종료일 범위 지정 모드
  const [rangeStartKey, setRangeStartKey] = useState(null); // 'YYYY-MM-DD'

  // 일별 상세 휴가 배정 맵: { '2027-03-15': 'mom', ... }
  const [dailyAssignments, setDailyAssignments] = useState(() => {
    const initialMap = {};
    // 초기 블록(INITIAL_BLOCKS)을 기준으로 2027-03 ~ 2028-08 일별 기본 데이터 생성
    INITIAL_BLOCKS.forEach((b) => {
      for (let offset = 0; offset < b.durationMonths; offset++) {
        const mIdx = b.assignedMonth + offset;
        if (mIdx >= MONTHS_LIST.length) continue;
        const [yStr, mStr] = MONTHS_LIST[mIdx].id.split('-');
        const year = Number(yStr);
        const month = Number(mStr);
        const daysInMonth = new Date(year, month, 0).getDate();

        if (b.type === 'paternity') {
          // 배우자 출산휴가 분할 일수 반영 (10일, 5일, 5일)
          const count = b.id === 'paternity-1' ? 10 : 5;
          const startD = mIdx === 0 ? 15 : 1;
          for (let d = startD; d < Math.min(daysInMonth + 1, startD + count); d++) {
            const key = `${yStr}-${mStr}-${String(d).padStart(2, '0')}`;
            if (!initialMap[key]) initialMap[key] = 'paternity';
          }
        } else {
          const startD = mIdx === 0 ? 15 : 1;
          for (let d = startD; d <= daysInMonth; d++) {
            const key = `${yStr}-${mStr}-${String(d).padStart(2, '0')}`;
            if (!initialMap[key]) initialMap[key] = b.type;
          }
        }
      }
    });
    return initialMap;
  });

  // 2-a. 달력 공유 모달 상태
  const [showShareModal, setShowShareModal] = useState(false);
  const [allowSpouseEdit, setAllowSpouseEdit] = useState(true);

  // 2-b. D-Day 및 고지 기한 알림 설정 상태
  const [showAlarmModal, setShowAlarmModal] = useState(false);
  const [alarmSettings, setAlarmSettings] = useState({
    notice30Days: true, // 개시 30일 전 회사 고지 기한 알림
    dDayCountdown: true, // 남은 휴가/복직 일수 카운트다운 알림
    benefitMonthly: true, // 매월 육아휴직 급여 신청일 알림
  });

  // 2-d. 난임치료휴가 확대 개정안 상세 모달
  const [showInfertilityLawModal, setShowInfertilityLawModal] = useState(false);

  // --- 4. 고지서 PDF & SNS 챌린지 상태 ---
  const [outputTab, setOutputTab] = useState('sns'); // 'sns' | 'pdf'
  const [blurSensitive, setBlurSensitive] = useState(true);
  const [applicantName, setApplicantName] = useState('김서윤');
  const [companyName, setCompanyName] = useState('(주)그린포레스트');
  const [department, setDepartment] = useState('브랜드기획팀 / 매니저');
  const [snsUrl, setSnsUrl] = useState('');
  const [selectedReward, setSelectedReward] = useState('hotel');
  const [isSubmittedModal, setIsSubmittedModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const isSingleParent = familyType === 'single';

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // --- 맞춤 혜택 및 예상 수급액 자동 계산 ---
  const benefitCalc = useMemo(() => {
    const myMonthlyWage = Math.round(myAnnualSalary / 12);
    const spouseMonthlyWage = Math.round(spouseAnnualSalary / 12);
    const myMonths = isSingleParent || hasDisabledChild ? 18 : 18;
    const spouseMonths = isSingleParent ? 0 : 18;

    // 1~3개월 상한 250만원(한부모 300만원), 4~6개월 상한 200만원, 7개월 이후 상한 160만원
    const calcLeaveBenefit = (monthlyWage, months, singleBonus = false) => {
      let sum = 0;
      for (let m = 1; m <= months; m++) {
        if (m <= 3) {
          const cap = singleBonus ? 300 : 250;
          sum += Math.min(monthlyWage, cap);
        } else if (m <= 6) {
          sum += Math.min(monthlyWage, 200);
        } else {
          sum += Math.min(Math.round(monthlyWage * 0.8), 160);
        }
      }
      return sum;
    };

    const myTotal = calcLeaveBenefit(myMonthlyWage, myMonths, isSingleParent);
    const spouseTotal = isSingleParent
      ? 0
      : calcLeaveBenefit(spouseMonthlyWage, spouseMonths, false);
    // 배우자 출산휴가 20일 유급 급여 (통상임금 100%)
    const paternityPay = isSingleParent ? 0 : Math.round((spouseMonthlyWage * 20) / 30);
    const grandTotal = myTotal + spouseTotal + paternityPay;

    return {
      myMonthlyWage,
      spouseMonthlyWage,
      myMonths,
      spouseMonths,
      totalMonths: myMonths + spouseMonths,
      myTotal,
      spouseTotal,
      paternityPay,
      grandTotal,
    };
  }, [myAnnualSalary, spouseAnnualSalary, isSingleParent, hasDisabledChild]);

  // --- 현재 가구 유형에 맞게 표시할 휴가 블록 필터링 ---
  const visibleBlocks = useMemo(() => {
    return blocks.filter((b) => {
      if (isSingleParent && (b.type === 'dad' || b.type === 'paternity')) return false;
      if (parentStage !== 'infertility' && b.type === 'infertility') return false;
      return true;
    });
  }, [blocks, isSingleParent, parentStage]);

  // --- 월별 달력 블록 배지 색상 스타일 (한부모 전용 컬러 테마 반영) ---
  const getBlockStyle = (block) => {
    if (isSingleParent) {
      if (block.type === 'mom')
        return 'bg-[#E89A3E] text-[#1B3527] border-[#D48327]';
      if (block.type === 'infertility')
        return 'bg-[#1B3527] text-[#E89A3E] border-[#1B3527]';
    }
    if (block.type === 'mom')
      return 'bg-[#2C4A3E] text-[#F5F1E9] border-[#1B3527]';
    if (block.type === 'dad')
      return 'bg-[#5C7B6D] text-white border-[#466155]';
    if (block.type === 'paternity')
      return 'bg-[#E89A3E] text-[#1B3527] border-[#D48327]';
    if (block.type === 'infertility')
      return 'bg-[#1B3527] text-[#E89A3E] border-[#2C4A3E]';
    return 'bg-[#EFE9DD] text-[#1B3527] border-[#2C4A3E]/20';
  };

  // --- 일별 배정 데이터 실시간 통계 & 시작/종료일 요약 (월별 달력·알림·고지서 PDF 동기화) ---
  const dailySummary = useMemo(() => {
    const entries = Object.entries(dailyAssignments).filter(([, val]) => {
      if (!val) return false;
      if (isSingleParent && (val === 'dad' || val === 'paternity')) return false;
      if (parentStage !== 'infertility' && val === 'infertility') return false;
      return true;
    });

    entries.sort(([a], [b]) => a.localeCompare(b));

    let momDays = 0;
    let dadDays = 0;
    let paternityDays = 0;
    let infertilityDays = 0;
    const perMonthTypes = {}; // { 0: Set(['mom', 'paternity']), ... }

    entries.forEach(([dateKey, type]) => {
      if (type === 'mom') momDays += 1;
      else if (type === 'dad') dadDays += 1;
      else if (type === 'paternity') paternityDays += 1;
      else if (type === 'infertility') infertilityDays += 1;

      const ym = dateKey.slice(0, 7);
      const mIdx = MONTHS_LIST.findIndex((m) => m.id === ym);
      if (mIdx !== -1) {
        if (!perMonthTypes[mIdx]) perMonthTypes[mIdx] = new Set();
        perMonthTypes[mIdx].add(type);
      }
    });

    const firstDate = entries.length > 0 ? entries[0][0] : targetDate;
    const lastDate = entries.length > 0 ? entries[entries.length - 1][0] : targetDate;
    const totalDays = entries.length;

    // 유형별 최초 시작일~최종 종료일 계산
    const getRangeByType = (targetType) => {
      const filtered = entries.filter(([, t]) => t === targetType).map(([d]) => d);
      if (filtered.length === 0) return null;
      return {
        start: filtered[0].replace(/-/g, '.'),
        end: filtered[filtered.length - 1].replace(/-/g, '.'),
        days: filtered.length,
      };
    };

    return {
      totalDays,
      momDays,
      dadDays,
      paternityDays,
      infertilityDays,
      firstDate,
      lastDate,
      formattedRange: `${firstDate.replace(/-/g, '.')} ~ ${lastDate.replace(/-/g, '.')}`,
      perMonthTypes,
      momRange: getRangeByType('mom'),
      dadRange: getRangeByType('dad'),
      paternityRange: getRangeByType('paternity'),
      infertilityRange: getRangeByType('infertility'),
    };
  }, [dailyAssignments, isSingleParent, parentStage, targetDate]);

  // --- D-Day 및 남은 일수 계산 (일별 편집에서 변경된 실제 첫 개시일과 연동) ---
  const countdownInfo = useMemo(() => {
    const today = new Date('2026-11-19');
    const effectiveStartStr = dailySummary.firstDate || targetDate;
    const target = new Date(effectiveStartStr);
    const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    const safeDiff = isNaN(diffDays) ? 45 : diffDays;
    // 법정 고지 기한: 개시 30일 전
    const noticeDeadlineDays = safeDiff - 30;
    return {
      effectiveStartStr: effectiveStartStr.replace(/-/g, '.'),
      daysUntilStart: safeDiff,
      noticeDeadlineDays,
      dDayLabel: safeDiff >= 0 ? `D-${safeDiff}` : `D+${Math.abs(safeDiff)}`,
      noticeLabel:
        noticeDeadlineDays > 0
          ? `고지 마감 D-${noticeDeadlineDays}`
          : noticeDeadlineDays === 0
          ? '오늘 고지 마감!'
          : '상시 고지 가능',
    };
  }, [dailySummary.firstDate, targetDate]);
  // 블록 위치 이동 핸들러 (월별 배치 시 해당 월의 일별 달력에도 동기화)
  const assignBlockToMonth = (blockId, monthIdx) => {
    if (blockId === 'infertility-leave') {
      setActiveBrush('infertility');
      setCalendarSubMode('day');
      triggerToast('일별 달력에서 난임치료휴가(연 6일)를 사용할 날짜를 직접 선택해 주세요!');
      setSelectedBlockId(null);
      return;
    }
    const targetBlock = blocks.find((b) => b.id === blockId);
    let finalMonthIdx = monthIdx;

    if (targetBlock) {
      if (targetBlock.type === 'paternity' && monthIdx > 3) {
        triggerToast('배우자 출산휴가(20일)는 출산일로부터 120일(4개월) 이내에 배치해야 합니다.');
        finalMonthIdx = 3;
      } else {
        const maxStart = Math.max(0, 18 - targetBlock.durationMonths);
        finalMonthIdx = Math.min(monthIdx, maxStart);
      }

      // 월 이동 시 해당 월의 일별 배정도 함께 업데이트
      setDailyAssignments((prev) => {
        const next = { ...prev };
        // 기존 블록이 차지하던 월 초기화
        for (let offset = 0; offset < targetBlock.durationMonths; offset++) {
          const oldIdx = targetBlock.assignedMonth + offset;
          if (oldIdx < MONTHS_LIST.length) {
            const prefix = MONTHS_LIST[oldIdx].id;
            Object.keys(next).forEach((k) => {
              if (k.startsWith(prefix) && next[k] === targetBlock.type) {
                delete next[k];
              }
            });
          }
        }
        // 새 월에 일별 데이터 채우기
        for (let offset = 0; offset < targetBlock.durationMonths; offset++) {
          const newIdx = finalMonthIdx + offset;
          if (newIdx >= MONTHS_LIST.length) continue;
          const [yStr, mStr] = MONTHS_LIST[newIdx].id.split('-');
          const daysInMonth = new Date(Number(yStr), Number(mStr), 0).getDate();
          const limit = targetBlock.type === 'paternity' ? Math.min(daysInMonth, 10) : daysInMonth;
          for (let d = 1; d <= limit; d++) {
            const k = `${yStr}-${mStr}-${String(d).padStart(2, '0')}`;
            next[k] = targetBlock.type;
          }
        }
        return next;
      });
    }

    setBlocks((prev) =>
      prev.map((b) => (b.id === blockId ? { ...b, assignedMonth: finalMonthIdx } : b))
    );
    setSelectedBlockId(null);
  };

  // 일별 달력 날짜 클릭/범위 칠하기 핸들러
  const handleDayCellClick = (dateKey) => {
    // 1) 범위 지정 모드 (시작일 -> 종료일 클릭으로 연속 배정)
    if (rangePickMode) {
      if (!rangeStartKey) {
        setRangeStartKey(dateKey);
        triggerToast(`시작일(${dateKey.replace(/-/g, '.')}) 선택됨 · 종료일을 터치하세요.`);
        return;
      }
      const [startStr, endStr] =
        rangeStartKey <= dateKey ? [rangeStartKey, dateKey] : [dateKey, rangeStartKey];
      const startObj = new Date(startStr);
      const endObj = new Date(endStr);

      setDailyAssignments((prev) => {
        const next = { ...prev };
        const cursor = new Date(startObj);
        while (cursor <= endObj) {
          const y = cursor.getFullYear();
          const m = String(cursor.getMonth() + 1).padStart(2, '0');
          const d = String(cursor.getDate()).padStart(2, '0');
          const key = `${y}-${m}-${d}`;
          if (activeBrush === 'erase') {
            delete next[key];
          } else {
            next[key] = activeBrush;
          }
          cursor.setDate(cursor.getDate() + 1);
        }
        return next;
      });

      setRangeStartKey(null);
      triggerToast(`${startStr.replace(/-/g, '.')} ~ ${endStr.replace(/-/g, '.')} 구간이 반영되었습니다.`);
      return;
    }

    // 2) 단일 날짜 클릭 토글/브러시 적용
    setDailyAssignments((prev) => {
      const next = { ...prev };
      if (activeBrush === 'erase' || next[dateKey] === activeBrush) {
        delete next[dateKey];
      } else {
        next[dateKey] = activeBrush;
      }
      return next;
    });
  };

  // 현재 선택된 월(focusedMonthIdx)의 일~토 달력 셀 배열 생성
  const focusedMonthCalendar = useMemo(() => {
    const monthMeta = MONTHS_LIST[focusedMonthIdx] || MONTHS_LIST[0];
    const [yStr, mStr] = monthMeta.id.split('-');
    const year = Number(yStr);
    const month = Number(mStr);
    const firstWeekday = new Date(year, month - 1, 1).getDay(); // 0(일) ~ 6(토)
    const daysInMonth = new Date(year, month, 0).getDate();

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = `${yStr}-${mStr}-${String(d).padStart(2, '0')}`;
      cells.push({
        day: d,
        dateKey,
        weekday: (firstWeekday + d - 1) % 7,
      });
    }
    return {
      monthMeta,
      year,
      month,
      daysInMonth,
      cells,
    };
  }, [focusedMonthIdx]);

  // 일별 달력 셀 스타일 (한부모 전용 컬러 테마 반영)
  const getDayBrushBadgeStyle = (type, isSelectedStart = false) => {
    const ring = isSelectedStart ? 'ring-2 ring-[#1B3527] scale-105' : '';
    if (!type) {
      return `bg-[#F5F1E9] text-[#1B3527] border-[#EFE9DD] hover:border-[#5C7B6D]/50 ${ring}`;
    }
    if (isSingleParent) {
      if (type === 'mom')
        return `bg-[#E89A3E] text-[#1B3527] border-[#D48327] font-black shadow-2xs ${ring}`;
      if (type === 'infertility')
        return `bg-[#1B3527] text-[#E89A3E] border-[#1B3527] font-black shadow-2xs ${ring}`;
    }
    if (type === 'mom')
      return `bg-[#2C4A3E] text-[#F5F1E9] border-[#1B3527] font-black shadow-2xs ${ring}`;
    if (type === 'dad')
      return `bg-[#5C7B6D] text-white border-[#466155] font-black shadow-2xs ${ring}`;
    if (type === 'paternity')
      return `bg-[#E89A3E] text-[#1B3527] border-[#D48327] font-black shadow-2xs ${ring}`;
    if (type === 'infertility')
      return `bg-[#1B3527] text-[#E89A3E] border-[#2C4A3E] font-black shadow-2xs ${ring}`;
    return `bg-[#F5F1E9] text-[#1B3527] ${ring}`;
  };

  const handleCopyLink = (text, msg) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    triggerToast(msg);
  };

  const filteredClinics = useMemo(() => {
    if (clinicRegion === '전체') return INFERTILITY_CLINICS;
    return INFERTILITY_CLINICS.filter((c) => c.region.includes(clinicRegion));
  }, [clinicRegion]);

  // --- [사업주·HR 모드] 3클릭 기반 '안 지키면 잃는 돈' vs '지키면 받는 돈' 실시간 산출 ---
  const hrDiagnosis = useMemo(() => {
    const isPrioritySupport = companySize === 'under30' || companySize === '30to99';
    const leaveMonths = leaveSituation === 'paternity_20d' ? 1 : 6;

    // 1. 안 지키면 잃는 돈: 고지제 위반 과태료 (남녀고용평등법 위반 최대 500만 원) + 채용·평판 리스크
    const fineAmount = 500; // 고지제 거부/미이행·불리한 처우 등 법정 과태료 최대 500만 원
    const turnoverCost =
      leaveSituation === 'paternity_20d'
        ? 450
        : companySize === 'under30'
        ? 1200
        : 1800; // 핵심 인력 이탈 시 신규 채용·온보딩 손실 추산
    const totalLossRisk = fineAmount + turnoverCost;

    // 2. 지키면 받는 돈: 대체인력 지원금 + 동료 업무분담 지원금 + 세제·재정 지원 예상 총액
    // 우선지원대상기업(중소기업) 기준: 대체인력 지원금 월 최대 120만 원, 동료 업무분담 지원금 월 최대 20만 원
    const monthlyReplacement = isPrioritySupport ? 120 : 30;
    const monthlyCoworker = isPrioritySupport ? 20 : 0;

    const replacementGrant =
      supportPlan === 'replacement' || supportPlan === 'both'
        ? monthlyReplacement * leaveMonths
        : 0;
    const coworkerGrant =
      supportPlan === 'coworker' || supportPlan === 'both'
        ? monthlyCoworker * leaveMonths
        : 0;
    // 인건비 세액공제 및 고용안정 장려금·지자체 추가 지원 추산
    const taxAndFiscalSupport = isPrioritySupport
      ? leaveSituation === 'paternity_20d'
        ? 80
        : 240
      : 100;

    const totalGainBenefit = replacementGrant + coworkerGrant + taxAndFiscalSupport;
    const netSwing = totalLossRisk + totalGainBenefit;

    return {
      isPrioritySupport,
      leaveMonths,
      fineAmount,
      turnoverCost,
      totalLossRisk,
      replacementGrant,
      coworkerGrant,
      taxAndFiscalSupport,
      totalGainBenefit,
      netSwing,
    };
  }, [companySize, leaveSituation, supportPlan]);

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#1B3527] font-sans selection:bg-[#E89A3E]/30 selection:text-[#1B3527]">
      {/* 상단 캠페인 & 공중 모드(예비·영아 부모 vs 사업주·HR) 전환 헤더바 */}
      <div className="bg-[#1B3527] text-[#F5F1E9] text-xs py-2.5 px-4 border-b border-[#2C4A3E]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E89A3E] text-[#1B3527] font-extrabold text-[11px]">
              #쓰는_휴가_크는_가정
            </span>
            <span className="text-[#F5F1E9]/90 font-medium hidden md:inline">
              {audienceMode === 'parent'
                ? '허락받는 청구 대신 당당한 고지로 · 마미톡·베이비빌리 제휴 모바일 웹'
                : '커피차 컵홀더·사내 광고 QR 연동 · 기업 인사담당자 1분 자가진단'}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* 1차 공중(예비·영아 부모) <-> 2차 공중(사업주·HR 모드) 핵심 탭 */}
            <div className="bg-[#12241A] p-1 rounded-full flex items-center border border-[#5C7B6D]/40">
              <button
                type="button"
                onClick={() => setAudienceMode('parent')}
                className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all flex items-center gap-1 ${
                  audienceMode === 'parent'
                    ? 'bg-[#FAF7F2] text-[#1B3527] shadow-xs'
                    : 'text-[#F5F1E9]/75 hover:text-white'
                }`}
              >
                <Baby className="w-3.5 h-3.5 text-[#2C4A3E]" />
                <span>예비·영아 부모 모드</span>
              </button>
              <button
                type="button"
                onClick={() => setAudienceMode('employer')}
                className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-all flex items-center gap-1 ${
                  audienceMode === 'employer'
                    ? 'bg-[#E89A3E] text-[#1B3527] shadow-xs'
                    : 'text-[#F5F1E9]/75 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>사업주·HR 모드</span>
              </button>
            </div>

            {audienceMode === 'parent' && (
              <button
                onClick={() => setViewMode(viewMode === 'focus' ? 'showcase' : 'focus')}
                className="px-3 py-1 rounded-full bg-[#2C4A3E] hover:bg-[#5C7B6D] text-[#F5F1E9] font-bold text-[11px] border border-[#5C7B6D]/50 transition-all flex items-center gap-1.5"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#E89A3E]" />
                <span>
                  {viewMode === 'focus'
                    ? '3개 화면 목업 뷰'
                    : '인터랙티브 앱 모드'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 토스트 알림 */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-[#1B3527] text-[#F5F1E9] px-5 py-3 rounded-full shadow-2xl border border-[#5C7B6D] flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#E89A3E] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ================= AUDIENCE MODE 2: [사업주·HR] 1분 지원금 vs 과태료 리스크 자가진단 ================= */}
      {audienceMode === 'employer' ? (
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-5 py-4 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 좌측: 모바일 QR 진입 화면 (커피차 컵홀더·사내 광고 QR 스캔 시 열리는 1분 자가진단 모바일 웹) */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center w-full">
            {/* 상단 3단계 진단 탭 */}
            <div className="w-full max-w-[460px] mb-3 bg-[#FAF7F2] rounded-full p-1.5 shadow-sm border border-[#2C4A3E]/15 grid grid-cols-3 gap-1 text-xs">
              {[
                { num: 1, label: '1. 3클릭 조건 선택' },
                { num: 2, label: '2. 손익 나란히 비교' },
                { num: 3, label: '3. 서식키트·세미나' },
              ].map((item) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setHrStep(item.num)}
                  className={`py-2 px-2 rounded-full font-extrabold transition-all ${
                    hrStep === item.num
                      ? 'bg-[#2C4A3E] text-[#F5F1E9] shadow-xs'
                      : 'text-[#5C7B6D] hover:text-[#1B3527]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* 모바일 디바이스 프레임 */}
            <div className="w-full max-w-[460px] bg-[#EFE9DD] rounded-[42px] shadow-[0_28px_60px_-15px_rgba(27,53,39,0.25)] border-[7px] border-[#FAF7F2] overflow-hidden flex flex-col min-h-[780px] relative">
              {/* 상단 상태바 */}
              <div className="px-6 pt-3 pb-1 flex items-center justify-between text-[11px] font-bold text-[#1B3527]">
                <span>9:41</span>
                <div className="w-20 h-4 bg-[#1B3527] rounded-full" />
                <span className="text-[#2C4A3E]">QR · HR 진단</span>
              </div>

              {/* 앱 헤더 */}
              <header className="px-5 pt-2 pb-3 flex items-center justify-between border-b border-[#2C4A3E]/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#1B3527] shadow-xs flex items-center justify-center">
                    <HouseSproutLogo className="w-7 h-7" />
                  </div>
                  <div>
                    <h1 className="text-base font-black text-[#1B3527] tracking-tight">
                      사업주·HR 1분 자가진단
                    </h1>
                    <p className="text-[11px] text-[#5C7B6D] font-semibold">
                      지원금 혜택 vs 고지제 과태료 리스크
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#E89A3E] text-[#1B3527]">
                  3클릭 완료
                </span>
              </header>

              {/* 모바일 본문 영역 */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {/* HR STEP 1: 3번의 클릭으로 끝나는 기업 조건 입력 */}
                {hrStep === 1 && (
                  <div className="space-y-4">
                    {/* 클릭 1: 기업 규모 */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#1B3527]">
                          클릭 ① 우리 기업 규모는 어떻게 되나요?
                        </span>
                        <span className="text-[10px] font-extrabold text-[#2C4A3E] bg-[#EFE9DD] px-2 py-0.5 rounded-full">
                          우선지원대상 판별
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'under30', title: '30인 미만', sub: '중소·스타트업' },
                          { id: '30to99', title: '30~99인', sub: '우선지원대상' },
                          { id: 'over100', title: '100인 이상', sub: '중견·대기업' },
                        ].map((opt) => {
                          const active = companySize === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setCompanySize(opt.id)}
                              className={`p-2.5 rounded-2xl border text-left transition-all ${
                                active
                                  ? 'bg-[#2C4A3E] text-[#F5F1E9] border-[#2C4A3E] shadow-xs'
                                  : 'bg-[#F5F1E9] text-[#1B3527] border-[#EFE9DD]'
                              }`}
                            >
                              <span className="text-xs font-black block">{opt.title}</span>
                              <span
                                className={`text-[9px] block mt-0.5 ${
                                  active ? 'text-[#E89A3E] font-bold' : 'text-[#5C7B6D]'
                                }`}
                              >
                                {opt.sub}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 클릭 2: 직원 휴직·휴가 상황 */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-2.5">
                      <span className="text-xs font-black text-[#1B3527] block">
                        클릭 ② 현재 발생한(예정된) 직원 휴직 상황은?
                      </span>
                      <div className="space-y-2">
                        {[
                          {
                            id: 'parental_6m',
                            title: '육아휴직 6개월 이상 고지 접수',
                            desc: '출산·육아휴직 통합 고지 또는 1년 6개월 연장 사용',
                          },
                          {
                            id: 'paternity_20d',
                            title: '배우자 출산휴가 20일 (3회 분할) 고지',
                            desc: '기존 청구에서 당당한 고지제로 전환된 의무 휴가',
                          },
                          {
                            id: 'shortened_hours',
                            title: '육아기 근로시간 단축 (주 15~35시간)',
                            desc: '퇴사 대신 단축근무로 핵심 인력 유지 희망',
                          },
                        ].map((item) => {
                          const active = leaveSituation === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setLeaveSituation(item.id)}
                              className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                                active
                                  ? 'bg-[#1B3527] text-[#F5F1E9] border-[#1B3527]'
                                  : 'bg-[#F5F1E9] text-[#1B3527] border-[#EFE9DD]'
                              }`}
                            >
                              <div>
                                <span className="text-xs font-extrabold block">{item.title}</span>
                                <span
                                  className={`text-[10px] block mt-0.5 ${
                                    active ? 'text-[#E89A3E]' : 'text-[#5C7B6D]'
                                  }`}
                                >
                                  {item.desc}
                                </span>
                              </div>
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  active ? 'text-[#E89A3E]' : 'text-[#5C7B6D]/30'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 클릭 3: 인력 공백 대응 방식 */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-2.5">
                      <span className="text-xs font-black text-[#1B3527] block">
                        클릭 ③ 휴직 기간 중 업무 공백 대응 방식은?
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'both', title: '대체인력+분담', sub: '최대 지원금 조합' },
                          { id: 'replacement', title: '대체인력 채용', sub: '월 최대 120만' },
                          { id: 'coworker', title: '동료 업무분담', sub: '월 최대 20만' },
                        ].map((plan) => {
                          const active = supportPlan === plan.id;
                          return (
                            <button
                              key={plan.id}
                              type="button"
                              onClick={() => setSupportPlan(plan.id)}
                              className={`p-2.5 rounded-2xl border text-left transition-all ${
                                active
                                  ? 'bg-[#E89A3E] text-[#1B3527] border-[#D48327] shadow-xs'
                                  : 'bg-[#F5F1E9] text-[#1B3527] border-[#EFE9DD]'
                              }`}
                            >
                              <span className="text-[11px] font-black block">{plan.title}</span>
                              <span className="text-[9px] font-bold opacity-80 block mt-0.5">
                                {plan.sub}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setHrStep(2)}
                      className="w-full py-3.5 px-5 rounded-full bg-[#2C4A3E] hover:bg-[#1B3527] text-[#F5F1E9] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <span>1분 진단 결과 (지원금 vs 과태료) 보기</span>
                      <ArrowRight className="w-4 h-4 text-[#E89A3E]" />
                    </button>
                  </div>
                )}

                {/* HR STEP 2: 안 지키면 잃는 돈 vs 지키면 받는 돈 나란히 비교 */}
                {hrStep === 2 && (
                  <div className="space-y-4">
                    {/* 나란히 비교 카드 (Side-by-Side Comparison) */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* 왼쪽: 안 지키면 잃는 돈 */}
                      <div className="rounded-[24px] bg-[#FAF7F2] border-2 border-[#D97724]/40 p-3.5 space-y-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D97724]/15 text-[#B45309] text-[10px] font-black">
                          <AlertTriangle className="w-3 h-3" />
                          안 지키면 잃는 돈
                        </span>
                        <div>
                          <span className="text-lg font-black text-[#B45309] block">
                            -{hrDiagnosis.totalLossRisk.toLocaleString()}만 원
                          </span>
                          <span className="text-[10px] text-[#5C7B6D] font-bold">
                            법정 과태료 + 이탈 손실
                          </span>
                        </div>
                        <div className="pt-2 border-t border-[#EFE9DD] space-y-1 text-[10px]">
                          <div className="flex justify-between">
                            <span className="text-[#5C7B6D]">고지제 과태료</span>
                            <strong className="text-[#B45309]">최대 {hrDiagnosis.fineAmount}만</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5C7B6D]">채용·평판 리스크</span>
                            <strong className="text-[#1B3527]">약 {hrDiagnosis.turnoverCost}만</strong>
                          </div>
                        </div>
                      </div>

                      {/* 오른쪽: 지키면 받는 돈 */}
                      <div className="rounded-[24px] bg-[#1B3527] text-[#F5F1E9] border-2 border-[#2C4A3E] p-3.5 space-y-2 shadow-md">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E89A3E] text-[#1B3527] text-[10px] font-black">
                          <TrendingUp className="w-3 h-3" />
                          지키면 받는 돈
                        </span>
                        <div>
                          <span className="text-lg font-black text-[#E89A3E] block">
                            +{hrDiagnosis.totalGainBenefit.toLocaleString()}만 원
                          </span>
                          <span className="text-[10px] text-[#F5F1E9]/75 font-bold">
                            정부 지원금 + 세제 혜택
                          </span>
                        </div>
                        <div className="pt-2 border-t border-[#2C4A3E] space-y-1 text-[10px]">
                          <div className="flex justify-between">
                            <span className="text-[#F5F1E9]/75">대체인력 지원</span>
                            <strong className="text-white">{hrDiagnosis.replacementGrant}만</strong>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#F5F1E9]/75">업무분담·세제</span>
                            <strong className="text-[#E89A3E]">
                              {hrDiagnosis.coworkerGrant + hrDiagnosis.taxAndFiscalSupport}만
                            </strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 순이익 격차 하이라이트 바 */}
                    <div className="p-4 rounded-[24px] bg-[#FAF7F2] border border-[#2C4A3E]/15 text-center space-y-1">
                      <span className="text-[11px] font-extrabold text-[#5C7B6D]">
                        제도 준수 시 기업이 확보하는 실질 재무 효과
                      </span>
                      <div className="text-xl font-black text-[#2C4A3E]">
                        총 {hrDiagnosis.netSwing.toLocaleString()}만 원 손익 차이 발생
                      </div>
                      <p className="text-[10px] text-[#5C7B6D]">
                        고지제 이행만으로 과태료 500만 원을 예방하고 대체인력·업무분담 지원금을 전액 수령할 수 있습니다.
                      </p>
                    </div>

                    {/* 세부 항목 내역서 */}
                    <div className="bg-[#FAF7F2] rounded-[24px] p-4 border border-[#2C4A3E]/10 space-y-2 text-xs">
                      <span className="font-black text-[#1B3527] block">
                        지키면 받는 돈 상세 산출 내역 ({hrDiagnosis.leaveMonths}개월 기준)
                      </span>
                      <div className="flex justify-between py-1 border-b border-[#EFE9DD]">
                        <span className="text-[#5C7B6D]">① 대체인력 채용 지원금</span>
                        <span className="font-extrabold text-[#2C4A3E]">
                          +{hrDiagnosis.replacementGrant.toLocaleString()}만 원
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#EFE9DD]">
                        <span className="text-[#5C7B6D]">② 동료 업무분담 지원금</span>
                        <span className="font-extrabold text-[#2C4A3E]">
                          +{hrDiagnosis.coworkerGrant.toLocaleString()}만 원
                        </span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-[#5C7B6D]">③ 인건비 세액공제·재정 지원</span>
                        <span className="font-extrabold text-[#2C4A3E]">
                          +{hrDiagnosis.taxAndFiscalSupport.toLocaleString()}만 원
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setHrStep(1)}
                        className="px-4 py-3.5 rounded-full bg-[#FAF7F2] border border-[#2C4A3E]/15 text-[#1B3527] font-bold text-xs"
                      >
                        조건 수정
                      </button>
                      <button
                        type="button"
                        onClick={() => setHrStep(3)}
                        className="flex-1 py-3.5 px-4 rounded-full bg-[#E89A3E] hover:bg-[#D98829] text-[#1B3527] font-black text-xs shadow-md flex items-center justify-center gap-1.5"
                      >
                        <span>지원금 서식 키트(PDF) & 세미나 받기</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* HR STEP 3: 참여 보상 — 지원금 원스톱 신청 서식 키트(PDF) + 바통터치 사내 세미나 우선권 */}
                {hrStep === 3 && (
                  <div className="space-y-4">
                    {/* 보상 1: 지원금 원스톱 신청 서식 키트 (PDF) 즉시 발급 */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 border-2 border-[#2C4A3E] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#2C4A3E] text-[#F5F1E9] text-[10px] font-black">
                          참여 보상 01 · 즉시 발급
                        </span>
                        <FileCheck2 className="w-4 h-4 text-[#2C4A3E]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-[#1B3527]">
                          지원금 원스톱 신청 서식 키트 (PDF)
                        </h4>
                        <p className="text-[11px] text-[#5C7B6D] mt-0.5 leading-relaxed">
                          고용24 대체인력 지원금 신청서, 동료 업무분담 지정서, 개정 고지제 표준 확인서 3종이 기업 규모에 맞춰 자동 작성되었습니다.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          triggerToast(
                            `[${hrCompanyName}] 지원금 원스톱 신청 서식 키트(3종 통합).pdf가 즉시 발급되었습니다!`
                          )
                        }
                        className="w-full py-3 rounded-full bg-[#2C4A3E] hover:bg-[#1B3527] text-[#F5F1E9] font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Download className="w-4 h-4 text-[#E89A3E]" />
                        <span>지원금 원스톱 신청 서식 키트(PDF) 다운로드</span>
                      </button>
                    </div>

                    {/* 보상 2: 바통터치 사내 세미나 무료 파견 우선권 */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setHrSeminarRequested(true);
                        triggerToast(
                          `[${hrCompanyName}] ‘바통터치 사내 세미나’ 무료 파견 우선권이 등록되었습니다!`
                        );
                      }}
                      className="bg-[#FAF7F2] rounded-[26px] p-4 border border-[#2C4A3E]/15 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E89A3E] text-[#1B3527] text-[10px] font-black">
                          참여 보상 02 · 우선권 부여
                        </span>
                        <Presentation className="w-4 h-4 text-[#E89A3E]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-[#1B3527]">
                          ‘바통터치 사내 세미나’ 무료 파견 우선권
                        </h4>
                        <p className="text-[11px] text-[#5C7B6D] mt-0.5 leading-relaxed">
                          노무사·육아 코치가 직접 방문해 부서장·동료 간 인수인계(바통터치) 노하우와 지원금 실무를 교육해 드립니다.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <input
                          type="text"
                          required
                          value={hrCompanyName}
                          onChange={(e) => setHrCompanyName(e.target.value)}
                          placeholder="기업명 입력"
                          className="w-full px-3 py-2 rounded-xl bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs font-extrabold"
                        />
                        <input
                          type="email"
                          required
                          value={hrManagerEmail}
                          onChange={(e) => setHrManagerEmail(e.target.value)}
                          placeholder="인사담당자 이메일 주소"
                          className="w-full px-3 py-2 rounded-xl bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs font-bold"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 rounded-full bg-[#E89A3E] hover:bg-[#D98829] text-[#1B3527] font-black text-xs shadow-sm"
                      >
                        {hrSeminarRequested
                          ? '✓ 바통터치 사내 세미나 우선권 발급 완료'
                          : '바통터치 사내 세미나 무료 파견 우선권 신청'}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* 하단 네비게이션 바 */}
              <nav className="bg-[#FAF7F2] border-t border-[#2C4A3E]/10 px-4 py-2.5 grid grid-cols-3 gap-1 text-[11px] font-extrabold">
                {[
                  { num: 1, label: '3클릭 진단', icon: Sliders },
                  { num: 2, label: '지원금·과태료', icon: Scale },
                  { num: 3, label: '원스톱 보상', icon: Gift },
                ].map((nav) => {
                  const Icon = nav.icon;
                  const active = hrStep === nav.num;
                  return (
                    <button
                      key={nav.num}
                      type="button"
                      onClick={() => setHrStep(nav.num)}
                      className={`flex flex-col items-center py-1 rounded-2xl transition-all ${
                        active
                          ? 'text-[#2C4A3E] bg-[#2C4A3E]/10'
                          : 'text-[#5C7B6D]'
                      }`}
                    >
                      <Icon className="w-4 h-4 mb-0.5" />
                      <span>{nav.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* 우측: 사업주·HR 라이브 손익 비교 리포트 & 보상 에셋 보드 */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6">
            {/* 상단 타이틀 및 에셋 연계 소개 */}
            <div className="bg-[#FAF7F2] rounded-[32px] p-6 shadow-xs border border-[#2C4A3E]/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <HouseSproutLogo className="w-8 h-8" />
                  <span className="text-xs font-extrabold text-[#1B3527] bg-[#E89A3E]/25 px-3 py-1 rounded-full">
                    [사업주·HR] 웹앱 확장 · 커피차 컵홀더·사내 광고 QR 연동
                  </span>
                </div>
                <span className="text-xs font-bold text-[#2C4A3E]">
                  {hrDiagnosis.isPrioritySupport ? '우선지원대상기업(중소기업) 기준' : '대규모 기업 기준'}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#1B3527] leading-snug">
                “직원의 육아휴직 고지, 기업엔 부담이 아니라
                <br />
                최대 +{hrDiagnosis.totalGainBenefit.toLocaleString()}만 원의 정부 지원금 기회입니다.”
              </h2>

              {/* 나란히 비교 대형 대시보드 카드 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* 좌측: 안 지키면 잃는 돈 */}
                <div className="p-5 rounded-[26px] bg-[#F5F1E9] border-2 border-[#D97724]/35 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#D97724]/15 text-[#B45309] text-xs font-black">
                      안 지키면 잃는 돈
                    </span>
                    <AlertTriangle className="w-5 h-5 text-[#B45309]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#B45309]">
                    -{hrDiagnosis.totalLossRisk.toLocaleString()}만 원
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#1B3527]">
                    <li className="flex items-center justify-between">
                      <span className="text-[#5C7B6D]">• 고지제 위반 법정 과태료</span>
                      <strong>최대 {hrDiagnosis.fineAmount}만 원</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-[#5C7B6D]">• 인력 이탈 시 재채용·평판 손실</span>
                      <strong>약 {hrDiagnosis.turnoverCost.toLocaleString()}만 원</strong>
                    </li>
                  </ul>
                </div>

                {/* 우측: 지키면 받는 돈 */}
                <div className="p-5 rounded-[26px] bg-[#1B3527] text-[#F5F1E9] space-y-3 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#E89A3E] text-[#1B3527] text-xs font-black">
                      지키면 받는 돈
                    </span>
                    <BadgeDollarSign className="w-5 h-5 text-[#E89A3E]" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#E89A3E]">
                    +{hrDiagnosis.totalGainBenefit.toLocaleString()}만 원
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex items-center justify-between">
                      <span className="text-[#F5F1E9]/75">• 대체인력 채용 지원금</span>
                      <strong>+{hrDiagnosis.replacementGrant.toLocaleString()}만 원</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-[#F5F1E9]/75">• 동료 업무분담 지원금</span>
                      <strong>+{hrDiagnosis.coworkerGrant.toLocaleString()}만 원</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-[#F5F1E9]/75">• 세제·재정 지원 예상 총액</span>
                      <strong className="text-[#E89A3E]">
                        +{hrDiagnosis.taxAndFiscalSupport.toLocaleString()}만 원
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 참여 보상 안내 카드 2종 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FAF7F2] rounded-[28px] p-5 border border-[#2C4A3E]/10 space-y-2.5">
                <span className="text-[11px] font-black text-[#2C4A3E] bg-[#EFE9DD] px-2.5 py-1 rounded-full inline-block">
                  보상 01 · 원스톱 행정 지원
                </span>
                <h3 className="text-base font-black text-[#1B3527]">
                  지원금 원스톱 신청 서식 키트 (PDF)
                </h3>
                <p className="text-xs text-[#5C7B6D] leading-relaxed">
                  복잡한 고용노동부 서식을 일일이 찾을 필요 없이, 진단 결과에 맞춘 대체인력·업무분담 지원금 신청 키트를 즉시 다운로드합니다.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHrStep(3);
                    triggerToast('지원금 원스톱 신청 서식 키트(PDF) 발급 화면으로 이동했습니다.');
                  }}
                  className="px-4 py-2 rounded-full bg-[#2C4A3E] text-[#F5F1E9] text-xs font-extrabold"
                >
                  서식 키트 즉시 발급받기
                </button>
              </div>

              <div className="bg-[#FAF7F2] rounded-[28px] p-5 border border-[#2C4A3E]/10 space-y-2.5">
                <span className="text-[11px] font-black text-[#1B3527] bg-[#E89A3E]/30 px-2.5 py-1 rounded-full inline-block">
                  보상 02 · 조직문화 바통터치
                </span>
                <h3 className="text-base font-black text-[#1B3527]">
                  ‘바통터치 사내 세미나’ 무료 파견 우선권
                </h3>
                <p className="text-xs text-[#5C7B6D] leading-relaxed">
                  1분 진단을 완료한 기업에는 휴직자와 팀 동료가 매끄럽게 업무를 인수인계할 수 있도록 전문 강사진 파견 우선권을 드립니다.
                </p>
                <button
                  type="button"
                  onClick={() => setHrStep(3)}
                  className="px-4 py-2 rounded-full bg-[#E89A3E] text-[#1B3527] text-xs font-extrabold"
                >
                  사내 세미나 우선권 신청하기
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : viewMode === 'showcase' ? (
        /* ================= VIEW MODE 2: 첫 번째 레퍼런스 이미지 스타일의 3-Screen 목업 쇼케이스 ================= */
        <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#2C4A3E]/15 shadow-xs">
              <HouseSproutLogo className="w-5 h-5" />
              <span className="text-xs font-extrabold text-[#2C4A3E]">
                우리 가족 첫 돌봄 달력 · Tactile 3-Step Flow
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1B3527] tracking-tight">
              당당한 고지를 위한 3단계 돌봄 설계
            </h1>
            <p className="text-xs sm:text-sm text-[#5C7B6D] font-medium">
              각 화면 카드를 클릭하면 해당 단계의 상세 인터랙션 모드로 바로 이동합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center">
            {/* Screen 1: Couple/Single 토글 + 연봉 슬라이더 */}
            <div
              onClick={() => {
                setStep(1);
                setViewMode('focus');
              }}
              className="w-[310px] h-[610px] rounded-[42px] bg-[#EFE9DD] p-5 shadow-[0_24px_48px_-12px_rgba(27,53,39,0.18)] border-[6px] border-[#FAF7F2] flex flex-col justify-between cursor-pointer hover:-translate-y-1.5 transition-all"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-[#1B3527]/70 px-2">
                <span>9:41</span>
                <span>STEP 01</span>
              </div>

              <div className="flex flex-col items-center text-center space-y-5 my-auto">
                {/* 3D 페이퍼 캘린더 아이콘 카드 */}
                <div className="w-28 h-28 rounded-[28px] bg-[#E5DEC9] shadow-inner flex items-center justify-center relative">
                  <div className="w-16 h-16 rounded-2xl bg-[#FAF7F2] shadow-md flex flex-col overflow-hidden border border-[#2C4A3E]/10">
                    <div className="h-4 bg-[#2C4A3E]" />
                    <div className="flex-1 bg-gradient-to-br from-[#E89A3E] to-[#D97724] m-1.5 rounded-lg shadow-xs" />
                  </div>
                </div>

                {/* Couple vs Single Pill Toggle */}
                <div className="w-full bg-[#FAF7F2] p-1.5 rounded-full shadow-xs border border-[#2C4A3E]/10 grid grid-cols-2 gap-1">
                  <div
                    className={`py-2 rounded-full text-xs font-extrabold text-center transition-all ${
                      !isSingleParent
                        ? 'bg-[#2C4A3E] text-[#F5F1E9] shadow-xs'
                        : 'text-[#5C7B6D]'
                    }`}
                  >
                    부부 함께 (Couple)
                  </div>
                  <div
                    className={`py-2 rounded-full text-xs font-extrabold text-center transition-all ${
                      isSingleParent
                        ? 'bg-[#E89A3E] text-[#1B3527] shadow-xs'
                        : 'text-[#5C7B6D]'
                    }`}
                  >
                    한부모 (Single)
                  </div>
                </div>

                {/* Your Salary Slider */}
                <div className="w-full space-y-2 px-2">
                  <div className="flex justify-between text-xs font-bold text-[#1B3527]">
                    <span>나의 연봉 (세전)</span>
                    <span className="text-[#2C4A3E]">{myAnnualSalary.toLocaleString()}만 원</span>
                  </div>
                  <div className="w-full h-2 bg-[#DED6C6] rounded-full relative flex items-center">
                    <div
                      className="h-2 bg-[#E89A3E] rounded-full"
                      style={{ width: `${((myAnnualSalary - 2400) / 7600) * 100}%` }}
                    />
                    <div className="w-5 h-5 rounded-full bg-[#E89A3E] border-4 border-[#FAF7F2] shadow-md -ml-2.5" />
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="inline-block px-4 py-2 rounded-full bg-[#2C4A3E] text-[#F5F1E9] text-xs font-bold">
                  1단계 정보 입력하기 →
                </span>
              </div>
            </div>

            {/* Screen 2: 18 Months 플로팅 원형 뱃지 & 달력 그리드 */}
            <div
              onClick={() => {
                setStep(2);
                setViewMode('focus');
              }}
              className="w-[310px] h-[610px] rounded-[42px] bg-[#EFE9DD] p-5 shadow-[0_24px_48px_-12px_rgba(27,53,39,0.22)] border-[6px] border-[#FAF7F2] flex flex-col justify-between cursor-pointer hover:-translate-y-1.5 transition-all relative"
            >
              <div className="flex items-center justify-between text-xs font-extrabold text-[#1B3527] px-2">
                <span>‹</span>
                <span>2027 - 2028 돌봄 달력</span>
                <span>⋮</span>
              </div>

              {/* 플로팅 원형 18 Months 뱃지 (첫 번째 이미지 중앙 원형 포인트 반영) */}
              <div className="relative my-auto py-4">
                <div
                  className={`w-24 h-24 rounded-full mx-auto mb-4 shadow-xl border-4 border-[#FAF7F2] flex flex-col items-center justify-center text-center ${
                    isSingleParent
                      ? 'bg-[#E89A3E] text-[#1B3527]'
                      : 'bg-[#2C4A3E] text-[#F5F1E9]'
                  }`}
                >
                  <span className="text-xl font-black leading-none">
                    {benefitCalc.myMonths}
                  </span>
                  <span className="text-[11px] font-bold mt-0.5">Months</span>
                  <span className="text-[9px] opacity-85 mt-0.5">
                    {countdownInfo.dDayLabel}
                  </span>
                </div>

                {/* 미니 달력 셀 그리드 */}
                <div className="grid grid-cols-6 gap-1.5 px-1">
                  {MONTHS_LIST.map((m, idx) => {
                    const isHighlighted = idx < 6;
                    const isSecond = idx >= 6 && idx < 12;
                    return (
                      <div
                        key={m.id}
                        className={`h-9 rounded-xl flex items-center justify-center text-[10px] font-extrabold shadow-2xs ${
                          isSingleParent
                            ? isHighlighted
                              ? 'bg-[#E89A3E] text-[#1B3527]'
                              : isSecond
                              ? 'bg-[#D97724] text-white'
                              : 'bg-[#FAF7F2] text-[#1B3527]/60'
                            : isHighlighted
                            ? 'bg-[#2C4A3E] text-[#F5F1E9]'
                            : isSecond
                            ? 'bg-[#5C7B6D] text-white'
                            : 'bg-[#FAF7F2] text-[#1B3527]/60'
                        }`}
                      >
                        M{idx + 1}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="text-center">
                <span className="inline-block px-4 py-2 rounded-full bg-[#E89A3E] text-[#1B3527] text-xs font-extrabold">
                  2단계 달력·공유 열기 →
                </span>
              </div>
            </div>

            {/* Screen 3: 블러 요약 카드 & 하단 트윈 원형 버튼 (다운로드 / 인스타그램) */}
            <div
              onClick={() => {
                setStep(3);
                setViewMode('focus');
              }}
              className="w-[310px] h-[610px] rounded-[42px] bg-[#EFE9DD] p-5 shadow-[0_24px_48px_-12px_rgba(27,53,39,0.18)] border-[6px] border-[#FAF7F2] flex flex-col justify-between cursor-pointer hover:-translate-y-1.5 transition-all"
            >
              <div className="flex items-center justify-between text-xs font-extrabold text-[#1B3527] px-2">
                <span>‹</span>
                <span>고지서 · SNS 인증</span>
                <span>•••</span>
              </div>

              {/* 요약 카드 (첫 번째 이미지 우측 화면 스타일) */}
              <div className="bg-[#FAF7F2] rounded-[28px] p-5 shadow-sm border border-[#2C4A3E]/10 space-y-4 my-auto">
                <div className="h-10 rounded-2xl bg-[#EFE9DD] flex items-center justify-center px-3">
                  <span className="text-xs font-black text-[#2C4A3E] blur-[3px] select-none">
                    총 수급액 {benefitCalc.grandTotal.toLocaleString()}만 원
                  </span>
                </div>

                <div className="bg-[#F5F1E9] rounded-2xl p-3.5 space-y-1.5">
                  <div className="text-xs font-black text-[#1B3527]">Summary</div>
                  <p className="text-[11px] text-[#5C7B6D] leading-relaxed">
                    {babyName}네 첫 돌봄 달력 ({benefitCalc.totalMonths}개월 확보) 고지서 및 #쓰는_휴가_크는_가정 인증 카드가 준비되었습니다.
                  </p>
                </div>

                <div className="flex justify-center gap-1.5 pt-1">
                  <span className="w-2 h-2 rounded-full bg-[#2C4A3E]" />
                  <span className="w-2 h-2 rounded-full bg-[#5C7B6D]/40" />
                  <span className="w-2 h-2 rounded-full bg-[#5C7B6D]/40" />
                </div>
              </div>

              {/* 하단 트윈 라운드 버튼 (고지서 다운로드 / 인스타 공유) */}
              <div className="grid grid-cols-2 gap-3 px-2">
                <div className="h-12 rounded-2xl bg-[#FAF7F2] border border-[#2C4A3E]/15 shadow-xs flex items-center justify-center text-[#2C4A3E]">
                  <Download className="w-5 h-5" />
                </div>
                <div className="h-12 rounded-2xl bg-[#FAF7F2] border border-[#E89A3E]/40 shadow-xs flex items-center justify-center text-[#E89A3E]">
                  <Instagram className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= VIEW MODE 1: 인터랙티브 모바일 웹 스튜디오 ================= */
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-5 py-4 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* 좌측: 모바일 디바이스 프레임 (Canvas 영역에서 가독성을 높인 반응형 폭) */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center w-full">
            {/* 상단 스텝 전환 탭 */}
            <div className="w-full max-w-[460px] mb-3 bg-[#FAF7F2] rounded-full p-1.5 shadow-sm border border-[#2C4A3E]/15 grid grid-cols-3 gap-1 text-xs">
              {[
                { num: 1, label: '1. 맞춤 정보 입력' },
                { num: 2, label: '2. 돌봄 달력·특화' },
                { num: 3, label: '3. 고지서·챌린지' },
              ].map((item) => (
                <button
                  key={item.num}
                  onClick={() => setStep(item.num)}
                  className={`py-2 px-2 rounded-full font-extrabold transition-all ${
                    step === item.num
                      ? isSingleParent
                        ? 'bg-[#E89A3E] text-[#1B3527] shadow-xs'
                        : 'bg-[#2C4A3E] text-[#F5F1E9] shadow-xs'
                      : 'text-[#5C7B6D] hover:text-[#1B3527]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* 모바일 폰 프레임 (Warm Ivory & Soft Tactile Paper Style) */}
            <div className="w-full max-w-[460px] bg-[#EFE9DD] rounded-[42px] shadow-[0_28px_60px_-15px_rgba(27,53,39,0.25)] border-[7px] border-[#FAF7F2] overflow-hidden flex flex-col min-h-[780px] relative">
              {/* 상단 상태바 */}
              <div className="px-6 pt-3 pb-1 flex items-center justify-between text-[11px] font-bold text-[#1B3527]">
                <span>9:41</span>
                <div className="w-20 h-4 bg-[#1B3527] rounded-full" />
                <span className="text-[#2C4A3E]">5G · 100%</span>
              </div>

              {/* 앱 헤더 */}
              <header className="px-5 pt-2 pb-3 flex items-center justify-between border-b border-[#2C4A3E]/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#FAF7F2] shadow-xs border border-[#2C4A3E]/10 flex items-center justify-center">
                    <HouseSproutLogo className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h1 className="text-base font-black text-[#1B3527] tracking-tight">
                        우리 가족 첫 돌봄 달력
                      </h1>
                    </div>
                    <p className="text-[11px] text-[#5C7B6D] font-semibold">
                      허락받는 청구 대신 당당한 고지로
                    </p>
                  </div>
                </div>

                {/* 한부모 컬러 테마 배지 또는 D-Day 배지 */}
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-2xs ${
                    isSingleParent
                      ? 'bg-[#E89A3E] text-[#1B3527]'
                      : 'bg-[#2C4A3E] text-[#F5F1E9]'
                  }`}
                >
                  {isSingleParent ? '한부모 18개월 특례' : countdownInfo.dDayLabel}
                </span>
              </header>

              {/* 앱 본문 스크롤 영역 */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                
                {/* ================= STEP 1: 기본 정보 입력 (a~e 모두 구현) ================= */}
                {step === 1 && (
                  <div className="space-y-4">
                    {/* 1-a. 가구 형태 선택 (Couple vs Single Pill Toggle - 첫 번째 이미지 스타일) */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-[#1B3527] flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-[#2C4A3E]" />
                          1. 가구 형태 선택 (한부모 여부)
                        </span>
                        <span className="text-[10px] font-bold text-[#5C7B6D]">
                          기간·컬러 자동 맞춤
                        </span>
                      </div>

                      <div className="bg-[#EFE9DD] p-1.5 rounded-full grid grid-cols-2 gap-1">
                        <button
                          type="button"
                          onClick={() => setFamilyType('couple')}
                          className={`py-2.5 rounded-full text-xs font-extrabold transition-all ${
                            !isSingleParent
                              ? 'bg-[#2C4A3E] text-[#F5F1E9] shadow-sm'
                              : 'text-[#5C7B6D] hover:text-[#1B3527]'
                          }`}
                        >
                          부부 가정 (맞벌이·외벌이)
                        </button>
                        <button
                          type="button"
                          onClick={() => setFamilyType('single')}
                          className={`py-2.5 rounded-full text-xs font-extrabold transition-all ${
                            isSingleParent
                              ? 'bg-[#E89A3E] text-[#1B3527] shadow-sm'
                              : 'text-[#5C7B6D] hover:text-[#1B3527]'
                          }`}
                        >
                          한부모 가정 (Single)
                        </button>
                      </div>

                      {isSingleParent ? (
                        <div className="p-3 rounded-2xl bg-[#E89A3E]/15 border border-[#E89A3E]/40 text-[11px] text-[#1B3527] leading-relaxed">
                          <strong className="font-extrabold">✨ 한부모 근로자 1년 6개월(18개월) 특례 적용:</strong>{' '}
                          배우자 3개월 조건 없이 단독으로 최대 18개월 육아휴직과 첫 3개월 상한 300만 원 특례 및 전용 앰버 컬러 달력이 적용됩니다.
                        </div>
                      ) : (
                        <div className="p-3 rounded-2xl bg-[#2C4A3E]/8 border border-[#2C4A3E]/15 text-[11px] text-[#2C4A3E] leading-relaxed">
                          <strong className="font-extrabold">🌿 부부 각 3개월 이상 사용 특례:</strong>{' '}
                          부모 각자 1년 6개월씩, 부부 합산 최대 3년(36개월)의 돌봄 기간을 설계할 수 있습니다.
                        </div>
                      )}
                    </div>

                    {/* 1-b, 1-c, 1-d. 현재 양육 단계 및 특화 대상 선택 */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-3">
                      <span className="text-xs font-extrabold text-[#1B3527] flex items-center gap-1.5">
                        <Baby className="w-4 h-4 text-[#E89A3E]" />
                        2. 현재 어떤 단계의 부모님이신가요?
                      </span>

                      <div className="grid grid-cols-3 gap-2">
                        {[
                          {
                            id: 'expecting',
                            title: '예비·영아 부모',
                            desc: '출산 전후·만 0세',
                          },
                          {
                            id: 'parent',
                            title: '이미 엄마·아빠',
                            desc: '만 8세·초2 이하',
                          },
                          {
                            id: 'infertility',
                            title: '난임 부부',
                            desc: '난임휴가·병원추천',
                          },
                        ].map((stage) => {
                          const active = parentStage === stage.id;
                          return (
                            <button
                              key={stage.id}
                              type="button"
                              onClick={() => setParentStage(stage.id)}
                              className={`p-2.5 rounded-2xl border text-left transition-all ${
                                active
                                  ? 'bg-[#2C4A3E] text-[#F5F1E9] border-[#2C4A3E] shadow-xs'
                                  : 'bg-[#F5F1E9] text-[#1B3527] border-[#EFE9DD] hover:border-[#2C4A3E]/30'
                              }`}
                            >
                              <span className="text-[11px] font-black block">
                                {stage.title}
                              </span>
                              <span
                                className={`text-[9px] block mt-0.5 ${
                                  active ? 'text-[#E89A3E] font-bold' : 'text-[#5C7B6D]'
                                }`}
                              >
                                {stage.desc}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* 장애아동 양육 가정 특례 체크 */}
                      <label className="flex items-center justify-between p-3 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 cursor-pointer">
                        <div>
                          <span className="text-xs font-extrabold text-[#1B3527] block">
                            장애아동 양육 가정 (1년 6개월 연장 특례)
                          </span>
                          <span className="text-[10px] text-[#5C7B6D]">
                            조건 없이 부모 각각 최대 18개월 육아휴직 자동 산출
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={hasDisabledChild}
                          onChange={(e) => setHasDisabledChild(e.target.checked)}
                          className="w-4 h-4 accent-[#2C4A3E]"
                        />
                      </label>

                      {/* 태명/자녀명 & 기준일 입력 */}
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div>
                          <label className="text-[10px] font-bold text-[#5C7B6D] block mb-1">
                            태명 또는 자녀 애칭
                          </label>
                          <input
                            type="text"
                            value={babyName}
                            onChange={(e) => setBabyName(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs font-extrabold text-[#1B3527]"
                            placeholder="예: 새싹이"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-[#5C7B6D] block mb-1">
                            {parentStage === 'expecting'
                              ? '출산 예정일'
                              : parentStage === 'infertility'
                              ? '시술·치료 예정일'
                              : '휴직 희망 개시일'}
                          </label>
                          <input
                            type="date"
                            value={targetDate}
                            onChange={(e) => setTargetDate(e.target.value)}
                            className="w-full px-2.5 py-2 rounded-xl bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs font-extrabold text-[#1B3527]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 1-e. 각자 연봉 입력 슬라이더 */}
                    <div className="bg-[#FAF7F2] rounded-[26px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-3">
                      <span className="text-xs font-extrabold text-[#1B3527] flex items-center gap-1.5">
                        <Calculator className="w-4 h-4 text-[#2C4A3E]" />
                        3. 각자 연봉 수준 (예상 수급액 자동 산출)
                      </span>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-[#5C7B6D]">
                            {isSingleParent ? '나의 연봉 (세전)' : '나(주양육자) 연봉 (세전)'}
                          </span>
                          <span className="font-black text-[#1B3527]">
                            {myAnnualSalary.toLocaleString()}만 원 (월 {benefitCalc.myMonthlyWage}만)
                          </span>
                        </div>
                        <input
                          type="range"
                          min={2400}
                          max={10000}
                          step={100}
                          value={myAnnualSalary}
                          onChange={(e) => setMyAnnualSalary(Number(e.target.value))}
                          className="w-full accent-[#E89A3E] cursor-pointer"
                        />
                      </div>

                      {!isSingleParent && (
                        <div className="space-y-1.5 pt-1">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-[#5C7B6D]">배우자 연봉 (세전)</span>
                            <span className="font-black text-[#1B3527]">
                              {spouseAnnualSalary.toLocaleString()}만 원 (월{' '}
                              {benefitCalc.spouseMonthlyWage}만)
                            </span>
                          </div>
                          <input
                            type="range"
                            min={2400}
                            max={10000}
                            step={100}
                            value={spouseAnnualSalary}
                            onChange={(e) => setSpouseAnnualSalary(Number(e.target.value))}
                            className="w-full accent-[#2C4A3E] cursor-pointer"
                          />
                        </div>
                      )}

                      {/* 실시간 산출 결과 요약 바 */}
                      <div className="p-3 rounded-2xl bg-[#1B3527] text-[#F5F1E9] flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-[#E89A3E] font-bold block">
                            확보 가능 최대 기간 · 예상 수급액
                          </span>
                          <span className="text-sm font-black">
                            총 {benefitCalc.totalMonths}개월 · 약{' '}
                            {benefitCalc.grandTotal.toLocaleString()}만 원
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-[#2C4A3E] text-[10px] font-bold text-[#F5F1E9]">
                          100% 월별 지급
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="w-full py-3.5 px-5 rounded-full bg-[#2C4A3E] hover:bg-[#1B3527] text-[#F5F1E9] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                    >
                      <span>맞춤 돌봄 달력 설계하기</span>
                      <ArrowRight className="w-4 h-4 text-[#E89A3E]" />
                    </button>
                  </div>
                )}

                {/* ================= STEP 2: 돌봄 달력, 공유, 알림, 한부모/난임 특화 ================= */}
                {step === 2 && (
                  <div className="space-y-4">
                    {/* 상단 공유 · D-Day 알림 · 개정안 빠른 액션 바 */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setShowShareModal(true)}
                        className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#2C4A3E]/15 flex items-center justify-between text-left hover:border-[#2C4A3E] transition-all"
                      >
                        <div>
                          <span className="text-[10px] font-bold text-[#5C7B6D] block">
                            배우자·가족 초대
                          </span>
                          <span className="text-xs font-black text-[#1B3527]">
                            달력 공유하기
                          </span>
                        </div>
                        <Share2 className="w-4 h-4 text-[#2C4A3E]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowAlarmModal(true)}
                        className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#2C4A3E]/15 flex items-center justify-between text-left hover:border-[#E89A3E] transition-all"
                      >
                        <div>
                          <span className="text-[10px] font-bold text-[#E89A3E] block">
                            {countdownInfo.noticeLabel}
                          </span>
                          <span className="text-xs font-black text-[#1B3527]">
                            남은 일수 알림
                          </span>
                        </div>
                        <Bell className="w-4 h-4 text-[#E89A3E]" />
                      </button>
                    </div>

                    {/* 난임 부부 선택 시 상단 개정안 알림 배너 */}
                    {parentStage === 'infertility' && (
                      <div className="p-3.5 rounded-2xl bg-[#1B3527] text-[#F5F1E9] flex items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-extrabold text-[#E89A3E] block">
                            난임치료휴가 확대 개정안 적용됨
                          </span>
                          <p className="text-xs font-bold">
                            연 6일 휴가(최초 2일 유급) · 1일 단위 분할 가능
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowInfertilityLawModal(true)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#E89A3E] text-[#1B3527] text-[10px] font-black shrink-0"
                        >
                          개정안 보기
                        </button>
                      </div>
                    )}

                    {/* 블록 팔레트 & 18개월/일별 인터랙티브 돌봄 달력 */}
                    <div className="bg-[#FAF7F2] rounded-[28px] p-4 shadow-xs border border-[#2C4A3E]/10 space-y-3">
                      {/* 상단 헤더 & 월별/일별 보기 전환 토글 */}
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-black text-[#1B3527] flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-[#2C4A3E]" />
                          {babyName}네 돌봄 달력
                        </h3>

                        <div className="bg-[#EFE9DD] p-1 rounded-full flex items-center text-[10px] font-extrabold">
                          <button
                            type="button"
                            onClick={() => {
                              setCalendarSubMode('month');
                              setRangeStartKey(null);
                            }}
                            className={`px-2.5 py-1 rounded-full transition-all ${
                              calendarSubMode === 'month'
                                ? 'bg-[#2C4A3E] text-[#F5F1E9] shadow-2xs'
                                : 'text-[#5C7B6D]'
                            }`}
                          >
                            18개월 전체
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (isSingleParent && (activeBrush === 'dad' || activeBrush === 'paternity')) {
                                setActiveBrush('mom');
                              }
                              setCalendarSubMode('day');
                            }}
                            className={`px-2.5 py-1 rounded-full transition-all ${
                              calendarSubMode === 'day'
                                ? 'bg-[#E89A3E] text-[#1B3527] shadow-2xs'
                                : 'text-[#5C7B6D]'
                            }`}
                          >
                            일별 상세 수정
                          </button>
                        </div>
                      </div>

                      {/* 실시간 일수·기간 요약 스트립 */}
                      <div className="px-3 py-2 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 flex items-center justify-between text-[10px]">
                        <span className="font-bold text-[#5C7B6D]">
                          배정 기간: <strong className="text-[#1B3527]">{dailySummary.formattedRange}</strong>
                        </span>
                        <span className="font-black text-[#2C4A3E]">
                          총 {dailySummary.totalDays}일
                        </span>
                      </div>

                      {calendarSubMode === 'month' ? (
                        <>
                          <div className="flex items-center justify-between text-[10px] text-[#5C7B6D]">
                            <span>블록 탭 후 월 칸 터치로 이동</span>
                            <span className="font-extrabold text-[#E89A3E]">
                              월 카드의 [일별 수정 ›] 클릭 시 날짜별 편집
                            </span>
                          </div>

                          {/* 휴가 블록 팔레트 */}
                          <div className="flex flex-wrap gap-1.5">
                            {visibleBlocks.map((b) => {
                              const isSelected = selectedBlockId === b.id;
                              return (
                                <button
                                  key={b.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedBlockId(isSelected ? null : b.id)
                                  }
                                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition-all ${getBlockStyle(
                                    b
                                  )} ${
                                    isSelected
                                      ? 'ring-2 ring-offset-2 ring-[#1B3527] scale-105'
                                      : ''
                                  }`}
                                >
                                  {b.title}
                                </button>
                              );
                            })}
                          </div>

                          {/* 18개월 달력 그리드 */}
                          <div className="grid grid-cols-3 gap-2">
                            {MONTHS_LIST.map((m) => {
                              const activeInMonth = visibleBlocks.filter((b) => {
                                if (b.type === 'paternity' || b.type === 'infertility') {
                                  return b.assignedMonth === m.monthIdx;
                                }
                                return (
                                  m.monthIdx >= b.assignedMonth &&
                                  m.monthIdx < b.assignedMonth + b.durationMonths
                                );
                              });

                              // 일별 편집에서 해당 월에 칠해진 날짜 수 계산
                              const monthDayCount = Object.entries(dailyAssignments).filter(
                                ([k, val]) => {
                                  if (!k.startsWith(m.id) || !val) return false;
                                  if (isSingleParent && (val === 'dad' || val === 'paternity'))
                                    return false;
                                  return true;
                                }
                              ).length;

                              return (
                                <div
                                  key={m.id}
                                  onClick={() => {
                                    if (selectedBlockId) {
                                      assignBlockToMonth(selectedBlockId, m.monthIdx);
                                      triggerToast(`${m.label}로 일정 블록이 이동되었습니다.`);
                                    } else {
                                      setFocusedMonthIdx(m.monthIdx);
                                      if (
                                        isSingleParent &&
                                        (activeBrush === 'dad' || activeBrush === 'paternity')
                                      ) {
                                        setActiveBrush('mom');
                                      }
                                      setCalendarSubMode('day');
                                    }
                                  }}
                                  className={`p-2 rounded-2xl border transition-all min-h-[86px] flex flex-col justify-between cursor-pointer group ${
                                    selectedBlockId
                                      ? 'border-dashed border-[#E89A3E] bg-[#E89A3E]/10'
                                      : 'border-[#EFE9DD] bg-[#F5F1E9]/80 hover:border-[#2C4A3E]/40 hover:bg-[#FAF7F2]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-black text-[#1B3527]">
                                      {m.label}
                                    </span>
                                    <span className="text-[9px] font-bold text-[#2C4A3E] bg-[#EFE9DD] px-1.5 py-0.5 rounded-full group-hover:bg-[#E89A3E] group-hover:text-[#1B3527] transition-colors">
                                      {monthDayCount > 0 ? `${monthDayCount}일 ›` : '일별 ›'}
                                    </span>
                                  </div>

                                  <div className="space-y-1 my-1">
                                    {activeInMonth.map((b) => (
                                      <div
                                        key={b.id}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setSelectedBlockId(b.id);
                                        }}
                                        className={`px-1.5 py-0.5 rounded-lg text-[9px] font-extrabold truncate ${getBlockStyle(
                                          b
                                        )}`}
                                      >
                                        {b.title.replace('육아휴직 ', '').replace('배우자 ', '')}
                                      </div>
                                    ))}
                                    {activeInMonth.length === 0 && monthDayCount > 0 && (
                                      <div className="px-1.5 py-0.5 rounded-lg text-[9px] font-extrabold bg-[#2C4A3E]/15 text-[#2C4A3E] text-center">
                                        일별 배정 {monthDayCount}일
                                      </div>
                                    )}
                                    {activeInMonth.length === 0 && monthDayCount === 0 && (
                                      <div className="text-[9px] text-[#5C7B6D]/50 text-center py-1.5">
                                        터치해 일별 설정
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </>
                      ) : (
                        /* ================= 일별 상세 편집 뷰 (Day-Level Editor) ================= */
                        <div className="space-y-3">
                          {/* 월 이동 네비게이션 바 */}
                          <div className="flex items-center justify-between bg-[#F5F1E9] px-3 py-2 rounded-2xl border border-[#2C4A3E]/10">
                            <button
                              type="button"
                              disabled={focusedMonthIdx === 0}
                              onClick={() => {
                                setFocusedMonthIdx((i) => Math.max(0, i - 1));
                                setRangeStartKey(null);
                              }}
                              className="px-2.5 py-1 rounded-xl bg-[#FAF7F2] border border-[#2C4A3E]/10 text-xs font-black text-[#1B3527] disabled:opacity-35"
                            >
                              ‹ 이전달
                            </button>

                            <div className="text-center">
                              <span className="text-xs font-black text-[#1B3527] block">
                                {focusedMonthCalendar.year}년 {focusedMonthCalendar.month}월
                              </span>
                              <span className="text-[10px] font-bold text-[#5C7B6D]">
                                {focusedMonthCalendar.monthMeta.sub} · 일별 상세 편집
                              </span>
                            </div>

                            <button
                              type="button"
                              disabled={focusedMonthIdx === MONTHS_LIST.length - 1}
                              onClick={() => {
                                setFocusedMonthIdx((i) => Math.min(MONTHS_LIST.length - 1, i + 1));
                                setRangeStartKey(null);
                              }}
                              className="px-2.5 py-1 rounded-xl bg-[#FAF7F2] border border-[#2C4A3E]/10 text-xs font-black text-[#1B3527] disabled:opacity-35"
                            >
                              다음달 ›
                            </button>
                          </div>

                          {/* 휴가 브러시 팔레트 (어떤 휴가로 날짜를 칠할지 선택) */}
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-extrabold text-[#5C7B6D]">
                                1. 적용할 휴가 브러시 선택
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setRangePickMode(!rangePickMode);
                                  setRangeStartKey(null);
                                }}
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border transition-all ${
                                  rangePickMode
                                    ? 'bg-[#1B3527] text-[#E89A3E] border-[#1B3527]'
                                    : 'bg-[#F5F1E9] text-[#2C4A3E] border-[#2C4A3E]/20'
                                }`}
                              >
                                {rangePickMode
                                  ? rangeStartKey
                                    ? '종료일 선택 중...'
                                    : '범위 지정 ON (시작→종료)'
                                  : '시작~종료일 범위 지정'}
                              </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {[
                                {
                                  id: 'mom',
                                  label: isSingleParent ? '내 육아휴직' : '나(주양육) 휴직',
                                  dot: isSingleParent ? 'bg-[#E89A3E]' : 'bg-[#2C4A3E]',
                                  show: true,
                                },
                                {
                                  id: 'dad',
                                  label: '배우자 휴직',
                                  dot: 'bg-[#5C7B6D]',
                                  show: !isSingleParent,
                                },
                                {
                                  id: 'paternity',
                                  label: '배우자 출산휴가',
                                  dot: 'bg-[#E89A3E]',
                                  show: !isSingleParent,
                                },
                                {
                                  id: 'infertility',
                                  label: '난임치료휴가',
                                  dot: 'bg-[#1B3527]',
                                  show: parentStage === 'infertility',
                                },
                                {
                                  id: 'erase',
                                  label: '일정 지우기',
                                  dot: 'bg-[#DED6C6]',
                                  show: true,
                                },
                              ]
                                .filter((b) => b.show)
                                .map((brush) => {
                                  const active = activeBrush === brush.id;
                                  return (
                                    <button
                                      key={brush.id}
                                      type="button"
                                      onClick={() => setActiveBrush(brush.id)}
                                      className={`px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold border flex items-center gap-1.5 transition-all ${
                                        active
                                          ? 'bg-[#1B3527] text-[#F5F1E9] border-[#1B3527] shadow-xs'
                                          : 'bg-[#F5F1E9] text-[#1B3527] border-[#2C4A3E]/15'
                                      }`}
                                    >
                                      <span className={`w-2.5 h-2.5 rounded-full ${brush.dot}`} />
                                      <span>{brush.label}</span>
                                    </button>
                                  );
                                })}
                            </div>
                          </div>

                          {/* 일 ~ 토 실제 달력 날짜 그리드 */}
                          <div className="bg-[#FAF7F2] rounded-2xl p-2.5 border border-[#EFE9DD]">
                            <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-extrabold mb-1.5">
                              {['일', '월', '화', '수', '목', '금', '토'].map((w, idx) => (
                                <span
                                  key={w}
                                  className={
                                    idx === 0
                                      ? 'text-[#D97724]'
                                      : idx === 6
                                      ? 'text-[#5C7B6D]'
                                      : 'text-[#1B3527]/70'
                                  }
                                >
                                  {w}
                                </span>
                              ))}
                            </div>

                            <div className="grid grid-cols-7 gap-1">
                              {focusedMonthCalendar.cells.map((cell, idx) => {
                                if (!cell) {
                                  return <div key={`empty-${idx}`} className="h-9" />;
                                }
                                const rawAssigned = dailyAssignments[cell.dateKey];
                                const effectiveAssigned =
                                  isSingleParent &&
                                  (rawAssigned === 'dad' || rawAssigned === 'paternity')
                                    ? null
                                    : rawAssigned;
                                const isRangeStart = rangeStartKey === cell.dateKey;

                                return (
                                  <button
                                    key={cell.dateKey}
                                    type="button"
                                    onClick={() => handleDayCellClick(cell.dateKey)}
                                    className={`h-9 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center transition-all ${getDayBrushBadgeStyle(
                                      effectiveAssigned,
                                      isRangeStart
                                    )}`}
                                  >
                                    <span>{cell.day}</span>
                                    {effectiveAssigned && (
                                      <span className="text-[7px] leading-none opacity-85">
                                        {effectiveAssigned === 'mom'
                                          ? '나'
                                          : effectiveAssigned === 'dad'
                                          ? '배우자'
                                          : effectiveAssigned === 'paternity'
                                          ? '출산'
                                          : '난임'}
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* 빠른 일괄 편집 액션 버튼 */}
                          <div className="flex items-center justify-between gap-2 text-[10px]">
                            <button
                              type="button"
                              onClick={() => {
                                const prefix = focusedMonthCalendar.monthMeta.id;
                                const fillType = activeBrush === 'erase' ? 'mom' : activeBrush;
                                setDailyAssignments((prev) => {
                                  const next = { ...prev };
                                  for (let d = 1; d <= focusedMonthCalendar.daysInMonth; d++) {
                                    const k = `${prefix}-${String(d).padStart(2, '0')}`;
                                    next[k] = fillType;
                                  }
                                  return next;
                                });
                                triggerToast(`${focusedMonthCalendar.month}월 전체 날짜에 배정되었습니다.`);
                              }}
                              className="flex-1 py-2 rounded-xl bg-[#EFE9DD] hover:bg-[#E5DEC9] text-[#1B3527] font-extrabold"
                            >
                              이 달 전체 채우기
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const prefix = focusedMonthCalendar.monthMeta.id;
                                setDailyAssignments((prev) => {
                                  const next = { ...prev };
                                  Object.keys(next).forEach((k) => {
                                    if (k.startsWith(prefix)) delete next[k];
                                  });
                                  return next;
                                });
                                triggerToast(`${focusedMonthCalendar.month}월 일정이 모두 비워졌습니다.`);
                              }}
                              className="px-3 py-2 rounded-xl bg-[#F5F1E9] border border-[#2C4A3E]/15 text-[#5C7B6D] font-bold"
                            >
                              이 달 비우기
                            </button>
                            <button
                              type="button"
                              onClick={() => setCalendarSubMode('month')}
                              className="px-3 py-2 rounded-xl bg-[#2C4A3E] text-[#F5F1E9] font-extrabold"
                            >
                              18개월 보기
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2-d. 난임 부부 선택 시: 모두닥 스타일 난임 병원 추천 섹션 */}
                    {parentStage === 'infertility' && (
                      <div className="bg-[#FAF7F2] rounded-[28px] p-4 shadow-xs border border-[#2C4A3E]/15 space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[10px] font-extrabold text-[#E89A3E] uppercase tracking-wider">
                              실제 환자 후기 기반 검증
                            </span>
                            <h3 className="text-sm font-black text-[#1B3527] flex items-center gap-1.5">
                              <Stethoscope className="w-4 h-4 text-[#2C4A3E]" />
                              난임 병원 추천 (모두닥 제휴)
                            </h3>
                          </div>
                          <div className="flex gap-1">
                            {['전체', '서울', '경기'].map((reg) => (
                              <button
                                key={reg}
                                type="button"
                                onClick={() => setClinicRegion(reg)}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                  clinicRegion === reg
                                    ? 'bg-[#2C4A3E] text-[#F5F1E9]'
                                    : 'bg-[#EFE9DD] text-[#5C7B6D]'
                                }`}
                              >
                                {reg}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {filteredClinics.map((clinic) => (
                            <div
                              key={clinic.id}
                              className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 space-y-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-black text-[#1B3527]">
                                      {clinic.name}
                                    </span>
                                    <span className="text-[10px] font-bold text-[#5C7B6D] flex items-center gap-0.5">
                                      <MapPin className="w-3 h-3" /> {clinic.region}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-[#5C7B6D] mt-0.5">
                                    {clinic.doctor} · {clinic.waitTime}
                                  </p>
                                </div>
                                <div className="text-right shrink-0">
                                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#E89A3E]/20 text-[#1B3527] text-xs font-black">
                                    <Star className="w-3 h-3 fill-[#E89A3E] text-[#E89A3E]" />
                                    {clinic.rating}
                                  </span>
                                  <span className="block text-[9px] text-[#5C7B6D] mt-0.5">
                                    영수증 인증 {clinic.reviewsCount.toLocaleString()}건
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1">
                                {clinic.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-0.5 rounded-md bg-[#FAF7F2] border border-[#2C4A3E]/10 text-[10px] font-bold text-[#2C4A3E]"
                                  >
                                    “{tag}”
                                  </span>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  triggerToast(`${clinic.name} 난임휴가 진단서 발급 및 초진 예약 안내가 전송되었습니다.`)
                                }
                                className="w-full py-2 rounded-xl bg-[#2C4A3E] hover:bg-[#1B3527] text-[#F5F1E9] text-[11px] font-extrabold transition-all"
                              >
                                난임휴가 서류 안내 & 진료 예약하기
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => setStep(1)}
                        className="px-4 py-3.5 rounded-full bg-[#FAF7F2] border border-[#2C4A3E]/15 text-[#1B3527] font-bold text-xs"
                      >
                        이전
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        className="flex-1 py-3.5 px-5 rounded-full bg-[#2C4A3E] hover:bg-[#1B3527] text-[#F5F1E9] font-extrabold text-sm shadow-lg flex items-center justify-center gap-2 transition-all"
                      >
                        <span>고지서 PDF & #쓰는_휴가_크는_가정 발급</span>
                        <ArrowRight className="w-4 h-4 text-[#E89A3E]" />
                      </button>
                    </div>
                  </div>
                )}

                {/* ================= STEP 3: 고지서 자동 생성 & SNS 챌린지 (첫 번째 이미지 우측 화면 스타일) ================= */}
                {step === 3 && (
                  <div className="space-y-4">
                    {/* 탭 전환 */}
                    <div className="bg-[#FAF7F2] p-1 rounded-full grid grid-cols-2 gap-1 text-xs font-extrabold border border-[#2C4A3E]/10">
                      <button
                        onClick={() => setOutputTab('sns')}
                        className={`py-2.5 rounded-full transition-all ${
                          outputTab === 'sns'
                            ? 'bg-[#2C4A3E] text-[#F5F1E9]'
                            : 'text-[#5C7B6D]'
                        }`}
                      >
                        SNS 챌린지 인증 카드
                      </button>
                      <button
                        onClick={() => setOutputTab('pdf')}
                        className={`py-2.5 rounded-full transition-all ${
                          outputTab === 'pdf'
                            ? 'bg-[#2C4A3E] text-[#F5F1E9]'
                            : 'text-[#5C7B6D]'
                        }`}
                      >
                        회사 제출용 고지서 PDF
                      </button>
                    </div>

                    {outputTab === 'sns' && (
                      <div className="space-y-4">
                        {/* 민감정보 자동 블러 토글 */}
                        <div className="bg-[#FAF7F2] rounded-[24px] p-3.5 border border-[#2C4A3E]/10 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {blurSensitive ? (
                              <EyeOff className="w-4 h-4 text-[#2C4A3E]" />
                            ) : (
                              <Eye className="w-4 h-4 text-[#5C7B6D]" />
                            )}
                            <div>
                              <span className="text-xs font-extrabold text-[#1B3527] block">
                                연봉·수급액·실명 자동 블러
                              </span>
                              <span className="text-[10px] text-[#5C7B6D]">
                                SNS 공유 시 민감한 급여 정보를 안전하게 가려줍니다
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setBlurSensitive(!blurSensitive)}
                            className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                              blurSensitive
                                ? 'bg-[#2C4A3E] text-[#F5F1E9]'
                                : 'bg-[#EFE9DD] text-[#5C7B6D]'
                            }`}
                          >
                            {blurSensitive ? '블러 ON' : '블러 OFF'}
                          </button>
                        </div>

                        {/* 첫 번째 레퍼런스 이미지 우측 폰 스타일의 Summary & Blur 카드 */}
                        <div className="bg-[#FAF7F2] rounded-[32px] p-5 shadow-md border border-[#2C4A3E]/15 space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="px-3 py-1 rounded-full bg-[#E89A3E] text-[#1B3527] text-[11px] font-black">
                              #쓰는_휴가_크는_가정
                            </span>
                            <HouseSproutLogo className="w-6 h-6" />
                          </div>

                          {/* 블러 처리된 핵심 수급액/연봉 캡슐 */}
                          <div className="py-3 px-4 rounded-2xl bg-[#EFE9DD] text-center">
                            <span className="text-[10px] font-bold text-[#5C7B6D] block">
                              우리 가족 예상 총 수급액 ({benefitCalc.totalMonths}개월)
                            </span>
                            <span
                              className={`text-lg font-black text-[#1B3527] inline-block mt-0.5 transition-all ${
                                blurSensitive ? 'blur-[6px] select-none' : ''
                              }`}
                            >
                              약 {benefitCalc.grandTotal.toLocaleString()}만 원 (연봉 {myAnnualSalary.toLocaleString()}만 기준)
                            </span>
                          </div>

                          {/* Summary 박스 */}
                          <div className="bg-[#F5F1E9] rounded-2xl p-4 space-y-2 border border-[#2C4A3E]/10">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black text-[#1B3527]">
                                Summary · {babyName}네 첫 돌봄 달력
                              </span>
                              <span className="text-[10px] font-extrabold text-[#2C4A3E]">
                                {isSingleParent ? '한부모 18개월 특례' : '부부 맞돌봄 설계'}
                              </span>
                            </div>
                            <p className="text-xs text-[#5C7B6D] leading-relaxed">
                              “허락받는 청구 대신 <strong className="text-[#1B3527]">당당한 고지</strong>로,{' '}
                              {babyName}네 가족의 첫 돌봄 달력(총 {benefitCalc.totalMonths}개월)을 완성했습니다!”
                            </p>

                            {/* 미니 컬러 타임라인 바 */}
                            <div className="grid grid-cols-18 gap-0.5 h-3 pt-1">
                              {MONTHS_LIST.map((m, idx) => (
                                <div
                                  key={m.id}
                                  className={`rounded-xs ${
                                    isSingleParent
                                      ? idx < 6
                                        ? 'bg-[#E89A3E]'
                                        : idx < 12
                                        ? 'bg-[#D97724]'
                                        : 'bg-[#B45309]'
                                      : idx < 6
                                      ? 'bg-[#2C4A3E]'
                                      : idx < 12
                                      ? 'bg-[#5C7B6D]'
                                      : 'bg-[#E89A3E]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          {/* 하단 트윈 라운드 버튼 (첫 번째 레퍼런스 이미지 하단 아이콘 반영) */}
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                triggerToast('인증 달력 요약 이미지가 저장되었습니다! (민감정보 블러 완료)')
                              }
                              className="py-3 rounded-2xl bg-[#EFE9DD] hover:bg-[#E5DEC9] text-[#2C4A3E] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Download className="w-4 h-4" />
                              <span>카드 저장</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyLink(
                                  '#쓰는_휴가_크는_가정 #우리가족첫돌봄달력 #당당한휴가고지',
                                  '#쓰는_휴가_크는_가정 해시태그가 복사되었습니다!'
                                )
                              }
                              className="py-3 rounded-2xl bg-[#E89A3E] hover:bg-[#D98829] text-[#1B3527] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Instagram className="w-4 h-4" />
                              <span>해시태그 복사</span>
                            </button>
                          </div>
                        </div>

                        {/* SNS 챌린지 경품 응모 폼 */}
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            setIsSubmittedModal(true);
                          }}
                          className="bg-[#FAF7F2] rounded-[26px] p-4 border border-[#2C4A3E]/10 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-[#1B3527] flex items-center gap-1.5">
                              <Gift className="w-4 h-4 text-[#E89A3E]" />
                              챌린지 경품 응모 (여행권·육아템)
                            </span>
                            <span className="text-[10px] font-bold text-[#2C4A3E]">
                              매주 추첨 증정
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-1.5">
                            {[
                              { id: 'hotel', name: '태교여행 호텔권' },
                              { id: 'stroller', name: '디럭스 유모차' },
                              { id: 'sterilizer', name: 'UV 젖병소독기' },
                            ].map((item) => (
                              <button
                                type="button"
                                key={item.id}
                                onClick={() => setSelectedReward(item.id)}
                                className={`p-2 rounded-xl border text-[11px] font-extrabold transition-all ${
                                  selectedReward === item.id
                                    ? 'border-[#2C4A3E] bg-[#2C4A3E] text-[#F5F1E9]'
                                    : 'border-[#EFE9DD] bg-[#F5F1E9] text-[#5C7B6D]'
                                }`}
                              >
                                {item.name}
                              </button>
                            ))}
                          </div>

                          <input
                            type="url"
                            required
                            value={snsUrl}
                            onChange={(e) => setSnsUrl(e.target.value)}
                            placeholder="인스타그램 / 맘카페 업로드 게시글 URL 입력"
                            className="w-full px-3 py-2.5 rounded-xl bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs focus:outline-none focus:border-[#2C4A3E]"
                          />

                          <button
                            type="submit"
                            className="w-full py-3.5 rounded-full bg-[#2C4A3E] hover:bg-[#1B3527] text-[#F5F1E9] font-extrabold text-xs shadow-md"
                          >
                            #쓰는_휴가_크는_가정 챌린지 응모 완료하기
                          </button>
                        </form>
                      </div>
                    )}

                    {/* 회사 제출용 고지서 PDF 양식 */}
                    {outputTab === 'pdf' && (
                      <div className="space-y-3">
                        <div className="bg-[#FAF7F2] rounded-[26px] p-5 border-2 border-[#1B3527] space-y-3 text-xs">
                          <div className="text-center border-b-2 border-[#1B3527] pb-2.5">
                            <span className="text-[10px] font-bold text-[#5C7B6D]">
                              남녀고용평등법 개정 기준 · 청구에서 당당한 고지로
                            </span>
                            <h4 className="text-base font-black text-[#1B3527] mt-0.5">
                              출산휴가 · 육아휴직 사용 계획 고지서
                            </h4>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs font-bold"
                              placeholder="회사명"
                            />
                            <input
                              type="text"
                              value={applicantName}
                              onChange={(e) => setApplicantName(e.target.value)}
                              className="px-2.5 py-1.5 rounded-lg bg-[#F5F1E9] border border-[#2C4A3E]/15 text-xs font-bold"
                              placeholder="고지인 성명"
                            />
                          </div>

                          <div className="bg-[#F5F1E9] rounded-xl p-3 space-y-1.5 text-[11px]">
                            <div className="font-extrabold text-[#1B3527]">
                              ■ 적용 특례: {isSingleParent ? '한부모 근로자 1년 6개월 연장 특례' : hasDisabledChild ? '장애아동 양육 1년 6개월 특례' : '부부 각 3개월 이상 사용 1년 6개월 연장 특례'}
                            </div>
                            <div className="text-[10px] font-bold text-[#5C7B6D] pb-1 border-b border-[#2C4A3E]/10">
                              전체 돌봄 일정: {dailySummary.formattedRange} (총 {dailySummary.totalDays}일 · 법정 고지 마감 {countdownInfo.noticeLabel})
                            </div>
                            {dailySummary.momRange && (
                              <div className="flex justify-between text-[#2C4A3E]">
                                <span>• 나(주양육자) 육아휴직</span>
                                <span className="font-bold">
                                  {dailySummary.momRange.start} ~ {dailySummary.momRange.end} ({dailySummary.momRange.days}일)
                                </span>
                              </div>
                            )}
                            {!isSingleParent && dailySummary.paternityRange && (
                              <div className="flex justify-between text-[#2C4A3E]">
                                <span>• 배우자 출산휴가 (유급 20일)</span>
                                <span className="font-bold">
                                  {dailySummary.paternityRange.start} ~ {dailySummary.paternityRange.end} ({dailySummary.paternityRange.days}일)
                                </span>
                              </div>
                            )}
                            {!isSingleParent && dailySummary.dadRange && (
                              <div className="flex justify-between text-[#2C4A3E]">
                                <span>• 배우자 육아휴직</span>
                                <span className="font-bold">
                                  {dailySummary.dadRange.start} ~ {dailySummary.dadRange.end} ({dailySummary.dadRange.days}일)
                                </span>
                              </div>
                            )}
                            {parentStage === 'infertility' && dailySummary.infertilityRange && (
                              <div className="flex justify-between text-[#2C4A3E]">
                                <span>• 난임치료휴가 (연 6일·유급 2일)</span>
                                <span className="font-bold">
                                  {dailySummary.infertilityRange.start} ~ {dailySummary.infertilityRange.end} ({dailySummary.infertilityRange.days}일)
                                </span>
                              </div>
                            )}
                          </div>

                          <p className="text-[11px] text-[#5C7B6D] text-center">
                            위와 같이 법정 휴가·휴직 사용 일정을 회사에 공식 고지합니다.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            triggerToast('회사 제출용 [출산휴가·육아휴직 고지서.pdf]가 발급되었습니다.')
                          }
                          className="w-full py-3.5 rounded-full bg-[#2C4A3E] text-[#F5F1E9] font-extrabold text-xs flex items-center justify-center gap-2 shadow-md"
                        >
                          <Download className="w-4 h-4 text-[#E89A3E]" />
                          <span>회사 제출용 고지서 PDF 다운로드</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 하단 네비게이션 바 */}
              <nav className="bg-[#FAF7F2] border-t border-[#2C4A3E]/10 px-4 py-2.5 grid grid-cols-3 gap-1 text-[11px] font-extrabold">
                {[
                  { num: 1, label: '기본정보', icon: Users },
                  { num: 2, label: '돌봄달력', icon: Calendar },
                  { num: 3, label: '고지서·인증', icon: FileText },
                ].map((nav) => {
                  const Icon = nav.icon;
                  const active = step === nav.num;
                  return (
                    <button
                      key={nav.num}
                      onClick={() => setStep(nav.num)}
                      className={`flex flex-col items-center py-1 rounded-2xl transition-all ${
                        active
                          ? isSingleParent
                            ? 'text-[#D97724] bg-[#E89A3E]/15'
                            : 'text-[#2C4A3E] bg-[#2C4A3E]/10'
                          : 'text-[#5C7B6D]'
                      }`}
                    >
                      <Icon className="w-4 h-4 mb-0.5" />
                      <span>{nav.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* 우측: 실시간 라이브 대시보드 & 특화 기능 요약 패널 */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6">
            {/* 브랜드 & 캠페인 인트로 */}
            <div className="bg-[#FAF7F2] rounded-[32px] p-6 shadow-xs border border-[#2C4A3E]/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <HouseSproutLogo className="w-8 h-8" />
                  <span className="text-xs font-extrabold text-[#2C4A3E] bg-[#EFE9DD] px-3 py-1 rounded-full">
                    #쓰는_휴가_크는_가정 · 맞춤형 돌봄 설계 플랫폼
                  </span>
                </div>
                <span className="text-xs font-bold text-[#5C7B6D]">
                  {isSingleParent ? '현재 모드: 한부모 전용 컬러 테마' : '현재 모드: 부부 맞돌봄 컬러 테마'}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#1B3527] leading-snug">
                “허락받는 청구 대신 당당한 고지로,
                <br />
                우리 가족의 첫 돌봄 달력을 유연하게 설계하세요.”
              </h2>

              {/* 실시간 계산 결과 요약 4카드 */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                  <span className="text-[11px] font-bold text-[#5C7B6D] block">가구 유형</span>
                  <span className="text-sm font-black text-[#1B3527] mt-0.5 block">
                    {isSingleParent ? '한부모 가정' : '부부 가정'}
                  </span>
                  <span className="text-[10px] font-bold text-[#E89A3E]">
                    {isSingleParent ? '단독 18개월 특례' : '합산 최대 36개월'}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                  <span className="text-[11px] font-bold text-[#5C7B6D] block">남은 일수(D-Day)</span>
                  <span className="text-sm font-black text-[#2C4A3E] mt-0.5 block">
                    개시 {countdownInfo.dDayLabel}
                  </span>
                  <span className="text-[10px] font-bold text-[#5C7B6D]">
                    {countdownInfo.noticeLabel}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                  <span className="text-[11px] font-bold text-[#5C7B6D] block">예상 총 수급액</span>
                  <span className="text-sm font-black text-[#1B3527] mt-0.5 block">
                    {benefitCalc.grandTotal.toLocaleString()}만 원
                  </span>
                  <span className="text-[10px] font-bold text-[#2C4A3E]">
                    사후지급금 100% 폐지
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                  <span className="text-[11px] font-bold text-[#5C7B6D] block">특화 휴가 산출</span>
                  <span className="text-sm font-black text-[#1B3527] mt-0.5 block">
                    {parentStage === 'infertility'
                      ? '난임휴가 연 6일'
                      : hasDisabledChild
                      ? '장애아동 18개월'
                      : '3회 분할 고지'}
                  </span>
                  <span className="text-[10px] font-bold text-[#E89A3E]">
                    개정 법령 자동 반영
                  </span>
                </div>
              </div>
            </div>

            {/* 2-b. D-Day 및 고지 기한 카카오톡/푸시 알림 미리보기 카드 */}
            <div className="bg-[#FAF7F2] rounded-[32px] p-6 shadow-xs border border-[#2C4A3E]/10 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-[#1B3527] flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#E89A3E]" />
                  남은 일수(D-Day) & 법정 고지 기한 스마트 알림
                </h3>
                <button
                  onClick={() => setShowAlarmModal(true)}
                  className="text-xs font-extrabold text-[#2C4A3E] underline"
                >
                  알림 상세 설정
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-[#2C4A3E] text-[#F5F1E9] text-[10px] font-bold">
                      고지 기한 알림
                    </span>
                    <span className="font-black text-[#E89A3E]">{countdownInfo.noticeLabel}</span>
                  </div>
                  <p className="font-extrabold text-[#1B3527] pt-1">
                    회사 제출용 고지서 발송 시점
                  </p>
                  <p className="text-[11px] text-[#5C7B6D] leading-relaxed">
                    휴직 개시 30일 전까지 회사에 고지서를 제출하도록 카카오톡으로 리마인드해 드립니다.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-[#5C7B6D] text-white text-[10px] font-bold">
                      남은 일수 카운트
                    </span>
                    <span className="font-black text-[#2C4A3E]">{countdownInfo.dDayLabel}</span>
                  </div>
                  <p className="font-extrabold text-[#1B3527] pt-1">
                    돌봄 개시 및 잔여 휴직일 안내
                  </p>
                  <p className="text-[11px] text-[#5C7B6D] leading-relaxed">
                    분할 회차별 남은 휴가 일수와 배우자 바통터치 시점을 부부 캘린더에 동시 안내합니다.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-[#E89A3E] text-[#1B3527] text-[10px] font-bold">
                      급여 신청일 알림
                    </span>
                    <span className="font-black text-[#1B3527]">매월 1일</span>
                  </div>
                  <p className="font-extrabold text-[#1B3527] pt-1">
                    고용24 육아휴직 급여 신청일
                  </p>
                  <p className="text-[11px] text-[#5C7B6D] leading-relaxed">
                    사후지급금 없이 매월 100% 지급되는 급여 신청일을 놓치지 않도록 자동 알림을 보냅니다.
                  </p>
                </div>
              </div>
            </div>

            {/* 2-a & 2-d 요약: 달력 공유 및 난임/한부모 특화 안내 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#FAF7F2] rounded-[28px] p-5 border border-[#2C4A3E]/10 space-y-2.5">
                <h4 className="text-sm font-black text-[#1B3527] flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-[#2C4A3E]" />
                  부부 · 가족 실시간 달력 공유
                </h4>
                <p className="text-xs text-[#5C7B6D] leading-relaxed">
                  설계한 돌봄 달력을 카카오톡 링크나 QR코드로 배우자에게 공유해 함께 일정 블록을 조율할 수 있습니다.
                </p>
                <button
                  onClick={() => setShowShareModal(true)}
                  className="px-4 py-2 rounded-full bg-[#2C4A3E] text-[#F5F1E9] text-xs font-extrabold"
                >
                  공유 링크 & QR 열기
                </button>
              </div>

              <div className="bg-[#FAF7F2] rounded-[28px] p-5 border border-[#2C4A3E]/10 space-y-2.5">
                <h4 className="text-sm font-black text-[#1B3527] flex items-center gap-1.5">
                  <Stethoscope className="w-4 h-4 text-[#E89A3E]" />
                  난임부부 · 장애아동 특화 지원
                </h4>
                <p className="text-xs text-[#5C7B6D] leading-relaxed">
                  난임치료휴가 연 6일(유급 2일) 개정안 알림 및 검증된 난임 병원 추천, 장애아동 18개월 연장 특례를 즉시 적용합니다.
                </p>
                <button
                  onClick={() => {
                    setParentStage('infertility');
                    setStep(2);
                    triggerToast('난임 부부 모드로 전환되어 휴가 계산 및 난임병원 추천이 활성화되었습니다.');
                  }}
                  className="px-4 py-2 rounded-full bg-[#E89A3E] text-[#1B3527] text-xs font-extrabold"
                >
                  난임휴가·병원 추천 체험하기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 모달 A: 달력 공유 기능 (요구사항 2-a) ================= */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-[#1B3527]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-[32px] max-w-md w-full p-6 shadow-2xl border border-[#2C4A3E]/15 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-[#1B3527] flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-[#2C4A3E]" />
                {babyName}네 첫 돌봄 달력 공유하기
              </span>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-1 rounded-full hover:bg-[#EFE9DD] text-[#5C7B6D]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-white p-2 border border-[#2C4A3E]/15 flex items-center justify-center shrink-0">
                <QrCode className="w-14 h-14 text-[#1B3527]" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-extrabold text-[#1B3527] block">
                  배우자 · 가족 공동 편집 초대
                </span>
                <p className="text-[11px] text-[#5C7B6D] leading-relaxed">
                  링크를 받은 가족은 별도 앱 설치 없이 달력을 확인하고 함께 일정 블록을 배치할 수 있습니다.
                </p>
              </div>
            </div>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-[#EFE9DD]/70 text-xs font-bold text-[#1B3527] cursor-pointer">
              <span>배우자에게 달력 블록 공동 편집 권한 허용</span>
              <input
                type="checkbox"
                checked={allowSpouseEdit}
                onChange={(e) => setAllowSpouseEdit(e.target.checked)}
                className="w-4 h-4 accent-[#2C4A3E]"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  handleCopyLink(
                    `https://care-calendar.kr/share/${babyName}`,
                    '돌봄 달력 초대 링크가 복사되었습니다!'
                  );
                  setShowShareModal(false);
                }}
                className="py-3 rounded-full bg-[#2C4A3E] text-[#F5F1E9] font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>초대 링크 복사</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  triggerToast('카카오톡으로 우리 가족 돌봄 달력 초대장이 전송되었습니다!');
                  setShowShareModal(false);
                }}
                className="py-3 rounded-full bg-[#E89A3E] text-[#1B3527] font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>카카오톡 공유</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 모달 B: 남은 일수(D-Day) & 고지 알림 설정 (요구사항 2-b) ================= */}
      {showAlarmModal && (
        <div className="fixed inset-0 z-50 bg-[#1B3527]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-[32px] max-w-md w-full p-6 shadow-2xl border border-[#2C4A3E]/15 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-[#1B3527] flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-[#E89A3E]" />
                남은 일수(D-Day) & 고지 기한 알림
              </span>
              <button
                onClick={() => setShowAlarmModal(false)}
                className="p-1 rounded-full hover:bg-[#EFE9DD] text-[#5C7B6D]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#1B3527] text-[#F5F1E9] flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#E89A3E] font-bold block">
                  첫 휴가·휴직 개시까지 남은 일수
                </span>
                <span className="text-lg font-black">
                  {countdownInfo.daysUntilStart}일 남음 ({countdownInfo.dDayLabel})
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E89A3E] text-[#1B3527] text-xs font-black">
                {countdownInfo.noticeLabel}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                {
                  key: 'notice30Days',
                  title: '개시 30일 전 회사 고지서 제출 알림',
                  desc: '법정 고지 기한에 맞춰 PDF 고지서 발송을 알려드립니다.',
                },
                {
                  key: 'dDayCountdown',
                  title: '남은 휴직 일수 & 배우자 바통터치 D-7 알림',
                  desc: '분할 휴가 종료일 및 복직 준비 일수를 안내합니다.',
                },
                {
                  key: 'benefitMonthly',
                  title: '매월 육아휴직 급여(100% 지급) 신청일 알림',
                  desc: '고용24 급여 신청일을 카카오톡으로 리마인드합니다.',
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10 cursor-pointer"
                >
                  <div>
                    <span className="font-extrabold text-[#1B3527] block">{item.title}</span>
                    <span className="text-[10px] text-[#5C7B6D]">{item.desc}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={alarmSettings[item.key]}
                    onChange={(e) =>
                      setAlarmSettings({ ...alarmSettings, [item.key]: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#2C4A3E]"
                  />
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                triggerToast('D-Day 및 법정 고지 기한 스마트 알림이 저장되었습니다.');
                setShowAlarmModal(false);
              }}
              className="w-full py-3 rounded-full bg-[#2C4A3E] text-[#F5F1E9] font-extrabold text-xs"
            >
              알림 설정 완료
            </button>
          </div>
        </div>
      )}

      {/* ================= 모달 C: 난임치료휴가 확대 개정안 상세 알림 (요구사항 2-d) ================= */}
      {showInfertilityLawModal && (
        <div className="fixed inset-0 z-50 bg-[#1B3527]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-[32px] max-w-md w-full p-6 shadow-2xl border border-[#2C4A3E]/15 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-[#E89A3E] text-[#1B3527] text-xs font-black">
                난임치료휴가 확대 개정안 안내
              </span>
              <button
                onClick={() => setShowInfertilityLawModal(false)}
                className="p-1 rounded-full hover:bg-[#EFE9DD] text-[#5C7B6D]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                <strong className="text-[#1B3527] block">1. 휴가 일수 2배 확대 (연 3일 → 연 6일)</strong>
                <span className="text-[#5C7B6D]">
                  인공수정·체외수정 등 난임치료를 위해 연간 최대 6일까지 1일 단위로 나누어 사용할 수 있습니다.
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                <strong className="text-[#1B3527] block">2. 유급 휴가 확대 (최초 1일 → 최초 2일 유급)</strong>
                <span className="text-[#5C7B6D]">
                  최초 2일은 유급으로 보장되며, 중소기업 근로자의 경우 정부에서 유급 2일분 급여를 지원합니다.
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-[#F5F1E9] border border-[#2C4A3E]/10">
                <strong className="text-[#1B3527] block">3. 사업주 비밀유지 의무 신설</strong>
                <span className="text-[#5C7B6D]">
                  난임치료휴가 신청 과정에서 알게 된 근로자의 난임 사실을 누설하지 않도록 법으로 보호받습니다.
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInfertilityLawModal(false)}
              className="w-full py-3 rounded-full bg-[#2C4A3E] text-[#F5F1E9] font-extrabold text-xs"
            >
              확인 완료
            </button>
          </div>
        </div>
      )}

      {/* ================= 모달 D: SNS 챌린지 응모 완료 ================= */}
      {isSubmittedModal && (
        <div className="fixed inset-0 z-50 bg-[#1B3527]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F2] rounded-[32px] max-w-sm w-full p-6 shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#2C4A3E] text-[#E89A3E] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-black text-[#E89A3E]">#쓰는_휴가_크는_가정</span>
              <h4 className="text-lg font-black text-[#1B3527]">챌린지 응모가 완료되었습니다!</h4>
              <p className="text-xs text-[#5C7B6D] leading-relaxed">
                {babyName}네 가족의 당당한 첫 돌봄 달력이 등록되었습니다. 추첨을 통해 선택하신 리워드를 보내드립니다.
              </p>
            </div>
            <button
              onClick={() => setIsSubmittedModal(false)}
              className="w-full py-3 rounded-full bg-[#2C4A3E] text-[#F5F1E9] font-extrabold text-xs"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
