// All mock data for the dashboard — single source of truth

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  status: 'active' | 'inactive' | 'banned';
  joined: string;
  avatar: string;
  revenue: number;
}

export interface ActivityItem {
  id: string;
  user: string;
  action: string;
  time: string;
  type: 'create' | 'update' | 'delete' | 'login';
}

export const USERS: User[] = [
  { id: '1', name: 'Rida Sbai', email: 'rida@example.com', role: 'Admin', status: 'active', joined: '2024-01-15', avatar: 'RS', revenue: 12400 },
  { id: '2', name: 'Sara Alami', email: 'sara@example.com', role: 'Editor', status: 'active', joined: '2024-02-20', avatar: 'SA', revenue: 8200 },
  { id: '3', name: 'Youssef Benali', email: 'youssef@example.com', role: 'Viewer', status: 'inactive', joined: '2024-03-10', avatar: 'YB', revenue: 3100 },
  { id: '4', name: 'Nadia Chraibi', email: 'nadia@example.com', role: 'Editor', status: 'active', joined: '2024-03-22', avatar: 'NC', revenue: 9800 },
  { id: '5', name: 'Omar Fassi', email: 'omar@example.com', role: 'Viewer', status: 'banned', joined: '2024-04-05', avatar: 'OF', revenue: 0 },
  { id: '6', name: 'Leila Tazi', email: 'leila@example.com', role: 'Editor', status: 'active', joined: '2024-04-18', avatar: 'LT', revenue: 6700 },
  { id: '7', name: 'Karim Ziani', email: 'karim@example.com', role: 'Viewer', status: 'inactive', joined: '2024-05-01', avatar: 'KZ', revenue: 1200 },
  { id: '8', name: 'Amina Ouali', email: 'amina@example.com', role: 'Admin', status: 'active', joined: '2024-05-14', avatar: 'AO', revenue: 15600 },
  { id: '9', name: 'Hamid Berrada', email: 'hamid@example.com', role: 'Editor', status: 'active', joined: '2024-06-02', avatar: 'HB', revenue: 7300 },
  { id: '10', name: 'Zineb Kabbaj', email: 'zineb@example.com', role: 'Viewer', status: 'banned', joined: '2024-06-20', avatar: 'ZK', revenue: 0 },
  { id: '11', name: 'Tariq Mansouri', email: 'tariq@example.com', role: 'Editor', status: 'active', joined: '2024-07-08', avatar: 'TM', revenue: 5400 },
  { id: '12', name: 'Fatima Idrissi', email: 'fatima@example.com', role: 'Viewer', status: 'active', joined: '2024-07-25', avatar: 'FI', revenue: 2900 },
];

export const REVENUE_DATA = [
  { month: 'Jan', revenue: 18000, profit: 12000 },
  { month: 'Feb', revenue: 22000, profit: 15000 },
  { month: 'Mar', revenue: 19500, profit: 13500 },
  { month: 'Apr', revenue: 28000, profit: 20000 },
  { month: 'May', revenue: 31000, profit: 23000 },
  { month: 'Jun', revenue: 27500, profit: 18000 },
  { month: 'Jul', revenue: 35000, profit: 26000 },
  { month: 'Aug', revenue: 38000, profit: 29000 },
  { month: 'Sep', revenue: 42000, profit: 32000 },
  { month: 'Oct', revenue: 39000, profit: 28000 },
  { month: 'Nov', revenue: 46000, profit: 35000 },
  { month: 'Dec', revenue: 52000, profit: 40000 },
];

export const ACTIVITY_DATA = [
  { day: 'Mon', commits: 12, reviews: 5 },
  { day: 'Tue', commits: 19, reviews: 8 },
  { day: 'Wed', commits: 8,  reviews: 3 },
  { day: 'Thu', commits: 24, reviews: 11 },
  { day: 'Fri', commits: 17, reviews: 7 },
  { day: 'Sat', commits: 5,  reviews: 2 },
  { day: 'Sun', commits: 3,  reviews: 1 },
];

export const DISTRIBUTION_DATA = [
  { name: 'Admin',  value: 2,  color: '#818cf8' },
  { name: 'Editor', value: 5,  color: '#34d399' },
  { name: 'Viewer', value: 5,  color: '#f472b6' },
];

export const KPI_DATA = [
  { label: 'Total Users',  value: 12,     suffix: '',  delta: '+12%', up: true,  color: 'from-indigo-500 to-purple-600' },
  { label: 'Revenue',      value: 82400,  suffix: '$', delta: '+8.2%', up: true, color: 'from-emerald-500 to-teal-600' },
  { label: 'Orders',       value: 348,    suffix: '',  delta: '+24%', up: true,  color: 'from-orange-500 to-red-500' },
  { label: 'Growth',       value: 18.4,   suffix: '%', delta: '-2.1%', up: false, color: 'from-sky-500 to-blue-600' },
];

export const ACTIVITY_FEED: ActivityItem[] = [
  { id: '1', user: 'Rida Sbai',    action: 'Created new project "Alpha"',  time: '2 min ago',  type: 'create' },
  { id: '2', user: 'Sara Alami',   action: 'Updated user permissions',       time: '15 min ago', type: 'update' },
  { id: '3', user: 'Omar Fassi',   action: 'Account banned by admin',        time: '1 hr ago',   type: 'delete' },
  { id: '4', user: 'Amina Ouali',  action: 'Logged in from new device',      time: '2 hr ago',   type: 'login'  },
  { id: '5', user: 'Nadia Chraibi','action': 'Published post "Q3 Review"',  time: '4 hr ago',   type: 'create' },
  { id: '6', user: 'Karim Ziani',  action: 'Deactivated account',           time: '6 hr ago',   type: 'update' },
  { id: '7', user: 'Leila Tazi',   action: 'Uploaded 3 new assets',         time: '8 hr ago',   type: 'create' },
];
