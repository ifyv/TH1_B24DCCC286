import React from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Row, Col, Statistic } from 'antd';
import { useModel } from 'umi';
import ReactApexChart from 'react-apexcharts';

const AdminDashboard: React.FC = () => {
	const { allPlans, destinations } = useModel('travel');

	// Extract stats
	const totalPlans = allPlans.length;
	let totalRevenue = 0;
	let foodRev = 0;
	let stayRev = 0;
	let moveRev = 0;
	
	const destinationCountMap: Record<string, number> = {};

	allPlans.forEach(plan => {
		plan.items.forEach(item => {
			const dest = destinations.find(d => d.id === item.destinationId);
			if (dest) {
				foodRev += dest.foodCost;
				stayRev += dest.stayCost;
				moveRev += dest.moveCost;
				totalRevenue += (dest.foodCost + dest.stayCost + dest.moveCost);
				
				destinationCountMap[dest.name] = (destinationCountMap[dest.name] || 0) + 1;
			}
		});
	});

	// Popular Destinations Chart (Bar)
	const popularKeys = Object.keys(destinationCountMap);
	const popularValues = Object.values(destinationCountMap);

	const popularOptions: any = {
		chart: { type: 'bar' },
		title: { text: 'Địa Điểm Phổ Biến (Lượt chọn)' },
		xaxis: { categories: popularKeys }
	};

	// Revenue by Category (Donut)
	const revenueCategoryOptions: any = {
		chart: { type: 'donut' },
		labels: ['Ăn Uống', 'Lưu Trú', 'Di Chuyển'],
		title: { text: 'Tỷ trọng chi tiêu' }
	};

	// Monthly Plans (Line) - Mocking a few past months, adding actual to current month
	const currentMonth = new Date().getMonth() + 1;
	const monthlyData = [12, 19, 15, totalPlans > 0 ? (10 + totalPlans) : 10]; // Some random data + actual
	const monthLabels = [`Tháng ${currentMonth - 3}`, `Tháng ${currentMonth - 2}`, `Tháng ${currentMonth - 1}`, `Tháng ${currentMonth} (Nay)`];

	const lineOptions: any = {
		chart: { type: 'line' },
		title: { text: 'Lịch trình được tạo theo tháng' },
		xaxis: { categories: monthLabels }
	};

	return (
		<PageContainer>
			<Row gutter={[16, 16]}>
				<Col xs={12} md={6}>
					<Card>
						<Statistic title="Tổng Lịch Trình Lưu" value={totalPlans} />
					</Card>
				</Col>
				<Col xs={12} md={6}>
					<Card>
						<Statistic title="Tổng Tiền Giao Dịch (đ)" value={totalRevenue.toLocaleString()} valueStyle={{ color: 'green' }} />
					</Card>
				</Col>
				<Col xs={12} md={6}>
					<Card>
						<Statistic title="Số lượng Địa Điểm" value={destinations.length} valueStyle={{ color: 'blue' }} />
					</Card>
				</Col>
				<Col xs={12} md={6}>
					<Card>
						<Statistic title="Trung bình chi / Lịch trình" value={totalPlans > 0 ? Math.round(totalRevenue / totalPlans).toLocaleString() : 0} />
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginTop: 16 }}>
				<Col xs={24} md={12}>
					<Card>
						<ReactApexChart options={popularOptions} series={[{ name: 'Lượt chọn', data: popularValues }]} type="bar" height={300} />
					</Card>
				</Col>
				<Col xs={24} md={12}>
					<Card>
						<ReactApexChart options={revenueCategoryOptions} series={[foodRev, stayRev, moveRev]} type="donut" height={300} />
					</Card>
				</Col>
				<Col xs={24}>
					<Card>
						<ReactApexChart options={lineOptions} series={[{ name: 'Lịch trình', data: monthlyData }]} type="line" height={300} />
					</Card>
				</Col>
			</Row>
		</PageContainer>
	);
};

export default AdminDashboard;