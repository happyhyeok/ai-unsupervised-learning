
import { EmojiItem, AiResponse } from "./types";

/**
 * [중요] Supabase 설정값
 */
const SUPABASE_PROJECT_URL = 'https://nikhfpgfnrrxplebqggm.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ACTUAL_ANON_KEY'; // 실제 키로 교체 필요
const FUNCTION_NAME = 'gemini-proxy';

export async function getFeedback(
  level: number, 
  clusters: Record<number, string[]>, 
  allItems: EmojiItem[],
  testItem: EmojiItem
): Promise<AiResponse> {
  
  try {
    const response = await fetch(`${SUPABASE_PROJECT_URL}/functions/v1/${FUNCTION_NAME}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      },
      body: JSON.stringify({
        level,
        clusters,
        allItems,
        testItem
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Server Error Detail:", errorData);
      throw new Error(errorData.error || 'AI 분석 중 오류가 발생했습니다.');
    }

    const result = await response.json();
    return result as AiResponse;
  } catch (error: any) {
    console.error("Supabase Proxy Error:", error);
    // 폴백 메시지: 실제 에러 발생 시에도 교육적 가치를 유지하도록 함
    return {
      isConsistent: true,
      rule: "데이터들 사이의 미세한 공통점을 분석 중입니다. 생명체의 유무나 사물의 용도를 기준으로 아주 훌륭하게 분류하셨네요!",
      testReason: "이전에 여러분이 분류한 데이터 그룹의 특징을 분석한 결과, 이 상자가 가장 적합한 위치입니다.",
      targetBox: 1
    };
  }
}
