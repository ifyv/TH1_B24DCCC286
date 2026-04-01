import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns } from '@ant-design/pro-table';
import { Button, Popconfirm, Tag, Avatar, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, UserOutlined } from '@ant-design/icons';
import { useModel, history } from 'umi';
import { Club } from '@/models/club';
import ClubForm from './components/ClubForm';

const DanhSachCLB: React.FC = () => {
	const { clubs, deleteClub } = useModel('club');
	const [visibleForm, setVisibleForm] = useState(false);
	const [editData, setEditData] = useState<Club | undefined>(undefined);

	const columns: ProColumns<Club>[] = [
		{
			title: 'Bìa',
			dataIndex: 'avatar',
			hideInSearch: true,
			render: (_, record) => <Avatar src={record.avatar} icon={<UserOutlined />} shape="square" size="large" />,
		},
		{
			title: 'Tên Câu Lạc Bộ',
			dataIndex: 'name',
		},
		{
			title: 'Ngày thành lập',
			dataIndex: 'establishedDate',
			valueType: 'date',
		},
		{
			title: 'Chủ nhiệm',
			dataIndex: 'leader',
		},
		{
			title: 'Hoạt động',
			dataIndex: 'isActive',
			render: (_, record) => (
				<Tag color={record.isActive ? 'green' : 'red'}>
					{record.isActive ? 'Có' : 'Không'}
				</Tag>
			),
			valueEnum: {
				true: { text: 'Có', status: 'Success' },
				false: { text: 'Không', status: 'Error' },
			},
		},
		{
			title: 'Thao tác',
			valueType: 'option',
			render: (_, record) => [
				<Tooltip title="Xem DS Thành viên" key="view">
					<Button type="link" onClick={() => history.push(`/quan-ly-clb/thanh-vien?clubId=${record.id}`)} icon={<UserOutlined />} />
				</Tooltip>,
				<Tooltip title="Chỉnh sửa" key="edit">
					<Button type="link" onClick={() => { setEditData(record); setVisibleForm(true); }} icon={<EditOutlined />} />
				</Tooltip>,
				<Popconfirm
					key="delete"
					title="Xoá CLB này?"
					onConfirm={() => deleteClub(record.id)}
				>
					<Tooltip title="Xóa">
						<Button type="link" danger icon={<DeleteOutlined />} />
					</Tooltip>
				</Popconfirm>,
			],
		},
	];

	return (
		<PageContainer>
			<ProTable<Club>
				headerTitle="Danh Sách Câu Lạc Bộ"
				actionRef={null}
				rowKey="id"
				search={{ labelWidth: 120 }}
				dataSource={clubs}
				pagination={{ pageSize: 10 }}
				toolBarRender={() => [
					<Button
						key="button"
						icon={<PlusOutlined />}
						type="primary"
						onClick={() => {
							setEditData(undefined);
							setVisibleForm(true);
						}}
					>
						Thêm mới
					</Button>,
				]}
				columns={columns}
			/>

			<ClubForm
				visible={visibleForm}
				initialValues={editData}
				onClose={() => setVisibleForm(false)}
			/>
		</PageContainer>
	);
};

export default DanhSachCLB;