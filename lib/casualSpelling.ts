const HANGUL_START = 0xac00; // 가
const FINAL_COUNT = 28;
const FINAL_SSANG_SIOT = 20; // 받침 ㅆ 의 순서 (바로 앞 19 가 ㅅ)

/**
 * "했어" → "햇어" 처럼 받침 ㅆ 을 ㅅ 으로 바꿉니다.
 * AI 에게 맡기면 "자ㅅ어" 처럼 글자가 깨질 때가 있어 코드로 바꿉니다.
 */
export function toCasualSpelling(text: string): string {
  return text.normalize("NFC").replace(/[가-힣]/g, (char) => {
    const code = char.charCodeAt(0);
    const isSsangSiot = (code - HANGUL_START) % FINAL_COUNT === FINAL_SSANG_SIOT;
    return isSsangSiot ? String.fromCharCode(code - 1) : char;
  });
}
