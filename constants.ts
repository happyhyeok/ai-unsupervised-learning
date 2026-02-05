
import { EmojiItem, LevelConfig } from './types';

// 방대한 이모지 데이터베이스
export const EMOJI_POOL: Record<string, Omit<EmojiItem, 'id'>[]> = {
  // Level 1: 시각적/직관적 (색상 위주)
  'red': [
    { emoji: '🍎', name: '사과', category: '빨강' },
    { emoji: '🍓', name: '딸기', category: '빨강' },
    { emoji: '🚒', name: '소방차', category: '빨강' },
    { emoji: '🎈', name: '풍선', category: '빨강' },
    { emoji: '🌹', name: '장미', category: '빨강' },
    { emoji: '🧣', name: '목도리', category: '빨강' },
    { emoji: '🏎️', name: '경주차', category: '빨강' },
    { emoji: '🍒', name: '체리', category: '빨강' },
    { emoji: '🥩', name: '고기', category: '빨강' },
    { emoji: '🎒', name: '가방', category: '빨강' },
    { emoji: '📮', name: '우체통', category: '빨강' },
    { emoji: '🏮', name: '등불', category: '빨강' },
  ],
  'green': [
    { emoji: '🥦', name: '브로콜리', category: '초록' },
    { emoji: '🌲', name: '나무', category: '초록' },
    { emoji: '🐸', name: '개구리', category: '초록' },
    { emoji: '🦖', name: '공룡', category: '초록' },
    { emoji: '🥬', name: '배추', category: '초록' },
    { emoji: '🌵', name: '선인장', category: '초록' },
    { emoji: '🥒', name: '오이', category: '초록' },
    { emoji: '🌿', name: '풀', category: '초록' },
    { emoji: '🔋', name: '건전지', category: '초록' },
    { emoji: '🐢', name: '거북이', category: '초록' },
    { emoji: '🍃', name: '나뭇잎', category: '초록' },
    { emoji: '🍏', name: '청사과', category: '초록' },
  ],
  // Level 2: 기능적 (용도 위주)
  'study': [
    { emoji: '✏️', name: '연필', category: '공부' },
    { emoji: '📖', name: '책', category: '공부' },
    { emoji: '🎒', name: '가방', category: '공부' },
    { emoji: '📏', name: '자', category: '공부' },
    { emoji: '🖊️', name: '볼펜', category: '공부' },
    { emoji: '📓', name: '공책', category: '공부' },
    { emoji: '🎨', name: '팔레트', category: '공부' },
    { emoji: '🖌️', name: '붓', category: '공부' },
    { emoji: '💻', name: '노트북', category: '공부' },
    { emoji: '✂️', name: '가위', category: '공부' },
  ],
  'sports': [
    { emoji: '⚽', name: '축구공', category: '운동' },
    { emoji: '🏀', name: '농구공', category: '운동' },
    { emoji: '🏸', name: '라켓', category: '운동' },
    { emoji: '🥊', name: '권투글러브', category: '운동' },
    { emoji: '⚾', name: '야구공', category: '운동' },
    { emoji: '🏐', name: '배구공', category: '운동' },
    { emoji: '🎾', name: '테니스공', category: '운동' },
    { emoji: '🏈', name: '미식축구공', category: '운동' },
    { emoji: '🏹', name: '활', category: '운동' },
    { emoji: '🛹', name: '스케이트보드', category: '운동' },
  ],
  'music': [
    { emoji: '🎸', name: '기타', category: '음악' },
    { emoji: '🎹', name: '피아노', category: '음악' },
    { emoji: '🎺', name: '트럼펫', category: '음악' },
    { emoji: '🎻', name: '바이올린', category: '음악' },
    { emoji: '🥁', name: '드럼', category: '음악' },
    { emoji: '🎼', name: '음표', category: '음악' },
    { emoji: '🎷', name: '색소폰', category: '음악' },
    { emoji: '🪕', name: '밴조', category: '음악' },
    { emoji: '🎤', name: '마이크', category: '음악' },
    { emoji: '🎧', name: '헤드폰', category: '음악' },
  ],
  // Level 3: 고차원 (복합 특징)
  'big_animal': [
    { emoji: '🐘', name: '코끼리', category: '거대생물' },
    { emoji: ' Whale', name: '고래', category: '거대생물' },
    { emoji: '🐻', name: '곰', category: '거대생물' },
    { emoji: '🦒', name: '기린', category: '거대생물' },
    { emoji: '🦏', name: '코뿔소', category: '거대생물' },
    { emoji: '🦕', name: '공룡', category: '거대생물' },
    { emoji: '🐋', name: '향유고래', category: '거대생물' },
    { emoji: '🐃', name: '물소', category: '거대생물' },
  ],
  'small_insect': [
    { emoji: '🐜', name: '개미', category: '작은생물' },
    { emoji: '🐝', name: '꿀벌', category: '작은생물' },
    { emoji: '🐞', name: '무당벌레', category: '작은생물' },
    { emoji: '🕷️', name: '거미', category: '작은생물' },
    { emoji: '🦟', name: '모기', category: '작은생물' },
    { emoji: '🐌', name: '달팽이', category: '작은생물' },
    { emoji: '🦋', name: '나비', category: '작은생물' },
    { emoji: '🐛', name: '애벌레', category: '작은생물' },
  ],
  'building': [
    { emoji: '🏠', name: '집', category: '장소/건물' },
    { emoji: '🏢', name: '빌딩', category: '장소/건물' },
    { emoji: '🏰', name: '성', category: '장소/건물' },
    { emoji: '🗼', name: '도쿄타워', category: '장소/건물' },
    { emoji: '🏦', name: '은행', category: '장소/건물' },
    { emoji: '🏥', name: '병원', category: '장소/건물' },
    { emoji: '🏫', name: '학교', category: '장소/건물' },
    { emoji: '🏛️', name: '박물관', category: '장소/건물' },
  ],
  'food': [
    { emoji: '🍔', name: '햄버거', category: '음식' },
    { emoji: '🍕', name: '피자', category: '음식' },
    { emoji: '🍩', name: '도넛', category: '음식' },
    { emoji: '🍣', name: '초밥', category: '음식' },
    { emoji: '🍦', name: '아이스크림', category: '음식' },
    { emoji: '🍰', name: '케이크', category: '음식' },
    { emoji: '🍜', name: '라면', category: '음식' },
    { emoji: '🥪', name: '샌드위치', category: '음식' },
  ]
};

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    title: "1단계: 비밀 친구들 모으기",
    description: "여기 여러 가지 친구들이 섞여 있어요. 여러분만 알고 있는 '비밀 기준'으로 상자에 나누어 담아주세요. AI가 그 기준을 맞출 수 있을까요?",
    clusterCount: 2,
    themes: ['red', 'green'],
    itemsPerTheme: 6,
    explanation: "색상이라는 가시적인 특징을 발견하는 단계입니다."
  },
  {
    id: 2,
    title: "2단계: 숨은 특징 찾기",
    description: "물건들이 아주 복잡하게 섞여 있네요! 어떤 친구들끼리 친할까요? 세 상자에 나누어 담으며 새로운 규칙을 만들어보세요.",
    clusterCount: 3,
    themes: ['study', 'sports', 'music'],
    itemsPerTheme: 5,
    explanation: "용도나 기능이라는 추상적인 특징을 학습합니다."
  },
  {
    id: 3,
    title: "3단계: 고차원 데이터 분류",
    description: "이번에는 정말 어려워요! 크기, 종류, 사는 곳... 무엇이든 좋아요. 네 상자에 여러분만의 논리로 친구들을 분류해주세요.",
    clusterCount: 4,
    themes: ['big_animal', 'small_insect', 'building', 'food'],
    itemsPerTheme: 4,
    explanation: "다양한 속성이 복합적으로 섞인 고차원 데이터를 분류합니다."
  }
];

// 랜덤 추출 헬퍼 함수
export function generateRandomGame(level: LevelConfig): { items: EmojiItem[], testItem: EmojiItem } {
  let allSelected: EmojiItem[] = [];
  let testPool: EmojiItem[] = [];

  level.themes.forEach((theme) => {
    const pool = EMOJI_POOL[theme];
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    
    // itemsPerTheme 개수만큼 선택
    const selected = shuffled.slice(0, level.itemsPerTheme).map((item, i) => ({
      ...item,
      id: `${level.id}_${theme}_${i}`
    }));
    
    // 남은 것 중 하나를 테스트 아이템 후보로
    const remaining = shuffled.slice(level.itemsPerTheme);
    if (remaining.length > 0) {
      testPool.push({
        ...remaining[0],
        id: `test_${level.id}_${theme}`
      });
    }

    allSelected = [...allSelected, ...selected];
  });

  // 테스트 아이템은 후보 중 하나 랜덤 선택
  const testItem = testPool[Math.floor(Math.random() * testPool.length)];
  
  return {
    items: allSelected.sort(() => 0.5 - Math.random()), // 전체 아이템 섞기
    testItem
  };
}
