import React, { useEffect, useState } from 'react';
import { Table, Tag, Button, Space, Input, Select, Popconfirm, Card } from 'antd';
import { PageContainer } from '@ant-design/pro-layout';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import moment from 'moment';
import { getTasks, deleteTask, updateTask, addTask, Task } from '@/services/TaskManagement/taskService';
import TaskForm from './components/TaskForm';

const { Option } = Select;

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const handleDelete = (id: string) => {
    deleteTask(id);
    setTasks(getTasks());
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingTask(null);
    setIsModalVisible(true);
  };

  const handleFormSubmit = (values: any) => {
    if (editingTask) {
      updateTask(editingTask.id, values);
    } else {
      addTask(values);
    }
    setTasks(getTasks());
    setIsModalVisible(false);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchName = task.name.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = statusFilter ? task.status === statusFilter : true;
    return matchName && matchStatus;
  });

  const columns = [
    {
      title: 'Tên Task',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      sorter: (a: Task, b: Task) => moment(a.deadline).valueOf() - moment(b.deadline).valueOf(),
      render: (text: string) => (
        <span style={{ color: moment(text).isBefore(moment()) ? 'red' : 'inherit' }}>
          {moment(text).format('DD/MM/YYYY HH:mm')}
        </span>
      ),
    },
    {
      title: 'Mức độ',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => {
        let color = 'green';
        if (priority === 'High') color = 'red';
        if (priority === 'Medium') color = 'orange';
        return <Tag color={color}>{priority}</Tag>;
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        let color = 'default';
        if (status === 'To Do') color = 'default';
        if (status === 'In Progress') color = 'processing';
        if (status === 'Done') color = 'success';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <>
          {tags?.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Task) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa task này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer
      title="Danh Sách Task"
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Thêm Task
        </Button>
      }
    >
      <Card bordered={false}>
        <div style={{ marginBottom: 16, display: 'flex', gap: 16 }}>
          <Input
            placeholder="Tìm kiếm theo tên"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <Select
            placeholder="Lọc theo trạng thái"
            allowClear
            style={{ width: 200 }}
            value={statusFilter}
            onChange={(value) => setStatusFilter(value)}
          >
            <Option value="To Do">Cần làm</Option>
            <Option value="In Progress">Đang làm</Option>
            <Option value="Done">Hoàn thành</Option>
          </Select>
        </div>

        <Table
          columns={columns}
          dataSource={filteredTasks}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <TaskForm
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onSubmit={handleFormSubmit}
        initialValues={editingTask}
      />
    </PageContainer>
  );
};

export default TaskList;
