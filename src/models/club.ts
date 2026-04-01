import { useState, useEffect } from 'react';

export interface Club {
	id: string;
	avatar: string;
	name: string;
	establishedDate: string;
	description: string;
	leader: string;
	isActive: boolean;
}

export interface Application {
	id: string;
	fullName: string;
	email: string;
	phone: string;
	gender: string;
	address: string;
	skills: string;
	clubId: string;
	reason: string;
	status: 'Pending' | 'Approved' | 'Rejected';
	rejectReason?: string;
}

export interface ActionLog {
	id: string;
	applicationId: string;
	action: 'Approved' | 'Rejected';
	timestamp: string;
	actor: string;
	reason?: string;
}

export default () => {
	const [clubs, setClubs] = useState<Club[]>([]);
	const [applications, setApplications] = useState<Application[]>([]);
	const [actionLogs, setActionLogs] = useState<ActionLog[]>([]);

	const loadData = () => {
		const cachedClubs = JSON.parse(localStorage.getItem('club_clubs') || '[]');
		const cachedApps = JSON.parse(localStorage.getItem('club_applications') || '[]');
		const cachedLogs = JSON.parse(localStorage.getItem('club_actionLogs') || '[]');
		
		if (cachedClubs.length === 0) {
			// Mock data
			const mockClubs: Club[] = [
				{
					id: 'c1',
					avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
					name: 'CLB Âm Nhạc',
					establishedDate: '2020-01-01',
					description: '<p>Tổ chức giao lưu âm nhạc.</p>',
					leader: 'Nguyễn Văn A',
					isActive: true,
				},
				{
					id: 'c2',
					avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
					name: 'CLB Lập Trình',
					establishedDate: '2019-05-15',
					description: '<p>Giao lưu học thuật, code marathon.</p>',
					leader: 'Trần Thị B',
					isActive: true,
				}
			];
			const mockApps: Application[] = [
				{
					id: 'a1',
					fullName: 'Lê Văn C',
					email: 'levanc@example.com',
					phone: '0901234567',
					gender: 'Nam',
					address: 'Hà Nội',
					skills: 'Hát, Guitar',
					clubId: 'c1',
					reason: 'Muốn học hỏi',
					status: 'Pending',
				},
				{
					id: 'a2',
					fullName: 'Hoàng Thị D',
					email: 'hoangthid@example.com',
					phone: '0912345678',
					gender: 'Nữ',
					address: 'Hồ Chí Minh',
					skills: 'Lập trình Web',
					clubId: 'c2',
					reason: 'Đam mê code',
					status: 'Pending',
				}
			];

			setClubs(mockClubs);
			setApplications(mockApps);
			
			localStorage.setItem('club_clubs', JSON.stringify(mockClubs));
			localStorage.setItem('club_applications', JSON.stringify(mockApps));
		} else {
			setClubs(cachedClubs);
			setApplications(cachedApps);
			setActionLogs(cachedLogs);
		}
	};

	useEffect(() => {
		loadData();
	}, []);

	// Clubs
	const saveClubs = (data: Club[]) => {
		setClubs(data);
		localStorage.setItem('club_clubs', JSON.stringify(data));
	};

	const addClub = (club: Club) => saveClubs([...clubs, { ...club, id: Date.now().toString() }]);
	const updateClub = (id: string, updated: Partial<Club>) => saveClubs(clubs.map(c => c.id === id ? { ...c, ...updated } : c));
	const deleteClub = (id: string) => saveClubs(clubs.filter(c => c.id !== id));

	// Applications
	const saveApps = (data: Application[]) => {
		setApplications(data);
		localStorage.setItem('club_applications', JSON.stringify(data));
	};
	
	const addApplication = (app: Omit<Application, 'id'>) => {
		saveApps([...applications, { ...app, id: Date.now().toString() }]);
	}

	const saveLogs = (data: ActionLog[]) => {
		setActionLogs(data);
		localStorage.setItem('club_actionLogs', JSON.stringify(data));
	};

	const processApplications = (ids: string[], action: 'Approved' | 'Rejected', reason?: string) => {
		const newLogs: ActionLog[] = [];
		const updatedApps = applications.map(app => {
			if (ids.includes(app.id)) {
				newLogs.push({
					id: Date.now().toString() + Math.random(),
					applicationId: app.id,
					action,
					timestamp: new Date().toISOString(),
					actor: 'Admin',
					reason,
				});
				return { ...app, status: action, rejectReason: reason };
			}
			return app;
		});

		saveApps(updatedApps);
		saveLogs([...actionLogs, ...newLogs]);
	};

	// Members transfers
	const transferMembers = (memberIds: string[], targetClubId: string) => {
		const updatedApps = applications.map(app => {
			if (memberIds.includes(app.id)) {
				return { ...app, clubId: targetClubId };
			}
			return app;
		});
		saveApps(updatedApps);
	};

	return {
		clubs,
		addClub,
		updateClub,
		deleteClub,
		
		applications,
		addApplication,
		processApplications,
		
		actionLogs,
		
		transferMembers,
		
		loadData, // useful for force refresh
	};
};
