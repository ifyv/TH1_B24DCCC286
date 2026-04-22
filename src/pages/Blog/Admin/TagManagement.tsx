import React, { useRef, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns, ActionType } from '@ant-design/pro-table';
import { Button, Popconfirm, message, Modal, Form, Input, Badge } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { getTags, addTag, updateTag, deleteTag } from '../../../services/Blog/blog';
import type { Tag } from '../../../services/Blog/typings';

const TagManagement: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [form] = Form.useForm();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleCloseModal = () => {
    setModalVisible(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleFinish = async (values: any) => {
    try {
      if (editingId) {
        await updateTag(editingId, values);
        message.success('Cập nhật thẻ thành công!');
      } else {
        await addTag(values);
        message.success('Thêm thẻ mới thành công!');
      }
      handleCloseModal();
      actionRef.current?.reload();
    } catch (error) {
      message.error('Có lỗi xảy ra!');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTag(id);
      message.success('Xóa thẻ thành công!');
      actionRef.current?.reload();
    } catch (error) {
      message.error('Có lỗi xảy ra khi xóa!');
    }
  };

  const columns: ProColumns<Tag>[] = [
    {
      title: 'Trạng thái',
      dataIndex: 'index',
      valueType: 'indexBorder',
      width: 48,
    },
    {
      title: 'Tên thẻ (Tag)',
      dataIndex: 'name',
    },
    {
      title: 'Số bài viết sử dụng',
      dataIndex: 'usageCount',
      search: false,
      render: (_, record) => (
        <Badge
          count={record.usageCount}
          style={{ backgroundColor: '#52c41a' }}
        />
      ),
    },
    {
      title: 'Hành động',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        <Button
          key="edit"
          type="text"
          icon={<EditOutlined style={{ color: '#1890ff' }} />}
          onClick={() => {
            setEditingId(record.id);
            form.setFieldsValue(record);
            setModalVisible(true);
          }}
        />,
        <Popconfirm
          key="delete"
          title="Bạn có chắc chắn muốn xóa thẻ này? Lưu ý: Các bài viết chứa thẻ này sẽ bị xóa bỏ thẻ này."
          onConfirm={() => handleDelete(record.id)}
          okText="Có"
          cancelText="Không"
        >
          <Button type="text" danger icon={<DeleteOutlined />} disabled={record.usageCount > 0} title={record.usageCount > 0 ? "Không thể xoá Tag đang được sử dụng, vui lòng gỡ khỏi bài viết trước" : "Xoá"} />
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer>
      <ProTable<Tag>
        headerTitle="Danh sách thẻ (Tags)"
        actionRef={actionRef}
        rowKey="id"
        search={false}
        toolBarRender={() => [
          <Button
            key="button"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingId(null);
              form.resetFields();
              setModalVisible(true);
            }}
          >
            Thêm Mới
          </Button>,
        ]}
        request={async () => {
          const { success, data } = await getTags();
          return {
            data: data || [],
            success,
            total: (data || []).length,
          };
        }}
        columns={columns}
        pagination={{ pageSize: 15 }}
      />

      <Modal
        title={editingId ? 'Chỉnh sửa thẻ' : 'Thêm thẻ mới'}
        visible={modalVisible}
        onCancel={handleCloseModal}
        onOk={() => form.submit()}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="name"
            label="Tên thẻ"
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}
          >
            <Input placeholder="Ví dụ: React, UmiJS..." />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default TagManagement;
