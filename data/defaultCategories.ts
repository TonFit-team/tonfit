import type { Category } from "@/types";

// TODO(2번 카테고리): 말투 설명을 다듬어 주세요. 지금은 임시 문구입니다.
export const defaultCategories: Category[] = [
  {
    id: "teacher",
    name: "선생님",
    description: "예의 바른 존댓말",
    isDefault: true,
  },
  {
    id: "boss",
    name: "직장 상사",
    description: "정중하고 간결한 존댓말",
    isDefault: true,
  },
  {
    id: "acquaintance",
    name: "안 친한 친구",
    description: "부담스럽지 않고 부드러운 말투",
    isDefault: true,
  },
];
