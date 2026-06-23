import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { Users } from 'lucide-react';
import Loader from '../components/ui/Loader';
import { useCandidates, useDeleteCandidate } from '../hooks';
import toast from 'react-hot-toast';

const Candidates: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [skip, setSkip] = useState(0);
  const [limit, setLimit] = useState(10);

  // Dynamically fetch candidates
  const { data: candidatesData, isLoading, error } = useCandidates({
    skip,
    limit,
    status: selectedStatus !== 'all' ? selectedStatus : undefined,
    search: searchQuery || undefined,
  });

  const deleteCandidate = useDeleteCandidate(0, {
    onSuccess: () => {
      toast.success('Candidate deleted successfully');
    },
  });

  const candidates = candidatesData?.items || [];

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <EmptyState
            icon={Users}
            title="Error loading candidates"
            description="Unable to fetch candidates. Please try again later."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Candidates</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Manage and track all your candidates
          </p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />}>Add Candidate</Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search candidates..."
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
                <option value="new">New</option>
                <option value="screening">Screening</option>
                <option value="interview">Interview</option>
                <option value="offer">Offer</option>
                <option value="hired">Hired</option>
                <option value="rejected">Rejected</option>
              </select>
              <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
                More Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Candidates Grid */}
      {candidates.length === 0 ? (
        <Card>
          <CardContent className="p-6">
            <EmptyState
              icon={Users}
              title="No candidates found"
              description="Try adjusting your search or filters"
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card hover className="h-full">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {(candidate as any).name?.split(' ').map((n: string) => n[0]).join('') || 'C'}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                          {(candidate as any).name || 'Unknown'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {candidate.experience_years || 0} years exp
                        </p>
                      </div>
                    </div>
                    <Badge color={getStatusColor(candidate.status)}>
                      {candidate.status.charAt(0).toUpperCase() + candidate.status.slice(1)}
                    </Badge>
                  </div>

                  {/* Position */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {candidate.current_position || 'Not specified'}
                    </p>
                  </div>

                  {/* Contact */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{candidate.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Phone className="h-4 w-4" />
                      <span>{candidate.phone || 'Not provided'}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Applied {new Date(candidate.created_at).toLocaleDateString()}
                    </span>
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                        <Linkedin className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded-lg text-gray-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors">
                        <Github className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Candidates;
