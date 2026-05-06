import path from "path";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
	path: '/bai1',
	name: 'Bài 1',
	icon: 'PlayCircleOutlined',
	component: '@/pages/Bai1',
    },
	{
    path: '/bai-2',
    name: 'Bài 2',
    component: '@/pages/Bai2',
	},
    {
        path: '/bai1-th2',
        name: 'Bai 1 TH2',
        component: '@/pages/Bai1TH2',
    },
	{
		path: '/bai2-th2',
		name: 'Bai 2 TH2',
		component: '@/pages/Bai2TH2',
	},
	{
		path: '/th03',
		name: 'TH03 - Quản lý đặt lịch',
		component: '@/pages/TH03',
	},
	{
		name: 'Câu Lạc Bộ',
		path: '/quan-ly-clb',
		icon: 'team',
		routes: [
			{
				name: 'Danh Sách CLB',
				path: 'danh-sach',
				component: './QuanLyCLB/DanhSach',
			},
			{
				name: 'Đơn Đăng Ký',
				path: 'don-dang-ky',
				component: './QuanLyCLB/DonDangKy',
			},
			{
				name: 'Thành Viên',
				path: 'thanh-vien',
				component: './QuanLyCLB/ThanhVien',
			},
			{
				name: 'Báo Cáo',
				path: 'bao-cao',
				component: './QuanLyCLB/BaoCao',
			},
		],
	},


	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		name: 'Câu Lạc Bộ',
		path: '/quan-ly-clb',
		icon: 'team',
		routes: [
			{
				name: 'Danh Sách CLB',
				path: 'danh-sach',
				component: './QuanLyCLB/DanhSach',
			},
			{
				name: 'Đơn Đăng Ký',
				path: 'don-dang-ky',
				component: './QuanLyCLB/DonDangKy',
			},
			{
				name: 'Thành Viên',
				path: 'thanh-vien',
				component: './QuanLyCLB/ThanhVien',
			},
			{
				name: 'Báo Cáo',
				path: 'bao-cao',
				component: './QuanLyCLB/BaoCao',
			},
		],
	},

	{
		name: 'Du Lịch',
		path: '/travel',
		icon: 'compass',
		routes: [
			{
				name: 'Khám Phá',
				path: 'home',
				component: './Travel/Home',
			},
			{
				name: 'Lịch Trình',
				path: 'planner',
				component: './Travel/Planner',
			},
			{
				name: 'Điểm Đến (Admin)',
				path: 'admin/destinations',
				component: './Travel/Admin/Destinations',
			},
			{
				name: 'Thống Kê (Admin)',
				path: 'admin/dashboard',
				component: './Travel/Admin/Dashboard',
			},
		],
	},
	{
		name: 'Blog Cá Nhân',
		path: '/blog',
		icon: 'read',
		routes: [
			{
				name: 'Trang Chủ',
				path: 'home',
				component: './Blog/Home',
			},
			{
				name: 'Chi Tiết Bài Viết',
				path: 'post/:slug',
				component: './Blog/PostDetail',
				hideInMenu: true,
			},
			{
				name: 'Giới Thiệu',
				path: 'about',
				component: './Blog/About',
			},
			{
				name: 'Quản Lý Bài Viết',
				path: 'admin/posts',
				component: './Blog/Admin/PostManagement',
			},
			{
				name: 'Quản Lý Thẻ',
				path: 'admin/tags',
				component: './Blog/Admin/TagManagement',
			},
		],
	},
	{
		name: 'Quản Lý Công Việc',
		path: '/task-management',
		icon: 'project',
		routes: [
			{
				name: 'Dashboard',
				path: 'dashboard',
				component: './TaskManagement/Dashboard',
			},
			{
				name: 'Kanban Board',
				path: 'kanban',
				component: './TaskManagement/KanbanBoard',
			},
			{
				name: 'Danh Sách Task',
				path: 'list',
				component: './TaskManagement/TaskList',
			},
		],
	},
	{
		name: 'Trường Học',
		path: '/truong-hoc',
		icon: 'bank',
		routes: [
			{
				name: 'Phòng Học',
				path: 'phong-hoc',
				component: './QuanLyPhongHoc',
			},
		],
	},

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
