import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { topicsService } from '../../services/topics.service';
import { 
  FileText, 
  Clock, 
  Database, 
  Plus, 
  Settings,
  ArrowRight
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalTopics: 0,
    latestUpdate: null,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setIsLoading(true);
      const data = await topicsService.getDashboardStats();
      setStats(data);
      setIsLoading(false);
    };

    fetchStats();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const statCards = [
    {
      title: 'Total Topics',
      value: isLoading ? '...' : stats.totalTopics,
      icon: FileText,
      color: 'text-wellness-cyan',
      bgColor: 'bg-wellness-cyan/10',
    },
    {
      title: 'Latest Update',
      value: isLoading ? '...' : formatDate(stats.latestUpdate),
      icon: Clock,
      color: 'text-wellness-green',
      bgColor: 'bg-wellness-green/10',
    },
    {
      title: 'Storage Usage',
      value: '2.4 MB', // Placeholder as requested
      subtitle: 'of 1 GB limit',
      icon: Database,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Welcome back. Here's what's happening with your content.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div 
              key={index} 
              className="bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 font-medium mb-1">{card.title}</p>
                  <h3 className="text-2xl font-bold text-white">{card.value}</h3>
                  {card.subtitle && (
                    <p className="text-xs text-slate-500 mt-1">{card.subtitle}</p>
                  )}
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.bgColor}`}>
                  <Icon className={`w-6 h-6 ${card.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link 
            to="/admin/topics/new" 
            className="flex items-center p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-wellness-green/20 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
              <Plus className="w-5 h-5 text-wellness-green" />
            </div>
            <div className="flex-1">
              <h4 className="text-white font-medium">Create New Topic</h4>
              <p className="text-xs text-slate-400">Publish a new health article</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
          </Link>

          <Link 
            to="/admin/topics" 
            className="flex items-center p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-wellness-cyan/20 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5 text-wellness-cyan" />
            </div>
            <div className="flex-1">
              <h4 className="text-white font-medium">Manage Topics</h4>
              <p className="text-xs text-slate-400">Edit or remove content</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
          </Link>

          <button 
            className="flex items-center text-left p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-800 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
              <Settings className="w-5 h-5 text-slate-300" />
            </div>
            <div className="flex-1">
              <h4 className="text-white font-medium">Settings</h4>
              <p className="text-xs text-slate-400">Admin preferences</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
