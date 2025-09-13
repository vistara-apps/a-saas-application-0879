import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Clock,
  ArrowUpRight,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const revenueData = [
  { month: 'Jan', revenue: 4000, projects: 8 },
  { month: 'Feb', revenue: 3000, projects: 6 },
  { month: 'Mar', revenue: 5000, projects: 10 },
  { month: 'Apr', revenue: 4500, projects: 9 },
  { month: 'May', revenue: 6000, projects: 12 },
  { month: 'Jun', revenue: 5500, projects: 11 },
];

const projectStatusData = [
  { name: 'Active', value: 35, color: '#3B82F6' },
  { name: 'Completed', value: 45, color: '#10B981' },
  { name: 'In Review', value: 15, color: '#F59E0B' },
  { name: 'Draft', value: 5, color: '#6B7280' },
];

export default function Dashboard() {
  const { user, projects } = useApp();

  const stats = [
    {
      title: 'Total Revenue',
      value: '$28,500',
      change: '+12.5%',
      icon: DollarSign,
      trend: 'up'
    },
    {
      title: 'Active Projects',
      value: '8',
      change: '+3',
      icon: TrendingUp,
      trend: 'up'
    },
    {
      title: 'Total Clients',
      value: '24',
      change: '+5',
      icon: Users,
      trend: 'up'
    },
    {
      title: 'Avg. Project Time',
      value: '14 days',
      change: '-2 days',
      icon: Clock,
      trend: 'down'
    }
  ];

  const recentProjects = projects.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">
            Welcome back, {user?.profile.name}
          </h1>
          <p className="text-dark-textSecondary mt-1">
            Here's what's happening with your projects today.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            This Week
          </Button>
          <Link to="/projects/create">
            <Button>New Project</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-dark-textSecondary text-sm font-medium">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-dark-text mt-1">
                  {stat.value}
                </p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-dark-textSecondary text-sm ml-1">
                    vs last month
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-dark-text">Revenue Overview</h3>
            <Button variant="ghost" size="sm">
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px' 
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Project Status Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-dark-text">Project Status</h3>
            <Button variant="ghost" size="sm">
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px' 
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-4 mt-4">
            {projectStatusData.map((item, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2" 
                  style={{ backgroundColor: item.color }} 
                />
                <span className="text-sm text-dark-textSecondary">
                  {item.name}: {item.value}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-dark-text">Recent Projects</h3>
          <Link to="/projects">
            <Button variant="ghost" size="sm">
              View All
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="space-y-4">
          {recentProjects.map((project) => (
            <div key={project.projectId} className="flex items-center justify-between p-4 bg-dark-bg rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
                  project.status === 'active' ? 'bg-green-500' :
                  project.status === 'in-review' ? 'bg-yellow-500' :
                  project.status === 'completed' ? 'bg-blue-500' : 'bg-gray-500'
                }`} />
                <div>
                  <h4 className="font-medium text-dark-text">{project.title}</h4>
                  <p className="text-sm text-dark-textSecondary">
                    Due {new Date(project.dueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-dark-text">
                  ${project.budget.toLocaleString()}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                  project.status === 'active' ? 'bg-green-100 text-green-800' :
                  project.status === 'in-review' ? 'bg-yellow-100 text-yellow-800' :
                  project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {project.status.replace('-', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}