import { useState, useEffect } from 'react';
import { Button, Input, List } from 'antd';

export default () => {
  const [list, setList] = useState<string[]>([]);
  const [value, setValue] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('khoikienthuc') || '[]');
    setList(data);
  }, []);

  const add = () => {
    const newList = [...list, value];
    setList(newList);
    localStorage.setItem('khoikienthuc', JSON.stringify(newList));
    setValue('');
  };

  const remove = (index: number) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
    localStorage.setItem('khoikienthuc', JSON.stringify(newList));
  };

  return (
    <div>
      <Input
        placeholder="Nhập khối kiến thức"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button onClick={add} style={{ marginTop: 10 }}>
        Thêm
      </Button>

      <List
        bordered
        dataSource={list}
        renderItem={(item, index) => (
          <List.Item
            actions={[<a onClick={() => remove(index)}>Xóa</a>]}
          >
            {item}
          </List.Item>
        )}
      />
    </div>
  );
};