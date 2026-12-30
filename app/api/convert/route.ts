import type { ConvertResponse } from "@/types";

// TODO(1번 AI 변환): 요청(ConvertRequest)을 읽어 Gemini 를 호출하고 { result } 를 돌려주세요.
// API 키는 process.env.GEMINI_API_KEY 로 이 서버 코드에서만 읽습니다.
export async function POST() {
  const body: ConvertResponse = { error: "아직 구현되지 않았습니다." };
  return Response.json(body, { status: 501 });
}
