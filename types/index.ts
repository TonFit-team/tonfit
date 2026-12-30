// 네 담당이 함께 쓰는 타입입니다. 바꾸기 전에 팀에 먼저 알려 주세요.

export type Category = {
  id: string;
  /** 버튼에 보이는 이름. 예: "직장 상사" */
  name: string;
  /** 프롬프트에 들어가는 말투 설명 */
  description: string;
  /** 기본 카테고리면 true, 사용자가 추가했으면 false */
  isDefault: boolean;
};

/** POST /api/convert 요청 */
export type ConvertRequest = {
  /** 사용자가 처음 입력한 원문 */
  message: string;
  category: Pick<Category, "name" | "description">;
  /** 추가 수정일 때만 보냅니다. */
  revision?: {
    previousResult: string;
    /** 예: "더 짧게" */
    instruction: string;
  };
};

/** POST /api/convert 응답 */
export type ConvertResponse = { result: string } | { error: string };
