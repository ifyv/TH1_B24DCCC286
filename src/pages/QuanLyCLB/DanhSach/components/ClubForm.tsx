import React, { useEffect } from 'react';
import { Modal, Form, Input, Switch, DatePicker } from 'antd';
import { useModel } from 'umi';
import moment from 'moment';
import { Club } from '@/models/club';

interface ClubFormProps {
	visible: boolean;
	initialValues?: Club;
	onClose: () => void;
}

const ClubForm: React.FC<ClubFormProps> = ({ visible, initialValues, onClose }) => {
	const [form] = Form.useForm();
	const { addClub, updateClub } = useModel('club');

	useEffect(() => {
		if (visible) {
			if (initialValues) {
				form.setFieldsValue({
					...initialValues,
					establishedDate: initialValues.establishedDate ? moment(initialValues.establishedDate) : null,
				});
			} else {
				form.resetFields();
				form.setFieldsValue({ isActive: true });
			}
		}
	}, [visible, initialValues]);

	const onFinish = (values: any) => {
		const payload = {
			...values,
			establishedDate: values.establishedDate ? values.establishedDate.format('YYYY-MM-DD') : '',
		};

		if (initialValues?.id) {
			updateClub(initialValues.id, payload);
		} else {
			addClub(payload);
		}
		onClose();
	};

	return (
		<Modal
			title={initialValues ? 'Cập nhật Câu Lạc Bộ' : 'Thêm mới Câu Lạc Bộ'}
			visible={visible}
			onOk={() => form.submit()}
			onCancel={onClose}
			destroyOnClose
			width={700}
		>
			<Form form={form} layout="vertical" onFinish={onFinish}>
				<Form.Item name="name" label="Tên Câu Lạc Bộ" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
					<Input />
				</Form.Item>
				<Form.Item name="avatar" label="Ảnh đại diện (URL URL hình ảnh)">
					<Input />
				</Form.Item>
				<Form.Item name="establishedDate" label="Ngày thành lập" rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
					<DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
				</Form.Item>
				<Form.Item name="leader" label="Chủ nhiệm" rules={[{ required: true, message: 'Vui lòng nhập chủ nhiệm' }]}>
					<Input />
				</Form.Item>
				<Form.Item name="description" label="Mô tả (HTML)">
					<Input.TextArea rows={6} placeholder="Nhập HTML hoặc văn bản mô tả" />
				</Form.Item>
				<Form.Item name="isActive" label="Đang hoạt động" valuePropName="checked">
					<Switch />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default ClubForm;