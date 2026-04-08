import { useState, useEffect } from 'react';
import { message } from 'antd';

export type DestinationType = 'Biển' | 'Núi' | 'Thành phố';

export interface Destination {
	id: string;
	name: string;
	type: DestinationType;
	description: string;
	timeToVisitHrs: number; // Thời gian tham quan (giờ)
	foodCost: number;       // Chi phí Ăn uống
	stayCost: number;       // Chi phí Lưu trú
	moveCost: number;       // Chi phí Di chuyển
	rating: number;         // 1 - 5
	image: string;          // URL
}

export interface PlanItem {
	id: string;             // unique identifier for the specific planned item
	destinationId: string;
	dayNumber: number;
}

export interface Plan {
	id: string;
	name: string;
	targetBudget: number;
	items: PlanItem[];
	createdAt: string;
}

export default () => {
	const [destinations, setDestinations] = useState<Destination[]>([]);
	const [currentPlan, setCurrentPlan] = useState<Plan>({
		id: 'draft',
		name: 'Kế hoạch sắp tới',
		targetBudget: 5000000,
		items: [],
		createdAt: new Date().toISOString(),
	});
	
	const [allPlans, setAllPlans] = useState<Plan[]>([]);

	const loadData = () => {
		const cachedDestinations = JSON.parse(localStorage.getItem('travel_destinations') || '[]');
		const cachedPlan = JSON.parse(localStorage.getItem('travel_currentPlan') || 'null');
		const cachedAllPlans = JSON.parse(localStorage.getItem('travel_allPlans') || '[]');
		
		if (cachedDestinations.length === 0) {
			const mockDestinations: Destination[] = [
				{
					id: 'd1',
					name: 'Nha Trang',
					type: 'Biển',
					description: 'Biển đẹp, hải sản ngon, không khí trong lành.',
					timeToVisitHrs: 24,
					foodCost: 500000,
					stayCost: 800000,
					moveCost: 300000,
					rating: 5,
					image: 'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=500',
				},
				{
					id: 'd2',
					name: 'Đà Lạt',
					type: 'Núi',
					description: 'Thành phố mờ sương, khí hậu mát mẻ quanh năm.',
					timeToVisitHrs: 48,
					foodCost: 600000,
					stayCost: 600000,
					moveCost: 400000,
					rating: 4.8,
					image: 'https://images.unsplash.com/photo-1583091937989-1ad6ffdbdca9?w=500',
				},
				{
					id: 'd3',
					name: 'Hồ Chí Minh',
					type: 'Thành phố',
					description: 'Sôi động, nhộn nhịp, nhiều địa điểm giải trí.',
					timeToVisitHrs: 12,
					foodCost: 400000,
					stayCost: 500000,
					moveCost: 200000,
					rating: 4.5,
					image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=500',
				}
			];
			setDestinations(mockDestinations);
			localStorage.setItem('travel_destinations', JSON.stringify(mockDestinations));
		} else {
			setDestinations(cachedDestinations);
		}

		if (cachedPlan) {
			setCurrentPlan(cachedPlan);
		}
		
		if (cachedAllPlans.length > 0) {
			setAllPlans(cachedAllPlans);
		}
	};

	useEffect(() => {
		loadData();
	}, []);

	// Destination CRUD
	const saveDestinations = (data: Destination[]) => {
		setDestinations(data);
		localStorage.setItem('travel_destinations', JSON.stringify(data));
	};

	const addDestination = (item: Destination) => saveDestinations([...destinations, { ...item, id: Date.now().toString() }]);
	const updateDestination = (id: string, updated: Partial<Destination>) => saveDestinations(destinations.map(d => d.id === id ? { ...d, ...updated } : d));
	const deleteDestination = (id: string) => saveDestinations(destinations.filter(d => d.id !== id));

	// Planner logic
	const saveCurrentPlan = (plan: Plan) => {
		setCurrentPlan(plan);
		localStorage.setItem('travel_currentPlan', JSON.stringify(plan));
	};

	const addToPlan = (destinationId: string) => {
		const newItem: PlanItem = {
			id: Date.now().toString() + Math.random().toString(),
			destinationId,
			dayNumber: 1, // Defaulting to day 1, can be changed in planner
		};
		saveCurrentPlan({
			...currentPlan,
			items: [...currentPlan.items, newItem]
		});
		message.success('Đã thêm vào lịch trình!');
	};

	const removeFromPlan = (itemId: string) => {
		saveCurrentPlan({
			...currentPlan,
			items: currentPlan.items.filter(i => i.id !== itemId)
		});
	};
	
	const updatePlanItemDay = (itemId: string, newDay: number) => {
		saveCurrentPlan({
			...currentPlan,
			items: currentPlan.items.map(i => i.id === itemId ? { ...i, dayNumber: newDay } : i)
		});
	};
	
	const setTargetBudget = (budget: number) => {
		saveCurrentPlan({ ...currentPlan, targetBudget: budget });
	}

	const saveAsFinalPlan = () => {
		const newArray = [...allPlans, { ...currentPlan, id: Date.now().toString(), createdAt: new Date().toISOString() }];
		setAllPlans(newArray);
		localStorage.setItem('travel_allPlans', JSON.stringify(newArray));
		saveCurrentPlan({
			id: 'draft',
			name: 'Kế hoạch sắp tới (Mới)',
			targetBudget: 5000000,
			items: [],
			createdAt: new Date().toISOString()
		});
		message.success('Ghi nhận và lưu lại thống kê thành công!');
	}

	return {
		destinations,
		addDestination,
		updateDestination,
		deleteDestination,

		currentPlan,
		addToPlan,
		removeFromPlan,
		updatePlanItemDay,
		setTargetBudget,
		saveAsFinalPlan,
		
		allPlans,
	};
};