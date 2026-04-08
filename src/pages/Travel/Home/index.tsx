import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Row, Col, Typography, Rate, Button, Tag, Select, InputNumber, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import { Destination } from '@/models/travel';

const { Meta } = Card;
const { Text } = Typography;
const { Option } = Select;

const DiscoverHome: React.FC = () => {
	const { destinations, addToPlan } = useModel('travel');
	
	const [typeFilter, setTypeFilter] = useState<string | undefined>(undefined);
	const [sortMode, setSortMode] = useState<string>('rating_desc');
	const [maxTotalCost, setMaxTotalCost] = useState<number | undefined>(undefined);

	let filteredData = [...destinations];

	if (typeFilter) {
		filteredData = filteredData.filter(d => d.type === typeFilter);
	}

	if (maxTotalCost !== undefined && maxTotalCost > 0) {
		filteredData = filteredData.filter(d => (d.foodCost + d.stayCost + d.moveCost) <= maxTotalCost);
	}

	filteredData.sort((a, b) => {
		const costA = a.foodCost + a.stayCost + a.moveCost;
		const costB = b.foodCost + b.stayCost + b.moveCost;
		if (sortMode === 'price_asc') return costA - costB;
		if (sortMode === 'price_desc') return costB - costA;
		if (sortMode === 'rating_asc') return a.rating - b.rating;
		if (sortMode === 'rating_desc') return b.rating - a.rating;
		return 0;
	});

	return (
		<PageContainer>
			<Card style={{ marginBottom: 16 }}>
				<Space wrap>
					<span>Lọc mô hình:</span>
					<Select style={{ width: 150 }} allowClear placeholder="Loại hình" value={typeFilter} onChange={setTypeFilter}>
						<Option value="Biển">Biển</Option>
						<Option value="Núi">Núi</Option>
						<Option value="Thành phố">Thành phố</Option>
					</Select>

					<span style={{ marginLeft: 16 }}>Ngân sách tĩnh / ngày tối đa:</span>
					<InputNumber 
						style={{ width: 150 }} 
						placeholder="Max (VNĐ)" 
						step={100000}
						value={maxTotalCost} 
						onChange={(val) => setMaxTotalCost(val as number)} 
					/>

					<span style={{ marginLeft: 16 }}>Sắp xếp:</span>
					<Select style={{ width: 180 }} value={sortMode} onChange={setSortMode}>
						<Option value="rating_desc">Đánh giá Cao - Thấp</Option>
						<Option value="rating_asc">Đánh giá Thấp - Cao</Option>
						<Option value="price_asc">Giá Rẻ - Đắt</Option>
						<Option value="price_desc">Giá Đắt - Rẻ</Option>
					</Select>
				</Space>
			</Card>

			<Row gutter={[16, 16]}>
				{filteredData.map(dest => {
					const totalCost = dest.foodCost + dest.stayCost + dest.moveCost;
					
					return (
						<Col xs={24} sm={12} md={8} lg={6} key={dest.id}>
							<Card
								hoverable
								cover={<img alt={dest.name} src={dest.image} style={{ height: 200, objectFit: 'cover' }} />}
								actions={[
									<Button type="link" icon={<PlusOutlined />} onClick={() => addToPlan(dest.id)}>
										Thêm vào Lịch Trình
									</Button>
								]}
							>
								<Meta 
									title={
										<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
											<span>{dest.name}</span>
											<Tag color={
												dest.type === 'Biển' ? 'blue' : 
												dest.type === 'Núi' ? 'green' : 'orange'
											}>{dest.type}</Tag>
										</div>
									} 
									description={
										<div style={{ marginTop: 8 }}>
											<p style={{ height: 44, overflow: 'hidden', textOverflow: 'ellipsis' }}>{dest.description}</p>
											<Rate disabled defaultValue={dest.rating} style={{ fontSize: 14 }} />
											<br />
											<Text strong type="danger" style={{ fontSize: 16, marginTop: 8, display: 'block' }}>
												{totalCost.toLocaleString()} đ
											</Text>
											<Text type="secondary" style={{ fontSize: 12 }}>
												({dest.timeToVisitHrs} giờ)
											</Text>
										</div>
									} 
								/>
							</Card>
						</Col>
					);
				})}
			</Row>
		</PageContainer>
	);
};

export default DiscoverHome;