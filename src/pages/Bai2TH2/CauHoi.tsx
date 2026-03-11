import { useState, useEffect } from 'react';
import { Button, Input, Select, Table } from 'antd';

export default () => {
  const [list, setList] = useState<any[]>([]);
  const [monhoc, setMonhoc] = useState('');
  const [noidung, setNoidung] = useState('');
  const [mucdo, setMucdo] = useState('');
  const [khoi, setKhoi] = useState('');

  const [monList, setMonList] = useState<any[]>([]);
  const [khoiList, setKhoiList] = useState<string[]>([]);

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem('cauhoi') || '[]'));
    setMonList(JSON.parse(localStorage.getItem('monhoc') || '[]'));
    setKhoiList(JSON.parse(localStorage.getItem('khoikienthuc') || '[]'));
  }, []);

  const add = () => {
    const newItem = { monhoc, noidung, mucdo, khoi };
    const newList = [...list, newItem];
    setList(newList);
    localStorage.setItem('cauhoi', JSON.stringify(newList));
  };

  const columns = [
    { title: 'Môn', dataIndex: 'monhoc' },
    { title: 'Câu hỏi', dataIndex: 'noidung' },
    { title: 'Mức độ', dataIndex: 'mucdo' },
    { title: 'Khối', dataIndex: 'khoi' },
  ];

  return (
    <div>
      <Select
        placeholder="Chọn môn"
        style={{ width: 200 }}
        onChange={(v) => setMonhoc(v)}
      >
        {monList.map((m) => (
          <Select.Option key={m.ma} value={m.ten}>{m.ten}</Select.Option>
        ))}
      </Select>

      <Input
        placeholder="Nội dung câu hỏi"
        onChange={(e) => setNoidung(e.target.value)}
      />

      <Select
        placeholder="Mức độ"
        style={{ width: 200 }}
        onChange={(v) => setMucdo(v)}
      >
        <Select.Option value="Dễ">Dễ</Select.Option>
        <Select.Option value="Trung bình">Trung bình</Select.Option>
        <Select.Option value="Khó">Khó</Select.Option>
        <Select.Option value="Rất khó">Rất khó</Select.Option>
      </Select>

      <Select
        placeholder="Khối kiến thức"
        style={{ width: 200 }}
        onChange={(v) => setKhoi(v)}
      >
        {khoiList.map((k) => (
          <Select.Option key={k}>{k}</Select.Option>
        ))}
      </Select>

      <Button onClick={add}>Thêm câu hỏi</Button>

      <Table dataSource={list} columns={columns} rowKey={(r, i) => i!} />
    </div>
  );
};