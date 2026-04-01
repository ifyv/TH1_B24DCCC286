import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns } from '@ant-design/pro-table';
import { Button, Space, Modal, Select, message } from 'antd';
import { useModel } from 'umi';
import { Application } from '@/models/club';

const { Option } = Select;

const ThanhVien: React.FC = () => {
	const { applications, clubs, transferMembers } = useModel('club');
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
	const [transferModalOpen, setTransferModalOpen] = useState(false);
	const [targetClubId, setTargetClubId] = useState<string | undefined>(undefined);

	// Filter only approved members
	const members = applications.filter(a => a.status === 'Approved');

	const handleTransfer = () => {
		if (!targetClubId) {
			message.error('Vui lòng chọn Câu lạc bộ đích!');
			return;
		}
		transferMembers(selectedRowKeys as string[], targetClubId);
		message.success(`Đã chuyển ${selectedRowKeys.length} thành viên sang CLB mới!`);
		setTransferModalOpen(false);
		setTargetClubId(undefined);
		setSelectedRowKeys([]);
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
			title: 'Thao tác',
			valueType: 'option',
			render: (_, record) => (
				<a onClick={() => {
					setSelectedRowKeys([record.id]);
					setTransferModalOpen(true);
				}}>
					Đổi CLB
				</a>
			),
		},
	];

	return (
		<PageContainer>
			<ProTable<Application>
				headerTitle="Danh sách Thành viên"
				actionRef={null}
				rowKey="id"
				search={{ labelWidth: 120 }}
				dataSource={members}
				rowSelection={{
					selectedRowKeys,
					onChange: (keys) => setSelectedRowKeys(keys),
				}}
				tableAlertRender={({ selectedRowKeys }) => (
					<Space>
						<span>Đã chọn {selectedRowKeys.length} thành viên</span>
					</Space>
				)}
				tableAlertOptionRender={({ selectedRowKeys, onCleanSelected }) => (
					<Space>
						<Button size="small" type="primary" onClick={() => setTransferModalOpen(true)}>
							Đổi CLB cho {selectedRowKeys.length} thành viên
						</Button>
						<a onClick={onCleanSelected}>Xóa chọn</a>
					</Space>
				)}
				columns={columns}
			/>

			<Modal
				title="Thay đổi Câu lạc bộ"
				open={transferModalOpen}
				onOk={handleTransfer}
				onCancel={() => {
					setTransferModalOpen(false);
					setTargetClubId(undefined);
				}}
			>
				<p>Bạn đang thay đổi Câu lạc bộ cho <b>{selectedRowKeys.length}</b> thành viên.</p>
				<p>Chọn Câu lạc bộ muốn chuyển đến:</p>
				<Select
					style={{ width: '100%' }}
					placeholder="Chọn Câu lạc bộ"
					value={targetClubId}
					onChange={(val) => setTargetClubId(val)}
				>
					{clubs.filter(c => c.isActive).map(c => (
						<Option key={c.id} value={c.id}>{c.name}</Option>
					))}
				</Select>
			</Modal>
		</PageContainer>
	);
};

export default ThanhVien;