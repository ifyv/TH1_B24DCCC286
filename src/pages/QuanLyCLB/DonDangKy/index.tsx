import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns } from '@ant-design/pro-table';
import { Button, Tag, Space, Modal, Input, message, Form, Select, Timeline, Drawer } from 'antd';
import { useModel } from 'umi';
import { Application } from '@/models/club';

const { TextArea } = Input;
const { Option } = Select;

const DonDangKy: React.FC = () => {
	const { applications, clubs, processApplications, actionLogs, loadData, addApplication, saveApps } = useModel('club');
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
	const [rejectModalOpen, setRejectModalOpen] = useState(false);
	const [rejectReason, setRejectReason] = useState('');
	const [historyOpen, setHistoryOpen] = useState(false);

	// Basic Create/Edit State
	const [form] = Form.useForm();
	const [formVisible, setFormVisible] = useState(false);
	const [editingApp, setEditingApp] = useState<Application | undefined>(undefined);

	const handleApprove = (ids: string[]) => {
		processApplications(ids, 'Approved');
		message.success(`Đã duyệt ${ids.length} đơn!`);
		setSelectedRowKeys([]);
	};

	const handleRejectWithReason = () => {
		if (!rejectReason.trim()) {
			message.error('Vui lòng nhập lý do từ chối!');
			return;
		}
		processApplications(selectedRowKeys as string[], 'Rejected', rejectReason);
		message.success(`Đã từ chối ${selectedRowKeys.length} đơn!`);
		setRejectModalOpen(false);
		setRejectReason('');
		setSelectedRowKeys([]);
	};

	const handleSingleReject = (id: string) => {
		setSelectedRowKeys([id]);
		setRejectModalOpen(true);
	};

	// Save App Form
	const onSaveApp = (values: any) => {
		if (editingApp) { // update
			const apps = JSON.parse(localStorage.getItem('club_applications') || '[]');
			const updated = apps.map((a: Application) => a.id === editingApp.id ? { ...a, ...values } : a);
			localStorage.setItem('club_applications', JSON.stringify(updated));
			loadData();
		} else { // create
			addApplication({ ...values, status: 'Pending' });
		}
		setFormVisible(false);
	}
	
	const deleteApp = (id: string) => {
		const apps = JSON.parse(localStorage.getItem('club_applications') || '[]');
		const updated = apps.filter((a: Application) => a.id !== id);
		localStorage.setItem('club_applications', JSON.stringify(updated));
		loadData();
	};

	const columns: ProColumns<Application>[] = [
		{ title: 'Họ tên', dataIndex: 'fullName' },
		{ title: 'Email', dataIndex: 'email', hideInSearch: true },
		{ title: 'SĐT', dataIndex: 'phone', hideInSearch: true },
		{
			title: 'Câu Lạc Bộ',
			dataIndex: 'clubId',
			valueEnum: clubs.reduce((acc, c) => ({ ...acc, [c.id]: { text: c.name } }), {}),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			valueEnum: {
				Pending: { text: 'Pending', status: 'Processing' },
				Approved: { text: 'Approved', status: 'Success' },
				Rejected: { text: 'Rejected', status: 'Error' },
			},
		},
		{
			title: 'Ghi chú',
			dataIndex: 'rejectReason',
			hideInSearch: true,
			render: (_, record) => record.rejectReason || '-',
		},
		{
			title: 'Thao tác',
			valueType: 'option',
			render: (_, record) => (
				<Space>
					{record.status === 'Pending' && (
						<>
							<a onClick={() => handleApprove([record.id])}>Duyệt</a>
							<a style={{ color: 'red' }} onClick={() => handleSingleReject(record.id)}>Từ chối</a>
						</>
					)}
					<a onClick={() => { setEditingApp(record); setFormVisible(true); }}>Sửa</a>
					<a style={{ color: 'red' }} onClick={() => deleteApp(record.id)}>Xóa</a>
				</Space>
			),
		},
	];

	return (
		<PageContainer>
			<ProTable<Application>
				headerTitle="Danh sách Đơn Đăng Ký"
				actionRef={null}
				rowKey="id"
				search={{ labelWidth: 120 }}
				dataSource={applications}
				rowSelection={{
					selectedRowKeys,
					onChange: (keys) => setSelectedRowKeys(keys),
					getCheckboxProps: (record) => ({
						disabled: record.status !== 'Pending',
					}),
				}}
				tableAlertRender={({ selectedRowKeys }) => (
					<Space>
						<span>Đã chọn {selectedRowKeys.length} đơn</span>
						<Button type="primary" size="small" onClick={() => handleApprove(selectedRowKeys as string[])}>
							Duyệt {selectedRowKeys.length} đơn đã chọn
						</Button>
						<Button danger size="small" onClick={() => setRejectModalOpen(true)}>
							Không duyệt {selectedRowKeys.length} đơn đã chọn
						</Button>
					</Space>
				)}
				tableAlertOptionRender={() => (
					<a onClick={() => setSelectedRowKeys([])}>Clear</a>
				)}
				toolBarRender={() => [
					<Button key="history" onClick={() => setHistoryOpen(true)}>Xem Lịch sử thao tác</Button>,
					<Button key="add" type="primary" onClick={() => { setEditingApp(undefined); setFormVisible(true); }}>Thêm Đơn</Button>,
				]}
				columns={columns}
			/>

			<Modal
				title="Nhập lý do từ chối"
				open={rejectModalOpen}
				onOk={handleRejectWithReason}
				onCancel={() => { setRejectModalOpen(false); setRejectReason(''); setSelectedRowKeys([]); }}
			>
				<TextArea
					rows={4}
					value={rejectReason}
					onChange={e => setRejectReason(e.target.value)}
					placeholder="Bắt buộc nhập lý do từ chối..."
				/>
			</Modal>
			
			<Drawer title="Lịch sử thao tác" placement="right" onClose={() => setHistoryOpen(false)} open={historyOpen} width={400}>
				<Timeline>
					{actionLogs.map(log => {
						const appName = applications.find(a => a.id === log.applicationId)?.fullName || 'Đơn ẩn';
						return (
							<Timeline.Item key={log.id} color={log.action === 'Approved' ? 'green' : 'red'}>
								<p><b>{log.actor}</b> đã {log.action} đơn của <b>{appName}</b></p>
								<p>Vào lúc: {new Date(log.timestamp).toLocaleString('vi-VN')}</p>
								{log.reason && <p>Lý do: {log.reason}</p>}
							</Timeline.Item>
						);
					})}
				</Timeline>
			</Drawer>

			<Modal title={editingApp ? "Chỉnh sửa đơn" : "Thêm đơn"} open={formVisible} onOk={() => form.submit()} onCancel={() => setFormVisible(false)} destroyOnClose>
				<Form form={form} layout="vertical" onFinish={onSaveApp} initialValues={editingApp}>
					<Form.Item name="fullName" label="Họ tên" rules={[{ required: true }]}><Input /></Form.Item>
					<Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>
					<Form.Item name="phone" label="Số điện thoại"><Input /></Form.Item>
					<Form.Item name="gender" label="Giới tính"><Select><Option value="Nam">Nam</Option><Option value="Nữ">Nữ</Option></Select></Form.Item>
					<Form.Item name="address" label="Địa chỉ"><Input /></Form.Item>
					<Form.Item name="skills" label="Sở trường"><Input /></Form.Item>
					<Form.Item name="clubId" label="Câu lạc bộ" rules={[{ required: true }]}>
						<Select>
							{clubs.map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
						</Select>
					</Form.Item>
					<Form.Item name="reason" label="Lý do đăng ký"><TextArea rows={2} /></Form.Item>
				</Form>
			</Modal>
		</PageContainer>
	);
};

export default DonDangKy;