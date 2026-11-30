import { useEffect, useState } from 'react';

type Card = {
  id: number;
  symbol: string;
};

const symbols = ['🍎', '🚀', '🐱', '🌙', '🎈', '🍀'];

function createCards(): Card[] {
  const cards = symbols.flatMap((symbol, index) => [
    { id: index * 2, symbol },
    { id: index * 2 + 1, symbol },
  ]);

  for (let index = cards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]];
  }

  return cards;
}

function MemoryChallenge() {
  const [cards, setCards] = useState(createCards);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (flippedCards.length !== 2) {
      return;
    }

    const [first, second] = flippedCards;
    const timer = window.setTimeout(() => {
      if (cards[first].symbol === cards[second].symbol) {
        setMatchedCards((matched) => [...matched, first, second]);
      }
      setFlippedCards([]);
    }, 700);

    return () => window.clearTimeout(timer);
  }, [cards, flippedCards]);

  const flipCard = (index: number) => {
    if (
      flippedCards.length === 2 ||
      flippedCards.includes(index) ||
      matchedCards.includes(index)
    ) {
      return;
    }

    setFlippedCards((flipped) => [...flipped, index]);
    if (flippedCards.length === 1) {
      setMoves((count) => count + 1);
    }
  };

  const restart = () => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
  };

  const isComplete = matchedCards.length === cards.length;

  return (
    <section className="memory-challenge-page">
      <header className="memory-challenge-header">
        <p className="memory-challenge-eyebrow">记忆小游戏</p>
        <h1>记忆力挑战</h1>
        <p>翻开卡片，找出所有相同的图案吧！</p>
      </header>
      <div className="memory-challenge-status" aria-live="polite">
        <span>翻牌次数：{moves}</span>
        {isComplete && <strong>挑战完成！</strong>}
        <button type="button" onClick={restart}>重新开始</button>
      </div>
      <div className="memory-challenge-grid" aria-label="记忆配对卡片">
        {cards.map((card, index) => {
          const isVisible = flippedCards.includes(index) || matchedCards.includes(index);

          return (
            <button
              key={card.id}
              type="button"
              className={`memory-challenge-card${isVisible ? ' revealed' : ''}${matchedCards.includes(index) ? ' matched' : ''}`}
              aria-label={isVisible ? `卡片 ${index + 1}：${card.symbol}` : `翻开第 ${index + 1} 张卡片`}
              aria-pressed={isVisible}
              onClick={() => flipCard(index)}
              disabled={matchedCards.includes(index)}
            >
              {isVisible ? card.symbol : '?'}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default MemoryChallenge;
