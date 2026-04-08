import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Row, Col, List, Button, InputNumber, Alert, Space, Typography, Popconfirm, Divider } from 'antd';
import { UpOutlined, DownOutlined, DeleteOutlined, SaveOutlined } from '@ant-design/icons';
import { useModel, history } from 'umi';
import ReactApexChart from 'react-apexcharts';
import { PlanItem } from '@/models/travel';

const { Text, Title } = Typography;

const Planner: React.FC = () => {
	const { currentPlan, destinations, removeFromPlan, setTargetBudget, saveAsFinalPlan } = useModel('travel');
	
	// Create local mutable list logic to reorder (the easiest sorting mechanism is mutating currentPlan.items sequence manually here, or we can use local state before syncing)
	const [listMapping, setListMapping] = useState<PlanItem[]>(currentPlan.items);

	// Synchronize when model changes
	React.useEffect(() => {
		setListMapping(currentPlan.items);
	}, [currentPlan.items]);

	const totalFood = listMapping.reduce((acc, item) => {
		const dest = destinations.find(d => d.id === item.destinationId);
		return acc + (dest?.foodCost || 0);
	}, 0);

	const totalStay = listMapping.reduce((acc, item) => {
		const dest = destinations.find(d => d.id === item.destinationId);
		return acc + (dest?.stayCost || 0);
	}, 0);

	const totalMove = listMapping.reduce((acc, item) => {
		const dest = destinations.find(d => d.id === item.destinationId);
		return acc + (dest?.moveCost || 0);
	}, 0);

	const totalCost = totalFood + totalStay + totalMove;

	const overBudget = totalCost > currentPlan.targetBudget;

	const moveItem = (index: number, direction: 'up' | 'down') => {
		const arr = [...listMapping];
		if (direction === 'up' && index > 0) {
			const temp = arr[index - 1];
			arr[index - 1] = arr[index];
			arr[index] = temp;
		} else if (direction === 'down' && index < arr.length - 1) {
			const temp = arr[index + 1];
			arr[index + 1] = arr[index];
			arr[index] = temp;
		}
		setListMapping(arr);
		// Note: To persist ordering, we could send it back to useModel
	};

	const chartOptions: any = {
		chart: { type: 'pie' },
		labels: ['Ăn uống', 'Lưu trú', 'Di chuyển'],
		colors: ['#ff9800', '#2196f3', '#4caf50'],
		legend: { position: 'bottom' }
	};

	return (
		<PageContainer>
			<Row gutter={24}>
				<Col xs={24} lg={14}>
					<Card title="Các điểm đến đã chọn" extra={<Button type="primary" size="small" onClick={() => history.push('/travel/home')}>Thêm điểm đến</Button>}>
						<List
							itemLayout="horizontal"
							dataSource={listMapping}
							locale={{ emptyText: 'Chưa có điểm đến nào trong lịch trình.' }}
							renderItem={(item, index) => {
								const dest = destinations.find(d => d.id === item.destinationId);
								if (!dest) return null;

								return (
									<List.Item
										actions={[
											<Button type="text" icon={<UpOutlined />} disabled={index === 0} onClick={() => moveItem(index, 'up')} />,
											<Button type="text" icon={<DownOutlined />} disabled={index === listMapping.length - 1} onClick={() => moveItem(index, 'down')} />,
											<Popconfirm title="Xóa?" onConfirm={() => removeFromPlan(item.id)}>
												<Button type="text" danger icon={<DeleteOutlined />} />
											</Popconfirm>
										]}
									>
										<List.Item.Meta
											avatar={<img src={dest.image} width={60} height={60} style={{ borderRadius: 8, objectFit: 'cover' }} />}
											title={<span>{dest.name} <Tag style={{ marginLeft: 8 }} color="blue">{dest.type}</Tag></span>}
											description={`Chi tiêu dự kiến: ${(dest.foodCost + dest.stayCost + dest.moveCost).toLocaleString()} đ | Thời gian: ${dest.timeToVisitHrs} giờ`}
										/>
									</List.Item>
								);
							}}
						/>
					</Card>
				</Col>

				<Col xs={24} lg={10}>
					<Card title="Ngân Sách">
						<div style={{ marginBottom: 16 }}>
							<Text strong>Ngân sách tối đa: </Text>
							<InputNumber
								style={{ width: '100%', marginTop: 8 }}
								value={currentPlan.targetBudget}
								onChange={(v) => setTargetBudget(v as number)}
								step={500000}
								formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
								parser={value => value?.replace(/\$\s?|(,*)/g, '') as any}
							/>
						</div>

						{totalCost > 0 && (
							<>
								<ReactApexChart options={chartOptions} series={[Math.max(1, totalFood), Math.max(1, totalStay), Math.max(1, totalMove)]} type="pie" height={300} />
								<Divider />
								
								<Space direction="vertical" style={{ width: '100%' }}>
									<div><Text>Tổng ước tính:</Text> <Text strong style={{ float: 'right', fontSize: 18, color: overBudget ? 'red' : 'green' }}>{totalCost.toLocaleString()} VNĐ</Text></div>
									<div><Text type="secondary">Ăn uống:</Text> <Text style={{ float: 'right' }}>{totalFood.toLocaleString()} VNĐ</Text></div>
									<div><Text type="secondary">Lưu trú:</Text> <Text style={{ float: 'right' }}>{totalStay.toLocaleString()} VNĐ</Text></div>
									<div><Text type="secondary">Di chuyển:</Text> <Text style={{ float: 'right' }}>{totalMove.toLocaleString()} VNĐ</Text></div>
								</Space>
							</>
						)}

						{overBudget && (
							<Alert 
								style={{ marginTop: 24 }}
								message="Cảnh báo Ngân Sách!" 
								description={`Bạn đang lập kế hoạch vượt quá ngân sách khoảng ${(totalCost - currentPlan.targetBudget).toLocaleString()} VNĐ. Hãy xem xét bớt điểm đến hoặc tăng giới hạn.`} 
								type="warning" 
								showIcon 
							/>
						)}
						{!overBudget && totalCost > 0 && (
							<Alert 
								style={{ marginTop: 24 }}
								message="Ngân sách an toàn" 
								description={`Còn dư {(currentPlan.targetBudget - totalCost).toLocaleString()} VNĐ`} 
								type="success" 
								showIcon 
							/>
						)}

						{listMapping.length > 0 && (
							<Button type="primary" icon={<SaveOutlined />} block style={{ marginTop: 24 }} onClick={saveAsFinalPlan}>
								Chốt Kế Hoạch & Tính Vào Thống Kê
							</Button>
						)}
					</Card>
				</Col>
			</Row>
		</PageContainer>
	);
};

export default Planner;