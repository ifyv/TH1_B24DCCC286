import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Row, Col, Statistic } from 'antd';
import { useModel } from 'umi';
import ReactApexChart from 'react-apexcharts';

const BaoCao: React.FC = () => {
	const { clubs, applications } = useModel('club');

	const stats = {
		totalClubs: clubs.length,
		pending: applications.filter(a => a.status === 'Pending').length,
		approved: applications.filter(a => a.status === 'Approved').length,
		rejected: applications.filter(a => a.status === 'Rejected').length,
	};

	const chartCategories = clubs.map(c => c.name);

	const pendingData = clubs.map(c => applications.filter(a => a.clubId === c.id && a.status === 'Pending').length);
	const approvedData = clubs.map(c => applications.filter(a => a.clubId === c.id && a.status === 'Approved').length);
	const rejectedData = clubs.map(c => applications.filter(a => a.clubId === c.id && a.status === 'Rejected').length);

	const chartOptions: any = {
		chart: {
			type: 'bar',
			height: 400,
			stacked: false,
		},
		title: {
			text: 'Thống kê Đơn Đăng Ký theo Câu Lạc Bộ'
		},
		plotOptions: {
			bar: {
				horizontal: false,
				columnWidth: '55%',
				endingShape: 'rounded'
			},
		},
		dataLabels: {
			enabled: false
		},
		stroke: {
			show: true,
			width: 2,
			colors: ['transparent']
		},
		xaxis: {
			categories: chartCategories,
		},
		yaxis: {
			title: {
				text: 'Số lượng (Hồ sơ)'
			}
		},
		fill: {
			opacity: 1
		},
		tooltip: {
			y: {
				formatter: function (val: number) {
					return val + " đơn"
				}
			}
		},
		colors: ['#faad14', '#52c41a', '#f5222d'],
	};

	const chartSeries = [
		{ name: 'Pending', data: pendingData },
		{ name: 'Approved', data: approvedData },
		{ name: 'Rejected', data: rejectedData },
	];

	return (
		<PageContainer>
			<Row gutter={[16, 16]}>
				<Col span={6}>
					<Card>
						<Statistic title="Tổng số Câu: Lạc Bộ" value={stats.totalClubs} valueStyle={{ color: '#1890ff' }} />
					</Card>
				</Col>
				<Col span={6}>
					<Card>
						<Statistic title="Tổng Chờ Duyệt" value={stats.pending} valueStyle={{ color: '#faad14' }} />
					</Card>
				</Col>
				<Col span={6}>
					<Card>
						<Statistic title="Tổng Đã Duyệt" value={stats.approved} valueStyle={{ color: '#52c41a' }} />
					</Card>
				</Col>
				<Col span={6}>
					<Card>
						<Statistic title="Tổng Từ Chối" value={stats.rejected} valueStyle={{ color: '#f5222d' }} />
					</Card>
				</Col>
			</Row>

			<Card style={{ marginTop: 20 }}>
				<ReactApexChart options={chartOptions} series={chartSeries} type="bar" height={400} />
			</Card>
		</PageContainer>
	);
};

export default BaoCao;
