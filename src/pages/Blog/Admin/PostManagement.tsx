import React, { useRef, useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns, ActionType } from '@ant-design/pro-table';
import { Button, Popconfirm, message, Tag, Drawer, Form, Input, Select, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { getPosts, addPost, updatePost, deletePost, getTags } from '../../../services/Blog/blog';
import type { Post, Tag as TagType } from '../../../services/Blog/typings';
import moment from 'moment';

const PostManagement: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [form] = Form.useForm();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tags, setTags] = useState<TagType[]>([]);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const { success, data } = await getTags();
      if (success) {
        setTags(data);
      }
    } catch (error) {}
  };

  const handleCloseDrawer = () => {
    setDrawerVisible(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleFinish = async (values: any) => {
    try {
      if (editingId) {
        await updatePost(editingId, values);
        message.success('Cập nhật bài viết thành công!');
      } else {
        await addPost(values);
        message.success('Thêm bài viết thành công!');
      }
      handleCloseDrawer();
      actionRef.current?.reload();
    } catch (error) {
      message.error('Có lỗi xảy ra!');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePost(id);
      message.success('Xóa bài viết thành công!');
      actionRef.current?.reload();
    } catch (error) {
      message.error('Có lỗi xảy ra khi xóa!');
    }
  };

  const columns: ProColumns<Post>[] = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      order: 1,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      valueType: 'select',
      valueEnum: {
        Draft: { text: 'Bản nháp', status: 'Default' },
        Published: { text: 'Đã xuất bản', status: 'Success' },
      },
      order: 2,
    },
    {
      title: 'Thẻ',
      dataIndex: 'tagsDetail',
      hideInSearch: true,
      render: (_, record) => (
        <Space wrap size={[0, 4]}>
          {record.tagsDetail?.map(tag => (
            <Tag color="blue" key={tag.id}>{tag.name}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'views',
      hideInSearch: true,
      sorter: (a, b) => a.views - b.views,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      valueType: 'dateTime',
      hideInSearch: true,
      renderText: (text) => moment(text).format('DD/MM/YYYY HH:mm'),
    },
    {
      title: 'Hành động',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        <Button
          key="edit"
          type="text"
          icon={<EditOutlined style={{ color: '#1890ff' }}/>}
          onClick={() => {
            setEditingId(record.id);
            form.setFieldsValue(record);
            setDrawerVisible(true);
          }}
        />,
        <Popconfirm
          key="delete"
          title="Bạn có chắc chắn muốn xóa bài viết này?"
          onConfirm={() => handleDelete(record.id)}
          okText="Có"
          cancelText="Không"
        >
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>,
      ],
    },
  ];

  return (
    <PageContainer>
      <ProTable<Post>
        headerTitle="Danh sách bài viết"
        actionRef={actionRef}
        rowKey="id"
        search={{
          labelWidth: 100,
        }}
        toolBarRender={() => [
          <Button
            key="button"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingId(null);
              form.resetFields();
              setDrawerVisible(true);
            }}
          >
            Thêm Mới
          </Button>,
        ]}
        request={async (params) => {
          const { current, pageSize, title, status } = params;
          const { success, data, total } = await getPosts({ current, pageSize, title, status });
          return {
            data: data || [],
            success,
            total: total || 0,
          };
        }}
        columns={columns}
      />

      <Drawer
        title={editingId ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}
        width={700}
        onClose={handleCloseDrawer}
        visible={drawerVisible}
        bodyStyle={{ paddingBottom: 80 }}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
          >
            <Input placeholder="Nhập tiêu đề" />
          </Form.Item>
          <Form.Item
            name="slug"
            label="Slug (Đường dẫn)"
            rules={[{ required: true, message: 'Vui lòng nhập slug' }]}
          >
            <Input placeholder="ví-dụ-bai-viet" />
          </Form.Item>
          <Form.Item
            name="excerpt"
            label="Tóm tắt"
          >
            <Input.TextArea rows={3} placeholder="Mô tả ngắn gọn về bài viết" />
          </Form.Item>
          <Form.Item
            name="avatarUrl"
            label="URL Ảnh đại diện"
          >
            <Input placeholder="https://..." />
          </Form.Item>
          <Form.Item
            name="tags"
            label="Thẻ (Tags)"
          >
            <Select
              mode="multiple"
              placeholder="Chọn tags"
              options={tags.map(t => ({ label: t.name, value: t.id }))}
            />
          </Form.Item>
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
            initialValue="Draft"
          >
            <Select>
              <Select.Option value="Draft">Bản nháp</Select.Option>
              <Select.Option value="Published">Xuất bản</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="content"
            label="Nội dung (Markdown)"
            rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
          >
            <Input.TextArea rows={15} placeholder="Nhập nội dung markdown..." />
          </Form.Item>

          <div style={{ position: 'absolute', right: 0, bottom: 0, width: '100%', borderTop: '1px solid #e9e9e9', padding: '10px 16px', background: '#fff', textAlign: 'right', zIndex: 1 }}>
            <Button onClick={handleCloseDrawer} style={{ marginRight: 8 }}>Hủy</Button>
            <Button onClick={() => form.submit()} type="primary">Lưu</Button>
          </div>
        </Form>
      </Drawer>
    </PageContainer>
  );
};

export default PostManagement;
