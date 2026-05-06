import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, Button } from 'antd';
import moment from 'moment';
import { Task } from '@/services/TaskManagement/taskService';

interface TaskFormProps {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  initialValues?: Task | null;
}

const { Option } = Select;

const TaskForm: React.FC<TaskFormProps> = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible && initialValues) {
      form.setFieldsValue({
        ...initialValues,
        deadline: initialValues.deadline ? moment(initialValues.deadline) : undefined,
      });
    } else if (visible && !initialValues) {
      form.resetFields();
    }
  }, [visible, initialValues, form]);

  const handleFinish = (values: any) => {
    onSubmit({
      ...values,
      deadline: values.deadline ? values.deadline.toISOString() : undefined,
    });
  };

  return (
    <Modal
      title={initialValues ? 'Chỉnh sửa Task' : 'Thêm mới Task'}
      visible={visible}
      onCancel={onCancel}
      footer={[
        <Button key="cancel" onClick={onCancel}>
          Hủy
        </Button>,
        <Button key="submit" type="primary" onClick={() => form.submit()}>
          Lưu
        </Button>,
      ]}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          name="name"
          label="Tên Task"
          rules={[{ required: true, message: 'Vui lòng nhập tên task!' }]}
        >
          <Input placeholder="Nhập tên task" />
        </Form.Item>
        <Form.Item name="description" label="Mô tả">
          <Input.TextArea placeholder="Nhập mô tả chi tiết" rows={3} />
        </Form.Item>
        <Form.Item
          name="deadline"
          label="Deadline"
          rules={[{ required: true, message: 'Vui lòng chọn thời hạn!' }]}
        >
          <DatePicker style={{ width: '100%' }} format="YYYY-MM-DD HH:mm:ss" showTime />
        </Form.Item>
        <Form.Item
          name="priority"
          label="Mức độ ưu tiên"
          rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên!' }]}
        >
          <Select placeholder="Chọn mức độ">
            <Option value="High">Cao</Option>
            <Option value="Medium">Trung bình</Option>
            <Option value="Low">Thấp</Option>
          </Select>
        </Form.Item>
        <Form.Item name="tags" label="Tags">
          <Select mode="tags" style={{ width: '100%' }} placeholder="Thêm tag cho task" />
        </Form.Item>
        {!initialValues && (
          <Form.Item name="status" label="Trạng thái ban đầu" initialValue="To Do">
            <Select>
              <Option value="To Do">Cần làm</Option>
              <Option value="In Progress">Đang làm</Option>
              <Option value="Done">Hoàn thành</Option>
            </Select>
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
};

export default TaskForm;
