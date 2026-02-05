
import React, { useState, useEffect } from 'react';
import { LEVELS, generateRandomGame } from './constants';
import { GameState, EmojiItem } from './types';
import { getFeedback } from './geminiService';

const App: React.FC = () => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [isGameFinished, setIsGameFinished] = useState(false);
  const [dragOverBox, setDragOverBox] = useState<number | null>(null);
  const [state, setState] = useState<GameState>({
    currentLevel: 1,
    clusters: {},
    unassigned: [],
    currentItems: [],
    testItem: null,
    isComplete: false,
    aiResponse: null,
    isThinking: false,
    showTest: false,
  });

  const currentLevelData = LEVELS[levelIdx];

  useEffect(() => {
    if (isGameFinished) return;

    // 랜덤 게임 생성
    const { items, testItem } = generateRandomGame(currentLevelData);

    const initialClusters: Record<number, string[]> = {};
    for (let i = 0; i < currentLevelData.clusterCount; i++) {
      initialClusters[i] = [];
    }
    
    setState({
      currentLevel: currentLevelData.id,
      clusters: initialClusters,
      unassigned: items.map(item => item.id),
      currentItems: items,
      testItem: testItem,
      isComplete: false,
      aiResponse: null,
      isThinking: false,
      showTest: false,
    });
  }, [levelIdx, isGameFinished]); // currentLevelData가 바뀌면 랜덤 초기화

  const onDragStart = (e: React.DragEvent, itemId: string) => {
    e.dataTransfer.setData('itemId', itemId);
  };

  const onDrop = (e: React.DragEvent, targetBoxIdx: number | null) => {
    e.preventDefault();
    setDragOverBox(null);
    const itemId = e.dataTransfer.getData('itemId');
    if (!itemId) return;

    moveToBox(itemId, targetBoxIdx);
  };

  const moveToBox = (itemId: string, targetBoxIdx: number | null) => {
    setState(prev => {
      const newClusters = { ...prev.clusters };
      let newUnassigned = [...prev.unassigned];
      
      Object.keys(newClusters).forEach(k => {
        newClusters[Number(k)] = newClusters[Number(k)].filter(id => id !== itemId);
      });
      newUnassigned = newUnassigned.filter(id => id !== itemId);

      if (targetBoxIdx === null) {
        newUnassigned.push(itemId);
      } else {
        newClusters[targetBoxIdx].push(itemId);
      }
      return { ...prev, clusters: newClusters, unassigned: newUnassigned };
    });
  };

  const handleUnassign = (itemId: string) => {
    if (state.isComplete) return;
    moveToBox(itemId, null);
  };

  const handleFinish = async () => {
    if (state.unassigned.length > 0) {
      alert("상자에 모두 담아주세요!");
      return;
    }
    if (!state.testItem) return;

    setState(prev => ({ ...prev, isThinking: true }));
    const result = await getFeedback(
      state.currentLevel, 
      state.clusters, 
      state.currentItems,
      state.testItem
    );
    setState(prev => ({ 
      ...prev, 
      aiResponse: result, 
      isComplete: true, 
      isThinking: false 
    }));
  };

  const handleRetry = () => {
    setState(prev => ({
      ...prev,
      isComplete: false,
      aiResponse: null,
      showTest: false,
      isThinking: false
    }));
  };

  const restartGame = () => {
    setLevelIdx(0);
    setIsGameFinished(false);
  };

  const handleNextAction = () => {
    if (levelIdx < LEVELS.length - 1) {
      setLevelIdx(prev => prev + 1);
    } else {
      setIsGameFinished(true);
    }
  };

  const getGridColsClass = (count: number) => {
    switch (count) {
      case 2: return 'md:grid-cols-2';
      case 3: return 'md:grid-cols-3';
      case 4: return 'md:grid-cols-4';
      default: return 'md:grid-cols-1';
    }
  };

  if (isGameFinished) {
    return (
      <div className="min-h-screen p-6 md:p-12 flex flex-col items-center justify-center bg-[#FDFCF0] text-slate-800 animate-in fade-in zoom-in duration-500">
        <div className="bg-white p-12 md:p-20 rounded-[60px] shadow-2xl border-8 border-orange-400 text-center max-w-3xl w-full">
          <div className="text-[12rem] mb-8">🎓</div>
          <h1 className="text-6xl font-black text-orange-500 mb-6 tracking-tight">비지도학습 마스터!</h1>
          <p className="text-3xl text-slate-600 mb-12 leading-relaxed font-medium">
            축하합니다! 여러분 덕분에 꼬마 AI가 세상의 다양한 특징을 스스로 분류하는 법을 완벽하게 배웠어요.
          </p>
          <button 
            onClick={restartGame}
            className="w-full py-6 bg-orange-500 text-white rounded-[35px] text-4xl font-bold hover:bg-orange-600 transition-all shadow-2xl shadow-orange-200 active:scale-95"
          >
            처음부터 다시하기 🔄
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-10 flex flex-col items-center bg-[#FDFCF0] text-slate-800">
      <header className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-black text-orange-600 mb-2 tracking-tight">🤖 꼬마 AI 학습시키기</h1>
        <p className="text-2xl text-slate-500 font-bold">여러분이 분류하는 법을 가르쳐주세요!</p>
      </header>

      <div className="flex gap-3 mb-12">
        {LEVELS.map((_, i) => (
          <div key={i} className={`h-3 w-16 rounded-full transition-all duration-500 ${i <= levelIdx ? 'bg-orange-500 w-24' : 'bg-slate-200'}`} />
        ))}
      </div>

      <main className="w-full max-w-5xl space-y-8">
        <div className="bg-white/80 p-8 rounded-[40px] text-center border-2 border-orange-100 shadow-sm">
           <h2 className="text-4xl font-black text-slate-800 mb-3">{currentLevelData.title}</h2>
           <p className="text-2xl text-slate-600 font-medium leading-relaxed">{currentLevelData.description}</p>
        </div>

        {!state.isComplete && (
          <div 
            className="bg-white p-8 rounded-[40px] border-4 border-dashed border-orange-200 shadow-inner min-h-[160px] flex items-center justify-center"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(e, null)}
          >
            <div className="flex flex-wrap gap-6 justify-center">
              {state.unassigned.map(id => {
                const item = state.currentItems.find(i => i.id === id);
                return (
                  <div key={id} draggable onDragStart={(e) => onDragStart(e, id)}
                    className="text-7xl p-5 bg-orange-50 rounded-[30px] cursor-grab active:scale-90 transition-all hover:bg-orange-100 shadow-md hover:shadow-orange-200/50">
                    {item?.emoji}
                  </div>
                );
              })}
              {state.unassigned.length === 0 && <p className="text-3xl text-orange-500 font-black animate-pulse">상자 속에 모두 담았어요! 버튼을 눌러주세요.</p>}
            </div>
          </div>
        )}

        <div className={`grid grid-cols-1 ${getGridColsClass(currentLevelData.clusterCount)} gap-6`}>
          {(Object.entries(state.clusters) as [string, string[]][]).map(([idxStr, itemIds]) => {
            const idx = Number(idxStr);
            const isTarget = state.aiResponse?.targetBox === (idx + 1);
            return (
              <div key={idx}
                onDragOver={(e) => { e.preventDefault(); setDragOverBox(idx); }}
                onDragLeave={() => setDragOverBox(null)}
                onDrop={(e) => onDrop(e, idx)}
                className={`min-h-[220px] p-6 rounded-[45px] border-4 transition-all flex flex-col items-center relative ${
                  dragOverBox === idx ? 'bg-yellow-50 border-yellow-400 scale-105 shadow-2xl z-20' : 'bg-white border-blue-50 shadow-md'
                } ${state.showTest && isTarget ? 'ring-8 ring-green-400 ring-offset-4 bg-green-50/50' : ''}`}
              >
                <div className="bg-blue-600 text-white px-6 py-1.5 rounded-full text-xl font-black mb-5 z-10 shadow-lg">상자 {idx + 1}</div>
                <div className="flex flex-wrap gap-3 justify-center">
                  {itemIds.map(id => (
                    <button 
                      key={id} 
                      onClick={() => handleUnassign(id)}
                      className={`text-6xl p-2 rounded-2xl transition-all ${state.isComplete ? 'cursor-default' : 'hover:scale-125 hover:bg-red-50 hover:shadow-lg'}`}
                    >
                      {state.currentItems.find(i => i.id === id)?.emoji}
                    </button>
                  ))}
                  {state.showTest && isTarget && state.testItem && (
                    <div className="text-8xl animate-bounce border-4 border-green-500 rounded-3xl p-4 bg-white shadow-2xl z-20">
                      {state.testItem.emoji}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!state.isComplete ? (
          <button onClick={handleFinish} disabled={state.isThinking || state.unassigned.length > 0}
            className={`w-full py-6 rounded-[35px] text-4xl font-black text-white shadow-2xl transition-all ${
              state.unassigned.length > 0 ? 'bg-slate-300 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 active:scale-95 shadow-orange-200'
            }`}>
            {state.isThinking ? "AI가 규칙을 생각 중..." : "다 가르쳤어요!"}
          </button>
        ) : (
          <div className="space-y-6 animate-in slide-in-from-bottom duration-700">
            {state.aiResponse?.isConsistent === false ? (
              <div className="bg-white p-12 rounded-[50px] shadow-2xl border-4 border-red-200 flex flex-col items-center space-y-6">
                <div className="text-9xl">😵‍💫</div>
                <div className="text-center">
                  <h3 className="text-red-500 font-black text-4xl mb-4">규칙을 찾기 어려워요!</h3>
                  <p className="text-2xl text-slate-600 font-bold">분류가 조금 섞여있는 것 같아요. 제가 배우기 쉽게 다시 분류해주실 수 있나요?</p>
                </div>
                <button 
                  onClick={handleRetry}
                  className="w-full py-5 bg-red-500 text-white rounded-[30px] text-3xl font-black hover:bg-red-600 transition-all shadow-xl active:scale-95"
                >
                  다시 분류하기 🔄
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-white p-10 rounded-[50px] shadow-2xl border-l-[16px] border-blue-600 overflow-hidden">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-blue-100 rounded-2xl text-blue-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM216,200H40V56H216V200ZM176,128a48,48,0,1,1-48-48A48,48,0,0,1,176,128Z"></path></svg>
                    </div>
                    <div>
                      <h3 className="text-blue-600 font-black text-xl uppercase tracking-widest">AI가 발견한 분류 규칙</h3>
                      <span className="text-sm text-slate-400 font-bold italic underline decoration-blue-200">데이터 속에서 공통점을 찾아냈어요!</span>
                    </div>
                  </div>
                  <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
                    <p className="text-4xl font-black text-slate-800 leading-tight">
                      "{state.aiResponse?.rule}"
                    </p>
                  </div>
                </div>

                {!state.showTest ? (
                  <div className="bg-white p-12 rounded-[60px] shadow-2xl border-4 border-green-200 flex flex-col items-center space-y-8">
                    <div className="text-center">
                      <h3 className="text-green-600 font-black text-3xl mb-2">AI의 실력 테스트!</h3>
                      <p className="text-2xl text-slate-500 font-bold italic">위 규칙에 따라 새로운 데이터를 분류해볼까요?</p>
                    </div>
                    <div className="bg-green-50 p-10 rounded-[40px] border-4 border-green-100 shadow-inner flex flex-col items-center">
                      <div className="text-[10rem] mb-4 drop-shadow-xl">{state.testItem?.emoji}</div>
                      <div className="text-4xl font-black text-green-800">{state.testItem?.name}</div>
                    </div>
                    <button 
                      onClick={() => setState(s => ({ ...s, showTest: true }))}
                      className="w-full py-7 bg-green-500 text-white rounded-[40px] text-4xl font-black hover:bg-green-600 transition-all shadow-2xl shadow-green-200 active:scale-95"
                    >
                      AI의 판단 보기 📝
                    </button>
                  </div>
                ) : (
                  <div className="bg-white p-10 rounded-[50px] shadow-2xl border-t-[16px] border-green-500 animate-in zoom-in">
                    <div className="flex items-center gap-8 mb-8">
                      <span className="text-8xl">🤖</span>
                      <div>
                        <h3 className="text-green-600 font-black uppercase text-xl tracking-widest mb-1">판단 근거</h3>
                        <p className="text-3xl font-black text-slate-800 leading-snug">
                          "{state.testItem?.emoji} {state.testItem?.name}은(는) <span className="text-blue-600 underline decoration-[6px] underline-offset-8">{state.aiResponse?.targetBox}번 상자</span>가 딱이에요!"
                        </p>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-8 rounded-[35px] border-2 border-slate-100 mb-10">
                      <p className="text-2xl text-slate-700 font-bold leading-relaxed">이유: {state.aiResponse?.testReason}</p>
                    </div>
                    <button onClick={handleNextAction} className="w-full py-6 bg-blue-600 text-white rounded-[35px] text-4xl font-black hover:bg-blue-700 transition-all shadow-2xl active:scale-95">
                      {levelIdx < LEVELS.length - 1 ? "다음 학습으로 이동 🏃" : "전체 학습 완료! 🎓"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="mt-16 text-slate-300 text-lg font-black tracking-[0.3em] uppercase">
        Unsupervised Learning Playground
      </footer>
    </div>
  );
};

export default App;
