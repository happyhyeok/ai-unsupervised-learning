
export interface EmojiItem {
  id: string;
  emoji: string;
  name: string;
  category: string;
}

export interface LevelConfig {
  id: number;
  title: string;
  description: string;
  clusterCount: number;
  themes: string[]; // 랜덤 추출을 위한 테마 키
  itemsPerTheme: number; // 테마당 뽑을 아이템 수
  explanation: string;
}

export interface AiResponse {
  rule: string;
  testReason: string;
  targetBox: number;
  isConsistent: boolean;
}

export interface GameState {
  currentLevel: number;
  clusters: Record<number, string[]>;
  unassigned: string[];
  currentItems: EmojiItem[]; // 이번 게임에 선택된 아이템들
  testItem: EmojiItem | null; // 이번 게임에 선택된 테스트 아이템
  isComplete: boolean;
  aiResponse: AiResponse | null;
  isThinking: boolean;
  showTest: boolean;
}
