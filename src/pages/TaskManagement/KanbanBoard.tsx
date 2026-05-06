import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Tag, Typography, Button, Space } from 'antd';
import { PageContainer } from '@ant-design/pro-layout';
import { PlusOutlined, ClockCircleOutlined } from '@ant-design/icons';
import moment from 'moment';
import { getTasks, saveTasks, Task, addTask } from '@/services/TaskManagement/taskService';
import TaskForm from './components/TaskForm';

const { Title, Text } = Typography;

const columns = [
  { id: 'To Do', title: 'Cần làm', color: '#f0f2f5' },
  { id: 'In Progress', title: 'Đang làm', color: '#e6f7ff' },
  { id: 'Done', title: 'Hoàn thành', color: '#f6ffed' },
];

const priorityColor: Record<string, string> = {
  High: 'red',
  Medium: 'orange',
  Low: 'green',
};

const KanbanBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const newTasks = [...tasks];
    const taskIndex = newTasks.findIndex((t) => t.id === draggableId);
    if (taskIndex > -1) {
      newTasks[taskIndex].status = destination.droppableId as Task['status'];
      setTasks(newTasks);
      saveTasks(newTasks);
    }
  };

  const handleAddTask = (values: any) => {
    const newTask = addTask(values);
    setTasks([...tasks, newTask]);
    setIsModalVisible(false);
  };

  return (
    <PageContainer
      title="Kanban Board"
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
          Thêm Task
        </Button>
      }
    >
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px' }}>
          {columns.map((col) => (
            <div
              key={col.id}
              style={{
                flex: 1,
                minWidth: '300px',
                backgroundColor: col.color,
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Title level={4} style={{ marginBottom: '16px' }}>
                {col.title} <Tag color="blue">{tasks.filter((t) => t.status === col.id).length}</Tag>
              </Title>
              <Droppable droppableId={col.id}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{ flexGrow: 1, minHeight: '500px' }}
                  >
                    {tasks
                      .filter((t) => t.status === col.id)
                      .map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              style={{
                                marginBottom: '12px',
                                borderRadius: '8px',
                                boxShadow: snapshot.isDragging
                                  ? '0 4px 12px rgba(0,0,0,0.15)'
                                  : '0 1px 4px rgba(0,0,0,0.05)',
                                ...provided.draggableProps.style,
                              }}
                              bodyStyle={{ padding: '12px' }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                <Text strong style={{ fontSize: '16px' }}>{task.name}</Text>
                                <Tag color={priorityColor[task.priority]}>{task.priority}</Tag>
                              </div>
                              <Text type="secondary" style={{ display: 'block', marginBottom: '8px' }}>
                                {task.description}
                              </Text>
                              <Space wrap style={{ marginBottom: '8px' }}>
                                {task.tags?.map((tag) => (
                                  <Tag key={tag}>{tag}</Tag>
                                ))}
                              </Space>
                              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center' }}>
                                <ClockCircleOutlined style={{ marginRight: '4px', color: '#8c8c8c' }} />
                                <Text
                                  type="secondary"
                                  style={{
                                    color:
                                      task.status !== 'Done' && moment(task.deadline).isBefore(moment())
                                        ? 'red'
                                        : undefined,
                                  }}
                                >
                                  {moment(task.deadline).format('DD/MM/YYYY HH:mm')}
                                </Text>
                              </div>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
      <TaskForm
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onSubmit={handleAddTask}
      />
    </PageContainer>
  );
};

export default KanbanBoard;
