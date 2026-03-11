import { useState } from 'react';
import { Card, Button, Space, List, Typography } from 'antd';

const { Text } = Typography;

type Choice = 'Kéo' | 'Búa' | 'Bao';

interface HistoryItem {
  player: Choice;
  computer: Choice;
  result: string;
}

export default function Bai1() {
  const choices: Choice[] = ['Kéo', 'Búa', 'Bao'];

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [result, setResult] = useState('');

  const getComputerChoice = () => {
    const index = Math.floor(Math.random() * 3);
    return choices[index];
  };

  const getResult = (player: Choice, computer: Choice) => {
    if (player === computer) return 'Hòa';

    if (
      (player === 'Kéo' && computer === 'Bao') ||
      (player === 'Búa' && computer === 'Kéo') ||
      (player === 'Bao' && computer === 'Búa')
    ) {
      return 'Thắng';
    }

    return 'Thua';
  };

  const playGame = (playerChoice: Choice) => {
    const computerChoice = getComputerChoice();
    const gameResult = getResult(playerChoice, computerChoice);

    setResult(
      `Bạn chọn ${playerChoice} - Máy chọn ${computerChoice} → ${gameResult}`
    );

    const newHistory: HistoryItem = {
      player: playerChoice,
      computer: computerChoice,
      result: gameResult,
    };

    setHistory([newHistory, ...history]);
  };

  return (
    <Card title="Trò chơi Oẳn Tù Tì">
      <Space style={{ marginBottom: 20 }}>
        <Button onClick={() => playGame('Kéo')}> Kéo</Button>
        <Button onClick={() => playGame('Búa')}> Búa</Button>
        <Button onClick={() => playGame('Bao')}> Bao</Button>
      </Space>

      <div style={{ marginBottom: 20 }}>
        <Text strong>{result}</Text>
      </div>

      <Card title=" Lịch sử ván đấu">
        <List
          bordered
          dataSource={history}
          renderItem={(item, index) => (
            <List.Item>
              Ván {history.length - index}: Bạn {item.player} | Máy{' '}
              {item.computer} → {item.result}
            </List.Item>
          )}
        />
      </Card>
    </Card>
  );
}