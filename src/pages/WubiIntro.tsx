import { useState } from 'react';
import wubiImage from '../assets/wubi/wubi.PNG';
import wubiPracticeImage from '../assets/wubi/wubi_2.PNG';

const quizCharacters = [
  { character: '众', code: 'WWW' },
  { character: '仙', code: 'WM' },
  { character: '蓓', code: 'AWUK' },
  { character: '们', code: 'WU' },
  { character: '贡', code: 'AM' },
  { character: '闪', code: 'UW' },
  { character: '侣', code: 'WKK' },
  { character: '从', code: 'WW' },
  { character: '员', code: 'KM' },
  { character: '黄', code: 'AMW' },
];

function WubiIntro() {
  const [answers, setAnswers] = useState(() => quizCharacters.map(() => ''));
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | 'unanswered' | null>(null);
  const [incorrectCharacters, setIncorrectCharacters] = useState<string[]>([]);

  const handleQuizSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (answers.some((answer) => answer.trim() === '')) {
      setIncorrectCharacters([]);
      setFeedback('unanswered');
      return;
    }

    const incorrect = quizCharacters.filter(
      ({ code }, index) => answers[index].trim().toUpperCase() !== code,
    );
    setIncorrectCharacters(incorrect.map(({ character }) => character));
    setFeedback(incorrect.length === 0 ? 'correct' : 'incorrect');
  };

  return (
    <section className="others-page">
      <h1>五笔入门</h1>
      <p>五笔字型输入法最基本的概念就是，把一个汉字拆分成若干个字根，然后根据字根在键盘上的位置进行输入。</p>
      <img src={wubiImage} alt="五笔字根键位图" className="wubi-image" />
      <p>
        比如“部”字可以拆分成“立”、“口”、“阝”三个字根，然后根据上面的字根图片，可以发现这三个字根分别在U、K、B三个键上，所以输入“部”字就是U、K、B三个键。
      </p>
      <p>
        再比如“莫”字可以拆分成“艹”、“日”、“大”三个字根，然后根据上面的字根图片，可以发现这三个字根分别在A、J、D三个键上，所以输入“莫”字就是A、J、D三个键。
      </p>
      <p>
        再比如“借”字可以拆分成“亻”、“廿”、“日”三个字根，然后根据上面的字根图片，可以发现这三个字根分别在W、A、J三个键上，所以输入“借”字就是W、A、J三个键。
      </p>
      <section className="wubi-quiz" aria-labelledby="wubi-quiz-heading">
        <h2 id="wubi-quiz-heading">小练习</h2>
        <p>好啦！现在根据下面五个字母的字根，猜猜分别怎样打出下面的汉字吧。</p>
        <img src={wubiPracticeImage} alt="五笔输入练习题" className="wubi-image" />
        <form onSubmit={handleQuizSubmit}>
          <div className="wubi-quiz-characters">
            {quizCharacters.map(({ character }, index) => (
              <label className="wubi-quiz-character" key={character}>
                <span>{character}</span>
                <input
                  type="text"
                  value={answers[index]}
                  aria-label={`${character} 的五笔编码`}
                  autoComplete="off"
                  maxLength={4}
                  onChange={(event) => {
                    const nextAnswers = [...answers];
                    nextAnswers[index] = event.target.value;
                    setAnswers(nextAnswers);
                    setFeedback(null);
                    setIncorrectCharacters([]);
                  }}
                />
              </label>
            ))}
          </div>
          <button type="submit" className="wubi-quiz-submit">
            爷做完了
          </button>
          <p
            className={`wubi-quiz-feedback${feedback === 'incorrect' || feedback === 'unanswered' ? ' error' : ''}`}
            aria-live="polite"
          >
            {feedback === 'correct' && '全对！好棒！恭喜你，已经会用五笔打出自己的名字啦~~'}
            {feedback === 'incorrect' && `答案不正确的字：${incorrectCharacters.join('、')}，再试试看。`}
            {feedback === 'unanswered' && '请填写全部 10 个答案再提交。'}
          </p>
        </form>
      </section>
    </section>
  );
}

export default WubiIntro;
