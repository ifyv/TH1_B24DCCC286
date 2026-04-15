import { useState } from 'react';
import { message } from 'antd';

export interface PhongHoc {
	maPhong: string;
	tenPhong: string;
	soChoNgoi: number;
	loaiPhong: string;
	nguoiPhuTrach: string;
}

export default () => {
	const [danhSachPhong, setDanhSachPhong] = useState<PhongHoc[]>([
		{ maPhong: 'P101', tenPhong: 'Phòng Lý thuyết 101', soChoNgoi: 50, loaiPhong: 'Lý thuyết', nguoiPhuTrach: 'Nguyễn Văn A' },
		{ maPhong: 'P102', tenPhong: 'Phòng Thực hành 102', soChoNgoi: 30, loaiPhong: 'Thực hành', nguoiPhuTrach: 'Trần Thị B' },
		{ maPhong: 'P103', tenPhong: 'Hội trường A', soChoNgoi: 200, loaiPhong: 'Hội trường', nguoiPhuTrach: 'Lê Văn C' },
		{ maPhong: 'P104', tenPhong: 'Phòng Họp Nhỏ', soChoNgoi: 20, loaiPhong: 'Lý thuyết', nguoiPhuTrach: 'Lê Văn C' },
	]);

	const addPhong = (phong: PhongHoc) => {
		setDanhSachPhong([...danhSachPhong, phong]);
		message.success('Thêm phòng học thành công');
	};

	const updatePhong = (maPhong: string, thongTinMoi: PhongHoc) => {
		const updateList = danhSachPhong.map((p) => p.maPhong === maPhong ? thongTinMoi : p);
		setDanhSachPhong(updateList);
		message.success('Cập nhật phòng học thành công');
	};

	const deletePhong = (maPhong: string) => {
		const phong = danhSachPhong.find(p => p.maPhong === maPhong);
		if (!phong) {
			message.error('Phòng học không tồn tại');
			return;
		}

		if (phong.soChoNgoi >= 30) {
			message.error('Chỉ được xóa phòng học có dưới 30 chỗ ngồi');
			return;
		}

		const filteredList = danhSachPhong.filter(p => p.maPhong !== maPhong);
		setDanhSachPhong(filteredList);
		message.success('Xóa phòng học thành công');
	};

	return {
		danhSachPhong,
		addPhong,
		updatePhong,
		deletePhong,
	};
};