import type { Category } from "@/types";

// description 은 AI 프롬프트에 그대로 들어갑니다. 반말/존댓말을 꼭 적어 주세요.
export const defaultCategories: Category[] = [
  {
    id: "teacher",
    name: "선생님",
    description:
      "예의 바른 존댓말. 용건을 분명하게 말하고, 부탁할 때는 조심스럽게 표현하기. 지나치게 딱딱한 표현은 피하기.",
    isDefault: true,
  },
  {
    id: "boss",
    name: "직장 상사",
    description:
      "정중하고 간결한 업무용 존댓말. 핵심부터 전달하고, 이모티콘이나 줄임말은 사용하지 않기.",
    isDefault: true,
  },
  {
    id: "acquaintance",
    name: "안 친한 친구",
    description:
      "부드럽고 가벼운 반말. 부담스럽거나 지나치게 친한 척하지 않고, 부탁할 때는 거절하기 쉽게 표현하기.",
    isDefault: true,
  },
  {
    id: "close-friend",
    name: "친한 친구",
    description:
      "편하고 자연스러운 반말. 줄임말이나 유행어를 적절히 사용하고 격식 없이 솔직하게 말하기.",
    isDefault: true,
  },
  {
    id: "parents",
    name: "부모님",
    description:
      "예의 있으면서도 편안한 '~요'체 존댓말. 애교를 조금 섞어도 좋지만 무례하거나 퉁명스럽지 않게 표현하기.",
    isDefault: true,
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
      "친근하고 편안한 반말. 상대방을 존중하면서도 이해하기 쉽게 설명하고, 지나치게 권위적인 표현은 피하기.",
    isDefault: true,
  },
  {
    id: "customer",
    name: "고객 / 민원인",
    description:
      "친절하고 전문적인 존댓말. 상대방의 입장을 배려하고 정확한 정보를 전달하며 무례한 표현은 사용하지 않기.",
    isDefault: true,
  },
  {
    id: "partner",
    name: "연인",
    description:
      "다정하고 부드러운 반말. 애정과 관심이 자연스럽게 드러나도록 표현하기.",
    isDefault: true,
  },
  {
    id: "group-chat",
    name: "단체 채팅방",
    description:
      "여러 사람이 보는 상황에 맞춘 간결하고 명확한 존댓말. 지나치게 사적인 표현이나 오해를 부르는 말은 피하기.",
    isDefault: true,
  },
];
