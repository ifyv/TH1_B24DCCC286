import React, { useEffect, useState } from 'react';
import { Card, Col, Row, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, ProjectOutlined } from '@ant-design/icons';
import { getTasks, seedMockTasks, Task } from '@/services/TaskManagement/taskService';
import { PageContainer } from '@ant-design/pro-layout';
import moment from 'moment';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    seedMockTasks();
    setTasks(getTasks());
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'Done').length;
  const overdueTasks = tasks.filter(
    (t) => t.status !== 'Done' && moment(t.deadline).isBefore(moment(), 'day'),
  ).length;

  return (
    <PageContainer title="Dashboard Thống Kê">
      <Row gutter={[16, 16]}>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Statistic
              title="Tổng số Task"
              value={totalTasks}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#1890ff', fontWeight: 'bold' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Statistic
              title="Task Hoàn Thành"
              value={completedTasks}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a', fontWeight: 'bold' }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card bordered={false} style={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <Statistic
              title="Task Quá Hạn"
              value={overdueTasks}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#cf1322', fontWeight: 'bold' }}
            />
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default Dashboard;
