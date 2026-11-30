import { useState } from 'react';

type Page = 'guessHero' | 'memoryChallenge' | 'learnCoding' | 'others' | 'wubiIntro';

type NavlinksProps = {
  activePage: Page | 'election';
  onSelect: (page: Page | 'election') => void;
};

function Navlinks({ activePage, onSelect }: NavlinksProps) {
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [isOthersOpen, setIsOthersOpen] = useState(false);

  return (
    <nav className="app-nav" aria-label="Main navigation">
      <div className="app-nav-dropdown">
        <button
          type="button"
          className={`app-nav-link${activePage === 'guessHero' || activePage === 'memoryChallenge' ? ' active' : ''}`}
          aria-current={activePage === 'guessHero' || activePage === 'memoryChallenge' ? 'page' : undefined}
          aria-expanded={isGameOpen}
          aria-haspopup="menu"
          onClick={() => setIsGameOpen((isOpen) => !isOpen)}
        >
          玩游戏
          <span className="app-nav-chevron" aria-hidden="true">⌄</span>
        </button>
        {isGameOpen && (
          <div className="app-nav-menu" role="menu" aria-label="玩游戏">
            <button
              type="button"
              className={`app-nav-menu-item${activePage === 'guessHero' ? ' active' : ''}`}
              role="menuitem"
              aria-current={activePage === 'guessHero' ? 'page' : undefined}
              onClick={() => {
                onSelect('guessHero');
                setIsGameOpen(false);
              }}
            >
              看图猜英雄
            </button>
            <button
              type="button"
              className={`app-nav-menu-item${activePage === 'memoryChallenge' ? ' active' : ''}`}
              role="menuitem"
              aria-current={activePage === 'memoryChallenge' ? 'page' : undefined}
              onClick={() => {
                onSelect('memoryChallenge');
                setIsGameOpen(false);
              }}
            >
              记忆力挑战
            </button>
          </div>
        )}
      </div>
      <button
        type="button"
        className={`app-nav-link${activePage === 'learnCoding' ? ' active' : ''}`}
        aria-current={activePage === 'learnCoding' ? 'page' : undefined}
        onClick={() => onSelect('learnCoding')}
      >
        学编程
      </button>
      <div className="app-nav-dropdown">
        <button
          type="button"
          className={`app-nav-link${activePage === 'others' || activePage === 'election' || activePage === 'wubiIntro' ? ' active' : ''}`}
          aria-current={activePage === 'others' || activePage === 'election' || activePage === 'wubiIntro' ? 'page' : undefined}
          aria-expanded={isOthersOpen}
          aria-haspopup="menu"
          onClick={() => {
            onSelect('others');
            setIsOthersOpen((isOpen) => !isOpen);
          }}
        >
          杂谈
          <span className="app-nav-chevron" aria-hidden="true">⌄</span>
        </button>
        {isOthersOpen && (
          <div className="app-nav-menu" role="menu" aria-label="杂谈">
            <button
              type="button"
              className={`app-nav-menu-item${activePage === 'election' ? ' active' : ''}`}
              role="menuitem"
              aria-current={activePage === 'election' ? 'page' : undefined}
              onClick={() => {
                onSelect('election');
                setIsOthersOpen(false);
              }}
            >
              枫丹大选
            </button>
            <button
              type="button"
              className={`app-nav-menu-item${activePage === 'wubiIntro' ? ' active' : ''}`}
              role="menuitem"
              aria-current={activePage === 'wubiIntro' ? 'page' : undefined}
              onClick={() => {
                onSelect('wubiIntro');
                setIsOthersOpen(false);
              }}
            >
              五笔入门
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navlinks;
