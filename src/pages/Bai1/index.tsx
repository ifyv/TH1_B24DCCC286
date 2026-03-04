import { useState } from 'react';
import { Card, InputNumber, Button, Typography } from 'antd';

const { Text } = Typography;

export default function Bai1() {
  const [randomNumber, setRandomNumber] = useState<number>(
    Math.floor(Math.random() * 100) + 1
  );

  const [guess, setGuess] = useState<number | null>(null);
  const [message, setMessage] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(10);
  const [gameOver, setGameOver] = useState<boolean>(false);

  const handleGuess = () => {
    if (gameOver) return;

    if (guess === null) {
      setMessage('Vui lòng nhập số!');
      return;
    }

    if (guess === randomNumber) {
      setMessage(' Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
      return;
    }

    if (attempts - 1 === 0) {
      setMessage(` Bạn đã hết lượt! Số đúng là ${randomNumber}`);
      setAttempts(0);
      setGameOver(true);
      return;
    }

    if (guess < randomNumber) {
      setMessage('⬆ Bạn đoán quá thấp!');
    } else {
      setMessage('⬇ Bạn đoán quá cao!');
    }

    setAttempts(attempts - 1);
  };

  const handleReset = () => {
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
    setGuess(null);
    setMessage('');
    setAttempts(10);
    setGameOver(false);
  };

  return (
    <Card title=" Game Đoán Số" style={{ maxWidth: 500 }}>
      <p>Hệ thống đã chọn một số từ 1 đến 100.</p>
      <p>Bạn còn <Text strong>{attempts}</Text> lượt.</p>

      <InputNumber
        min={1}
        max={100}
        value={guess}
        onChange={(value) => setGuess(value)}
        style={{ width: '100%', marginBottom: 10 }}
        disabled={gameOver}
      />

      <Button type="primary" onClick={handleGuess} disabled={gameOver}>
        Đoán
      </Button>

      <Button style={{ marginLeft: 10 }} onClick={handleReset}>
        Chơi lại
      </Button>

      <div style={{ marginTop: 15 }}>
        <Text>{message}</Text>
      </div>
    </Card>
  );
}