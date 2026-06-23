import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Calendar as CalendarIcon, Clock, Video, Phone, MapPin } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';

const Interviews: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Mock data
  const interviews = [
    {
      id: 1,
      candidate: 'Sarah Johnson',
      position: 'Senior Frontend Developer',
      date: '2024-05-28',
      time: '10:00 AM',
      duration: 60,
      type: 'video',
      status: 'scheduled',
      interviewer: 'John Doe',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
    },
    {
      id: 2,
      candidate: 'Michael Chen',
      position: 'Product Manager',
      date: '2024-05-28',
      time: '2:00 PM',
      duration: 45,
      type: 'phone',
      status: 'scheduled',
      interviewer: 'Jane Smith',
    },
    {
      id: 3,
      candidate: 'Emily Davis',
      position: 'UX Designer',
      date: '2024-05-29',
      time: '11:00 AM',
      duration: 60,
      type: 'onsite',
      status: 'scheduled',
      interviewer: 'Mike Brown',
      location: 'Office - Room 301',
    },
    {
      id: 4,
      candidate: 'James Wilson',
      position: 'Backend Engineer',
      date: '2024-05-27',
      time: '3:00 PM',
      duration: 90,
      type: 'technical',
      status: 'completed',
      interviewer: 'Sarah Lee',
    },
    {
      id: 5,
      candidate: 'Lisa Anderson',
      position: 'DevOps Engineer',
      date: '2024-05-26',
      time: '1:00 PM',
      duration: 60,
      type: 'video',
      status: 'completed',
      interviewer: 'Tom Wilson',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      scheduled: 'blue',
      completed: 'green',
      cancelled: 'red',
      rescheduled: 'yellow',
    };
    return colors[status] || 'gray';
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, any> = {
      video: Video,
      phone: Phone,
      onsite: MapPin,
      technical: CalendarIcon,
    };
    return icons[type] || CalendarIcon;
  };

  const filteredInterviews = interviews.filter((interview) => {
    const matchesSearch =
      interview.candidate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interview.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || interview.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Group interviews by date
  const groupedInterviews = filteredInterviews.reduce((acc, interview) => {
    const date = interview.date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(interview);
    return acc;
  }, {} as Record<string, typeof interviews>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Interviews</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Schedule and manage candidate interviews
          </p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>Schedule Interview</Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search interviews..."
                leftIcon={<Search className="h-4 w-4" />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Status</option>
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="rescheduled">Rescheduled</option>
              </select>
              <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interviews Timeline */}
      {Object.keys(groupedInterviews).length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <EmptyState
              icon={CalendarIcon}
              title="No interviews found"
              description="Try adjusting your search or filters"
              action={{
                label: 'Schedule Interview',
                onClick: () => {},
              }}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedInterviews)
            .sort(([dateA], [dateB]) => new Date(dateB).getTime() - new Date(dateA).getTime())
            .map(([date, dayInterviews]) => (
              <div key={date}>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  {new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </h2>
                <div className="space-y-4">
                  {dayInterviews.map((interview, index) => {
                    const TypeIcon = getTypeIcon(interview.type);
                    return (
                      <motion.div
                        key={interview.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card hover>
                          <CardContent className="p-6">
                            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                              {/* Time */}
                              <div className="flex items-center gap-3 lg:w-32">
                                <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/20">
                                  <Clock className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                                </div>
                                <div>
                                  <p className="font-medium text-gray-900 dark:text-gray-100">
                                    {interview.time}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {interview.duration} min
                                  </p>
                                </div>
                              </div>

                              {/* Details */}
                              <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                                      {interview.candidate}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                      {interview.position}
                                    </p>
                                  </div>
                                  <Badge color={getStatusColor(interview.status)}>
                                    {interview.status.charAt(0).toUpperCase() +
                                      interview.status.slice(1)}
                                  </Badge>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                  <div className="flex items-center gap-1.5">
                                    <TypeIcon className="h-4 w-4" />
                                    <span className="capitalize">{interview.type}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span>with {interview.interviewer}</span>
                                  </div>
                                  {interview.meetingLink && (
                                    <a
                                      href={interview.meetingLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-primary-600 hover:text-primary-700 dark:text-primary-400"
                                    >
                                      Join Meeting
                                    </a>
                                  )}
                                  {interview.location && (
                                    <div className="flex items-center gap-1.5">
                                      <MapPin className="h-4 w-4" />
                                      <span>{interview.location}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="flex gap-2">
                                {interview.status === 'scheduled' && (
                                  <>
                                    <Button size="sm" variant="outline">
                                      Reschedule
                                    </Button>
                                    <Button size="sm">Join</Button>
                                  </>
                                )}
                                {interview.status === 'completed' && (
                                  <Button size="sm" variant="outline">
                                    View Feedback
                                  </Button>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default Interviews;
