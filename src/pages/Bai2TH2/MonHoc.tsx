import { useState, useEffect } from 'react';
import { Button, Input, Table } from 'antd';

export default () => {
  const [list, setList] = useState<any[]>([]);
  const [ma, setMa] = useState('');
  const [ten, setTen] = useState('');
  const [tinchi, setTinchi] = useState('');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('monhoc') || '[]');
    setList(data);
  }, []);

  const add = () => {
    const newItem = { ma, ten, tinchi };
    const newList = [...list, newItem];
    setList(newList);
    localStorage.setItem('monhoc', JSON.stringify(newList));
  };

  const columns = [
    { title: 'Mã môn', dataIndex: 'ma' },
    { title: 'Tên môn', dataIndex: 'ten' },
    { title: 'Số tín chỉ', dataIndex: 'tinchi' },
  ];

  return (
    <div>
      <Input placeholder="Mã môn" onChange={(e) => setMa(e.target.value)} />
      <Input placeholder="Tên môn" onChange={(e) => setTen(e.target.value)} />
      <Input placeholder="Số tín chỉ" onChange={(e) => setTinchi(e.target.value)} />

      <Button onClick={add} style={{ marginTop: 10 }}>
        Thêm môn
      </Button>

      <Table dataSource={list} columns={columns} rowKey="ma" />
    </div>
  );
};