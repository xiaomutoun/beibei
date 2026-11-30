import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('opens the guessing game from the first navigation dropdown', () => {
  render(<App />);

  expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /玩游戏/i }));
  fireEvent.click(screen.getByRole('menuitem', { name: /看图猜英雄/i }));

  expect(screen.getByText(/看图猜英雄/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /玩游戏/i })).toHaveAttribute('aria-current', 'page');
});

test('opens and plays the memory challenge from the game dropdown', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /玩游戏/i }));
  fireEvent.click(screen.getByRole('menuitem', { name: /记忆力挑战/i }));

  expect(screen.getByRole('heading', { name: /记忆力挑战/i })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /翻开第/i })).toHaveLength(12);

  fireEvent.click(screen.getByRole('button', { name: /翻开第 1 张卡片/i }));
  expect(screen.getByRole('button', { name: /卡片 1：/i })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('翻牌次数：0')).toBeInTheDocument();
});

test('opens the coding tutorials from the navigation', () => {
  const { container } = render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /学编程/i }));

  expect(screen.getByRole('heading', { name: /人生苦短 我用Python/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /一分钟入门编程/i })).toBeInTheDocument();
  expect(container.querySelector('.learn-coding-quiz-codeblock')).toHaveTextContent('<填空1>');
  expect(screen.getAllByText(/print/).length).toBeGreaterThan(0);
  expect(container.querySelectorAll('.learn-coding-example')).toHaveLength(5);
  expect(container.querySelector('.learn-coding-codeblock code')).toHaveClass('language-python');
  expect(screen.getByRole('textbox', { name: /填空 1/i })).toBeInTheDocument();
  expect(screen.getAllByRole('textbox')).toHaveLength(5);
});

test('opens the Election page from the Others dropdown', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /杂谈/i }));
  fireEvent.click(screen.getByRole('menuitem', { name: /election/i }));

  expect(screen.getByRole('heading', { name: /枫丹独家报道：水之国的最后一场审判/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /第一幕：最高审判官的宣告/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /第二幕：蒸汽鸟报的头版/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /第三幕：候选人的资格/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /枫丹总统选举资格法案/i })).toBeInTheDocument();
  expect(screen.queryAllByRole('article')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: /下一幕：爷来看看都有谁来参选/i }));
  expect(screen.getAllByRole('article')).toHaveLength(5);
  fireEvent.click(screen.getByRole('button', { name: /返回故事/i }));
  expect(screen.getByRole('heading', { name: /第一幕：最高审判官的宣告/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /杂谈/i })).toHaveAttribute('aria-current', 'page');
});

test('opens the Wubi introduction from the Others dropdown', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /杂谈/i }));
  fireEvent.click(screen.getByRole('menuitem', { name: /五笔入门/i }));

  expect(screen.getByRole('heading', { name: /五笔入门/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /小练习/i })).toBeInTheDocument();
  const expectedAnswers = ['WWW', 'WM', 'AWUK', 'WU', 'AM', 'UW', 'WKK', 'WW', 'KM', 'AMW'];
  const characters = ['众', '仙', '蓓', '们', '贡', '闪', '侣', '从', '员', '黄'];
  const answerInputs = characters.map((character) =>
    screen.getByRole('textbox', { name: `${character} 的五笔编码` }),
  );
  expect(answerInputs).toHaveLength(10);
  fireEvent.click(screen.getByRole('button', { name: /检查答案/i }));
  expect(screen.getByText('请填写全部 10 个答案再提交。')).toBeInTheDocument();

  answerInputs.forEach((input, index) => {
    fireEvent.change(input, {
      target: { value: index === 0 ? 'wrong' : expectedAnswers[index] },
    });
  });
  fireEvent.click(screen.getByRole('button', { name: /检查答案/i }));
  expect(screen.getByText('答案不正确的字：众，再试试看。')).toBeInTheDocument();

  fireEvent.change(answerInputs[0], { target: { value: expectedAnswers[0] } });
  fireEvent.click(screen.getByRole('button', { name: /检查答案/i }));
  expect(screen.getByText(/全对！好棒！恭喜你/i)).toBeInTheDocument();

  expect(screen.getByRole('button', { name: /杂谈/i })).toHaveAttribute('aria-current', 'page');
});

test('requires all five answers and reports whether they are correct', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /学编程/i }));
  fireEvent.click(screen.getByRole('button', { name: /检查答案/i }));
  expect(screen.getByText(/请填写全部 5 个空/i)).toBeInTheDocument();

  const inputs = screen.getAllByRole('textbox');
  ['2020', 'EDG', '2022', 'BLG', 'wrong'].forEach((answer, index) => {
    fireEvent.change(inputs[index], { target: { value: answer } });
  });
  fireEvent.click(screen.getByRole('button', { name: /检查答案/i }));
  expect(screen.getByText('Think again!')).toBeInTheDocument();

  fireEvent.change(inputs[4], { target: { value: 'T1' } });
  fireEvent.click(screen.getByRole('button', { name: /检查答案/i }));
  expect(screen.getByText('Congratulations! All answers are correct!')).toBeInTheDocument();
});
