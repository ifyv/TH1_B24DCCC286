import { useState, useEffect } from 'react';
import {
  Card,
  Input,
  Button,
  List,
  Modal,
  InputNumber,
  Typography,
  DatePicker,
  Space,
  message,
} from 'antd';
import moment from 'moment';

const { Text } = Typography;

interface StudySession {
  id: number;
  date: string;
  duration: number;
  note: string;
}

interface Subject {
  id: number;
  name: string;
  sessions: StudySession[];
  monthlyTarget: number;
}

const STORAGE_KEY = 'study_app_v2';

export default function Bai2() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [newSubject, setNewSubject] = useState('');

  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [date, setDate] = useState<moment.Moment | null>(moment());
  const [duration, setDuration] = useState<number>(1);
  const [note, setNote] = useState('');

  // LOAD LOCALSTORAGE
  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      setSubjects(JSON.parse(data));
    }
  }, []);

  // SAVE LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects));
  }, [subjects]);

  // THÊM MÔN
  const addSubject = () => {
    if (!newSubject.trim()) return;

    const newItem: Subject = {
      id: Date.now(),
      name: newSubject,
      sessions: [],
      monthlyTarget: 0,
    };

    setSubjects([...subjects, newItem]);
    setNewSubject('');
  };

  // XOÁ MÔN
  const deleteSubject = (id: number) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  // MỞ MODAL
  const openModal = (subject: Subject) => {
    setSelectedSubject(subject);
    setIsModalVisible(true);
  };

  // THÊM BUỔI HỌC
  const addSession = () => {
    if (!selectedSubject || !date) return;

    const newSession: StudySession = {
      id: Date.now(),
      date: date.format('DD/MM/YYYY'),
      duration,
      note,
    };

    const updated = subjects.map((s) =>
      s.id === selectedSubject.id
        ? { ...s, sessions: [...s.sessions, newSession] }
        : s
    );

    setSubjects(updated);
    setIsModalVisible(false);
    setNote('');
    setDuration(1);
    message.success('Đã thêm buổi học!');
  };

  // XOÁ BUỔI HỌC
  const deleteSession = (subjectId: number, sessionId: number) => {
    const updated = subjects.map((s) =>
      s.id === subjectId
        ? {
            ...s,
            sessions: s.sessions.filter((ss) => ss.id !== sessionId),
          }
        : s
    );
    setSubjects(updated);
  };

  // ĐẶT MỤC TIÊU
  const setTarget = (id: number, value: number | null) => {
    const updated = subjects.map((s) =>
      s.id === id ? { ...s, monthlyTarget: value || 0 } : s
    );
    setSubjects(updated);
  };

  // TÍNH TỔNG GIỜ TRONG THÁNG HIỆN TẠI
  const getMonthlyHours = (sessions: StudySession[]) => {
    const currentMonth = moment().month();
    const currentYear = moment().year();

    return sessions
      .filter((s) => {
        const d = moment(s.date, 'DD/MM/YYYY');
        return d.month() === currentMonth && d.year() === currentYear;
      })
      .reduce((sum, s) => sum + s.duration, 0);
  };

  return (
    <Card title=" Quản lý tiến độ học tập">
      <Space style={{ marginBottom: 10 }}>
        <Input
          placeholder="Nhập tên môn học"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
        />
        <Button type="primary" onClick={addSubject}>
          Thêm môn
        </Button>
      </Space>

      <List
        bordered
        dataSource={subjects}
        renderItem={(item) => {
          const total = getMonthlyHours(item.sessions);
          const achieved =
            item.monthlyTarget > 0 && total >= item.monthlyTarget;

          return (
            <List.Item>
              <div style={{ width: '100%' }}>
                <Text strong>{item.name}</Text>
                <br />
                Tổng giờ tháng này: {total}h
                <br />
                Mục tiêu:
                <InputNumber
                  min={0}
                  value={item.monthlyTarget}
                  onChange={(value) => setTarget(item.id, value)}
                />{' '}
                giờ
                <br />

                {item.monthlyTarget > 0 && (
                  <Text type={achieved ? 'success' : 'danger'}>
                    {achieved ? 'Đã đạt mục tiêu ' : 'Chưa đạt mục tiêu'}
                  </Text>
                )}

                <br />
                <Space style={{ marginTop: 8 }}>
                  <Button onClick={() => openModal(item)}>
                    Thêm buổi học
                  </Button>
                  <Button danger onClick={() => deleteSubject(item.id)}>
                    Xoá môn
                  </Button>
                </Space>

                {/* DANH SÁCH BUỔI HỌC */}
                <List
                  size="small"
                  dataSource={item.sessions}
                  renderItem={(session) => (
                    <List.Item
                      actions={[
                        <Button
                          danger
                          size="small"
                          onClick={() =>
                            deleteSession(item.id, session.id)
                          }
                        >
                          Xoá
                        </Button>,
                      ]}
                    >
                      {session.date} - {session.duration}h - {session.note}
                    </List.Item>
                  )}
                />
              </div>
            </List.Item>
          );
        }}
      />

      {/* MODAL */}
      <Modal
        title="Thêm buổi học"
        visible={isModalVisible}
        onOk={addSession}
        onCancel={() => setIsModalVisible(false)}
      >
        <DatePicker
          style={{ width: '100%', marginBottom: 10 }}
          value={date}
          onChange={(value) => setDate(value)}
        />

        <InputNumber
          min={1}
          value={duration}
          onChange={(value) => setDuration(value || 1)}
          style={{ width: '100%', marginBottom: 10 }}
        />

        <Input
          placeholder="Ghi chú"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </Modal>
    </Card>
  );
}