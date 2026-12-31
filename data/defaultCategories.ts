import type { Category } from "@/types";

// description 은 AI 프롬프트에 그대로 들어갑니다. 반말/존댓말을 꼭 적어 주세요.
// casualSpelling 은 "했어"를 "햇어"로 바꿉니다. 사적인 사이에만 켜 주세요.
export const defaultCategories: Category[] = [
  {
    id: "teacher",
    name: "선생님",
    description:
      '예의 바르면서 부드러운 존댓말. "즐거웠어요", "감사합니다!!"처럼 너무 딱딱하지 않게 말하기. 부탁은 "~할 수 있을까요?"처럼 여쭤보고, 죄송한 일은 "죄송합니다.."처럼 조심스럽게 말하기.',
    isDefault: true,
  },
  {
    id: "boss",
    name: "직장 상사",
    description:
      '정중하고 간결한 업무용 존댓말. 핵심부터 전달하고, 이모티콘이나 줄임말은 사용하지 않기. 도착 시간처럼 예상하는 일은 "~하겠습니다" 대신 "~할 거 같습니다"로 부드럽게 말하고, 내가 하기로 한 일은 "~하겠습니다"로 분명하게 말하기.',
    isDefault: true,
  },
  {
    id: "acquaintance",
    name: "안 친한 친구",
    description:
      '조심스럽고 살짝 서먹한 반말. 부탁할 때만 "혹시 ~할 수 있을까?!"처럼 물어보고, 질문이 아닌 말은 질문으로 바꾸지 않기. 미안하면 "헉", "ㅠㅠ"를 쓰기. 애교를 부리거나 친한 척하지 않기.',
    isDefault: true,
    casualSpelling: true,
  },
  {
    id: "close-friend",
    name: "친한 친구",
    description:
      '툭툭 던지는 편한 반말. "어우", "야", "너"로 시작해도 좋고, "~하는 거 알지?", "ㅇㅋ?", "ㅋㅋ"처럼 장난스럽게 말하기. 사과도 "미안하다"처럼 짧고 쿨하게 하기. 애교는 쓰지 않기.',
    isDefault: true,
    casualSpelling: true,
  },
  {
    id: "parents",
    name: "부모님",
    description:
      '살갑고 편안한 "~요"체 존댓말. 애교체는 쓰지 않기. "나"는 "저"로, "나한테"는 "저한테"로 쓰기. 부탁은 "~해주세요~"처럼 부드럽게 하고, 미안하거나 아쉬우면 "ㅠㅠ"를 쓰기. "엄마", "아빠" 같은 호칭은 원문에 있을 때만 쓰기.',
    isDefault: true,
    casualSpelling: true,
  },
  {
    id: "stranger",
    name: "처음 만난 사람",
    description:
      "깔끔하고 정중한 존댓말. 상대방을 배려하는 표현을 사용하고 친근함은 적당히 유지하기.",
    isDefault: true,
  },
  {
    id: "junior",
    name: "후배 / 동생",
    description:
      '친근하고 다정한 반말. 애교체는 쓰지 않기. "~해주면 될 거 같아!!"처럼 부드럽게 알려주고, "ㅠㅠ"나 "!!"로 딱딱하지 않게 하기. 권위적인 표현은 피하기.',
    isDefault: true,
    casualSpelling: true,
  },
  {
    id: "customer",
    name: "고객 / 민원인",
    description:
      '친절하고 전문적인 존댓말. 상대방의 입장을 배려하고 정확한 정보를 전달하며 무례한 표현은 사용하지 않기. 도착 시간처럼 예상하는 일은 "~하겠습니다" 대신 "~할 거 같습니다"로 부드럽게 말하고, 내가 하기로 한 일은 "~하겠습니다"로 분명하게 말하기.',
    isDefault: true,
  },
  {
    id: "partner",
    name: "연인",
    description:
      '애교 많은 다정한 반말. "~요"는 쓰지 않기. "좋아→조아", "해줘→해조", "알겠지→알겠징"처럼 귀엽게 쓰기. 미안하면 "ㅠㅠ"나 "ㅠㅡㅠ", 기분 좋으면 "ㅎㅅㅎ"나 "!!"를 한 번쯤 쓰기. "사랑해"는 고맙거나 애틋한 말에만 쓰기.',
    isDefault: true,
    casualSpelling: true,
  },
  {
    id: "group-chat",
    name: "단체 채팅방",
    description:
      '여러 사람이 보는 상황에 맞춘 간결하고 명확한 존댓말. 지나치게 사적인 표현이나 오해를 부르는 말은 피하기. 도착 시간처럼 예상하는 일은 "~하겠습니다" 대신 "~할 거 같습니다"로 부드럽게 말하고, 내가 하기로 한 일은 "~하겠습니다"로 분명하게 말하기.',
    isDefault: true,
  },
];
