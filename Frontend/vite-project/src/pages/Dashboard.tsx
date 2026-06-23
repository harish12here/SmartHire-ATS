import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  Briefcase,
  Calendar,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  // Mock data
  const stats = [
    {
      title: 'Total Candidates',
      value: '1,234',
      change: '+12.5%',
      icon: Users,
      color: 'blue',
      trend: 'up',
    },
    {
      title: 'Active Jobs',
      value: '45',
      change: '+3',
      icon: Briefcase,
      color: 'green',
      trend: 'up',
    },
    {
      title: 'Interviews Today',
      value: '8',
      change: '2 pending',
      icon: Calendar,
      color: 'purple',
      trend: 'neutral',
    },
    {
      title: 'Offers Extended',
      value: '23',
      change: '+5 this week',
      icon: TrendingUp,
      color: 'orange',
      trend: 'up',
    },
  ];

  const hiringTrends = [
    { month: 'Jan', candidates: 45, hired: 12 },
    { month: 'Feb', candidates: 52, hired: 15 },
    { month: 'Mar', candidates: 61, hired: 18 },
    { month: 'Apr', candidates: 58, hired: 16 },
    { month: 'May', candidates: 70, hired: 22 },
    { month: 'Jun', candidates: 85, hired: 28 },
  ];

  const candidatePipeline = [
    { name: 'New', value: 145, color: '#3b82f6' },
    { name: 'Screening', value: 89, color: '#eab308' },
    { name: 'Interview', value: 56, color: '#a855f7' },
    { name: 'Offer', value: 23, color: '#10b981' },
    { name: 'Hired', value: 34, color: '#059669' },
    { name: 'Rejected', value: 67, color: '#ef4444' },
  ];

  const recentCandidates = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      status: 'interview',
      avatar: 'SJ',
      time: '2 hours ago',
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Product Manager',
      status: 'screening',
      avatar: 'MC',
      time: '5 hours ago',
    },
    {
      id: 3,
      name: 'Emily Davis',
      position: 'UX Designer',
      status: 'offer',
      avatar: 'ED',
      time: '1 day ago',
    },
    {
      id: 4,
      name: 'James Wilson',
      position: 'Backend Engineer',
      status: 'new',
      avatar: 'JW',
      time: '2 days ago',
    },
  ];

  const upcomingInterviews = [
    {
      id: 1,
      candidate: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      time: '10:00 AM',
      type: 'Technical',
      interviewer: 'John Doe',
    },
    {
      id: 2,
      candidate: 'Alex Martinez',
      position: 'DevOps Engineer',
      time: '2:00 PM',
      type: 'Phone Screen',
      interviewer: 'Jane Smith',
    },
    {
      id: 3,
      candidate: 'Lisa Anderson',
      position: 'Product Designer',
      time: '4:30 PM',
      type: 'Portfolio Review',
      interviewer: 'Mike Brown',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'blue',
      screening: 'yellow',
      interview: 'purple',
      offer: 'green',
      hired: 'emerald',
      rejected: 'red',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{stat.change}</p>
                  </div>
                  <div
                    className={`p-3 rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-900/20`}
                  >
                    <stat.icon className={`h-6 w-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hiring Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Hiring Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hiringTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="candidates"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6' }}
                />
                <Line
                  type="monotone"
                  dataKey="hired"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Candidate Pipeline */}
        <Card>
          <CardHeader>
            <CardTitle>Candidate Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={candidatePipeline}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {candidatePipeline.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Candidates */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Candidates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">{candidate.avatar}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-100">
                        {candidate.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {candidate.position}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-${getStatusColor(
                        candidate.status
                      )}-100 text-${getStatusColor(candidate.status)}-800 dark:bg-${getStatusColor(
                        candidate.status
                      )}-900/30 dark:text-${getStatusColor(candidate.status)}-400`}
                    >
                      {candidate.status}
                    </span>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {candidate.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Interviews */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Interviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="mt-1 p-2 rounded-lg bg-primary-100 dark:bg-primary-900/20">
                    <Clock className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          {interview.candidate}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {interview.position}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                        {interview.time}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">
                        {interview.type}
                      </span>
                      <span>with {interview.interviewer}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
