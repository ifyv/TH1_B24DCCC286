import React, { useState, useMemo } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import ProTable, { ProColumns } from '@ant-design/pro-table';
import { Button, Popconfirm, Modal, Form, Input, InputNumber, Select, Tooltip } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { PhongHoc } from '@/models/quanLyPhongHoc';

const { Option } = Select;

const DanhSachNguoiPhuTrach = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];
const LoaiPhongEnum = {
	'Lý thuyết': { text: 'Lý thuyết' },
	'Thực hành': { text: 'Thực hành' },
	'Hội trường': { text: 'Hội trường' },
};

const QuanLyPhongHoc: React.FC = () => {
	const { danhSachPhong, addPhong, updatePhong, deletePhong } = useModel('quanLyPhongHoc' as any);
	
	const [form] = Form.useForm();
	const [visible, setVisible] = useState(false);
	const [editingRecord, setEditingRecord] = useState<PhongHoc | null>(null);

	const [formValues, setFormValues] = useState<any>({});
	const [sortState, setSortState] = useState<any>({});

	const filteredList = useMemo(() => {
		let list = [...danhSachPhong];
		if (formValues?.maPhong) {
			list = list.filter(item => item.maPhong.toLowerCase().includes(formValues.maPhong.toLowerCase()));
		}
		if (formValues?.tenPhong) {
			list = list.filter(item => item.tenPhong.toLowerCase().includes(formValues.tenPhong.toLowerCase()));
		}
		if (formValues?.loaiPhong) {
			list = list.filter(item => item.loaiPhong === formValues.loaiPhong);
		}
		if (formValues?.nguoiPhuTrach) {
			list = list.filter(item => item.nguoiPhuTrach === formValues.nguoiPhuTrach);
		}

		if (sortState?.field === 'soChoNgoi' && sortState?.order) {
			list.sort((a, b) => {
				return sortState.order === 'ascend' ? a.soChoNgoi - b.soChoNgoi : b.soChoNgoi - a.soChoNgoi;
			});
		}
		return list;
	}, [danhSachPhong, formValues, sortState]);

	const handleOpen = (record?: PhongHoc) => {
		if (record) {
			setEditingRecord(record);
			form.setFieldsValue(record);
		} else {
			setEditingRecord(null);
			form.resetFields();
			form.setFieldsValue({ loaiPhong: 'Lý thuyết', nguoiPhuTrach: DanhSachNguoiPhuTrach[0], soChoNgoi: 30 });
		}
		setVisible(true);
	};

	const handleSubmit = () => {
		form.validateFields().then(values => {
			if (editingRecord) {
				updatePhong(editingRecord.maPhong, values as PhongHoc);
			} else {
				addPhong(values as PhongHoc);
			}
			setVisible(false);
		});
	};

	const columns: ProColumns<PhongHoc>[] = [
		{ 
			title: 'Mã phòng', 
			dataIndex: 'maPhong',
		},
		{ 
			title: 'Tên phòng', 
			dataIndex: 'tenPhong',
		},
		{ 
			title: 'Số chỗ ngồi', 
			dataIndex: 'soChoNgoi', 
			hideInSearch: true,
			sorter: true,
		},
		{ 
			title: 'Loại phòng', 
			dataIndex: 'loaiPhong', 
			valueEnum: LoaiPhongEnum,
		},
		{ 
			title: 'Người phụ trách', 
			dataIndex: 'nguoiPhuTrach',
			valueEnum: DanhSachNguoiPhuTrach.reduce((acc, cur) => ({ ...acc, [cur]: { text: cur } }), {}),
		},
		{
			title: 'Thao tác',
			valueType: 'option',
			hideInSearch: true,
			render: (_, record) => {
				const isDeleteDisabled = record.soChoNgoi >= 30;
				return [
					<Button key="edit" type="link" icon={<EditOutlined />} onClick={() => handleOpen(record)}>
						Sửa
					</Button>,
					<Tooltip key="delete" title={isDeleteDisabled ? "Chỉ được xóa phòng dưới 30 chỗ" : "Xóa phòng học"}>
						<Popconfirm
							disabled={isDeleteDisabled}
							title="Bạn có chắc chắn muốn xóa phòng này?"
							onConfirm={() => deletePhong(record.maPhong)}
						>
							<Button danger type="link" icon={<DeleteOutlined />} disabled={isDeleteDisabled}>
								Xóa
							</Button>
						</Popconfirm>
					</Tooltip>,
				];
			}
		}
	];

	return (
		<PageContainer>
			<ProTable<PhongHoc>
				headerTitle="Danh Sách Phòng Học"
				dataSource={filteredList}
				rowKey="maPhong"
				onSubmit={(params) => setFormValues(params)}
				onReset={() => setFormValues({})}
				onChange={(pagination, filters, sorter) => setSortState(sorter)}
				options={{ reload: false }}
				search={{ labelWidth: 'auto' }}
				toolBarRender={() => [
					<Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpen()}>
						Thêm Phòng Mới
					</Button>
				]}
				columns={columns}
				pagination={{ defaultPageSize: 10, showSizeChanger: true }}
			/>

			<Modal 
				title={editingRecord ? "Cập Nhật Phòng Học" : "Thêm Phòng Học Mới"} 
				visible={visible} 
				onOk={handleSubmit} 
				onCancel={() => setVisible(false)} 
				destroyOnClose
				maskClosable={false}
			>
				<Form form={form} layout="vertical">
					<Form.Item 
						name="maPhong" 
						label="Mã phòng" 
						rules={[
							{ required: true, message: 'Vui lòng nhập mã phòng' },
							{ max: 10, message: 'Mã phòng tối đa 10 ký tự' },
							{
								validator: (_, value) => {
									if (!value) return Promise.resolve();
									const exists = danhSachPhong.find((p: PhongHoc) => p.maPhong === value);
									if (exists && (!editingRecord || editingRecord.maPhong !== value)) {
										return Promise.reject(new Error('Mã phòng đã tồn tại!'));
									}
									return Promise.resolve();
								}
							}
						]}
					>
						<Input disabled={!!editingRecord} placeholder="VD: P101" />
					</Form.Item>

					<Form.Item 
						name="tenPhong" 
						label="Tên phòng" 
						rules={[
							{ required: true, message: 'Vui lòng nhập tên phòng' },
							{ max: 50, message: 'Tên phòng tối đa 50 ký tự' },
							{
								validator: (_, value) => {
									if (!value) return Promise.resolve();
									const exists = danhSachPhong.find((p: PhongHoc) => p.tenPhong.toLowerCase() === value.toLowerCase());
									if (exists && (!editingRecord || editingRecord.tenPhong.toLowerCase() !== value.toLowerCase())) {
										return Promise.reject(new Error('Tên phòng đã tồn tại!'));
									}
									return Promise.resolve();
								}
							}
						]}
					>
						<Input placeholder="Nhập tên phòng" />
					</Form.Item>

					<Form.Item 
						name="loaiPhong" 
						label="Loại phòng" 
						rules={[{ required: true, message: 'Vui lòng chọn loại phòng' }]}
					>
						<Select>
							{Object.keys(LoaiPhongEnum).map(loai => (
								<Option key={loai} value={loai}>{LoaiPhongEnum[loai as keyof typeof LoaiPhongEnum].text}</Option>
							))}
						</Select>
					</Form.Item>

					<Form.Item 
						name="nguoiPhuTrach" 
						label="Người phụ trách" 
						rules={[{ required: true, message: 'Vui lòng chọn người phụ trách' }]}
					>
						<Select>
							{DanhSachNguoiPhuTrach.map(nguoi => (
								<Option key={nguoi} value={nguoi}>{nguoi}</Option>
							))}
						</Select>
					</Form.Item>
					
					<Form.Item 
						name="soChoNgoi" 
						label="Số chỗ ngồi (10 - 200)" 
						rules={[
							{ required: true, message: 'Vui lòng nhập số chỗ ngồi' }
						]}
					>
						<InputNumber 
							min={10} 
							max={200} 
							style={{ width: '100%' }} 
							placeholder="Nhập số lượng chỗ ngồi" 
						/>
					</Form.Item>
				</Form>
			</Modal>
		</PageContainer>
	);
};

export default QuanLyPhongHoc;