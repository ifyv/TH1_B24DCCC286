import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns } from '@ant-design/pro-table';
import { Button, Popconfirm, Avatar, Modal, Form, Input, InputNumber, Select, Rate } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { Destination } from '@/models/travel';

const { Option } = Select;
const { TextArea } = Input;

const DestinationsAdmin: React.FC = () => {
	const { destinations, addDestination, updateDestination, deleteDestination } = useModel('travel');
	
	const [form] = Form.useForm();
	const [visible, setVisible] = useState(false);
	const [editingRecord, setEditingRecord] = useState<Destination | null>(null);

	const handleOpen = (record?: Destination) => {
		if (record) {
			setEditingRecord(record);
			form.setFieldsValue(record);
		} else {
			setEditingRecord(null);
			form.resetFields();
			form.setFieldsValue({ rating: 5, type: 'Biển' });
		}
		setVisible(true);
	};

	const handleSubmit = () => {
		form.validateFields().then(values => {
			if (editingRecord) {
				updateDestination(editingRecord.id, values as Destination);
			} else {
				addDestination(values as Destination);
			}
			setVisible(false);
		});
	};

	const columns: ProColumns<Destination>[] = [
		{ title: 'Ảnh', dataIndex: 'image', hideInSearch: true, render: (_, r) => <Avatar src={r.image} shape="square" size="large" /> },
		{ title: 'Tên Địa Điểm', dataIndex: 'name' },
		{ title: 'Loại hình', dataIndex: 'type', valueEnum: { 'Biển': { text: 'Biển' }, 'Núi': { text: 'Núi' }, 'Thành phố': { text: 'Thành phố' } } },
		{ title: 'Thời gian tham quan (giờ)', dataIndex: 'timeToVisitHrs', hideInSearch: true },
		{ title: 'Tổng chi cơ bản', hideInSearch: true, render: (_, r) => ((r.foodCost + r.stayCost + r.moveCost).toLocaleString() + ' đ') },
		{ title: 'Rating', dataIndex: 'rating', hideInSearch: true, render: (_, r) => <Rate disabled defaultValue={r.rating} style={{ fontSize: 12 }} /> },
		{
			title: 'Thao tác',
			valueType: 'option',
			render: (_, record) => [
				<a key="edit" onClick={() => handleOpen(record)}>Sửa</a>,
				<Popconfirm key="delete" title="Xóa?" onConfirm={() => deleteDestination(record.id)}>
					<a style={{ color: 'red' }}>Xóa</a>
				</Popconfirm>
			]
		}
	];

	return (
		<PageContainer>
			<ProTable<Destination>
				headerTitle="Quản Lý Điểm Đến"
				dataSource={destinations}
				rowKey="id"
				search={{ labelWidth: 'auto' }}
				toolBarRender={() => [
					<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>Thêm Điểm Đến</Button>
				]}
				columns={columns}
			/>

			<Modal title={editingRecord ? "Sửa Điểm Đến" : "Thêm Điểm Đến"} visible={visible} onOk={handleSubmit} onCancel={() => setVisible(false)} destroyOnClose>
				<Form form={form} layout="vertical">
					<Form.Item name="name" label="Tên Địa Điểm" rules={[{ required: true }]}><Input /></Form.Item>
					<Form.Item name="type" label="Loại hình"><Select><Option value="Biển">Biển</Option><Option value="Núi">Núi</Option><Option value="Thành phố">Thành phố</Option></Select></Form.Item>
					<Form.Item name="image" label="URL Hình ảnh" rules={[{ required: true }]}><Input /></Form.Item>
					<Form.Item name="description" label="Mô tả"><TextArea rows={3} /></Form.Item>
					
					<div style={{ display: 'flex', gap: 16 }}>
						<Form.Item name="timeToVisitHrs" label="T.Gian (Giờ)"><InputNumber min={1} /></Form.Item>
						<Form.Item name="rating" label="Đánh giá"><InputNumber min={1} max={5} step={0.1} /></Form.Item>
					</div>

					<div style={{ display: 'flex', gap: 16 }}>
						<Form.Item name="foodCost" label="Phí Ăn Uống (đ)"><InputNumber min={0} step={10000} style={{ width: '100%' }} /></Form.Item>
						<Form.Item name="stayCost" label="Phí Lưu Trú (đ)"><InputNumber min={0} step={10000} style={{ width: '100%' }} /></Form.Item>
						<Form.Item name="moveCost" label="Phí Di Chuyển (đ)"><InputNumber min={0} step={10000} style={{ width: '100%' }} /></Form.Item>
					</div>
				</Form>
			</Modal>
		</PageContainer>
	);
};

export default DestinationsAdmin;