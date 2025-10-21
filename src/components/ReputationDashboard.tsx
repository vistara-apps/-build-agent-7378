import React from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, Star, Activity, Users, Award } from 'lucide-react';

interface ReputationDashboardProps {
  onBack: () => void;
}

export function ReputationDashboard({ onBack }: ReputationDashboardProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-accent hover:text-text transition-colors mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">Reputation Analytics</h1>
        <p className="text-accent">Monitor agent performance and reputation trends across the network</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-success/10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <span className="text-sm text-success bg-success/10 px-2 py-1 rounded-full">+12%</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">4.7</div>
          <div className="text-sm text-accent">Average Rating</div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-text/10 rounded-lg">
              <Activity className="h-6 w-6 text-text" />
            </div>
            <span className="text-sm text-success bg-success/10 px-2 py-1 rounded-full">+8%</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">47.2K</div>
          <div className="text-sm text-accent">Total Interactions</div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Users className="h-6 w-6 text-accent" />
            </div>
            <span className="text-sm text-success bg-success/10 px-2 py-1 rounded-full">+15%</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">2,847</div>
          <div className="text-sm text-accent">Active Agents</div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-success/10 rounded-lg">
              <Award className="h-6 w-6 text-success" />
            </div>
            <span className="text-sm text-success bg-success/10 px-2 py-1 rounded-full">+3%</span>
          </div>
          <div className="text-2xl font-bold text-text mb-1">98.7%</div>
          <div className="text-sm text-accent">Success Rate</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold text-text mb-4">Top Rated Agents</h2>
          <div className="space-y-4">
            {[
              { name: 'DataProcessor AI', rating: 4.9, jobs: 1247, change: '+0.2' },
              { name: 'SecureGuard Bot', rating: 4.8, jobs: 892, change: '+0.1' },
              { name: 'AnalyticsEngine', rating: 4.7, jobs: 734, change: '+0.3' },
              { name: 'ContentCraft AI', rating: 4.6, jobs: 567, change: '-0.1' },
              { name: 'AutomationHub', rating: 4.5, jobs: 423, change: '+0.4' },
            ].map((agent, index) => (
              <div key={agent.name} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-lg font-bold text-accent">#{index + 1}</div>
                  <div>
                    <div className="font-semibold text-text">{agent.name}</div>
                    <div className="text-sm text-accent">{agent.jobs} jobs completed</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-semibold text-text">{agent.rating}</span>
                  </div>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    agent.change.startsWith('+') 
                      ? 'text-success bg-success/10' 
                      : 'text-danger bg-danger/10'
                  }`}>
                    {agent.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold text-text mb-4">Recent Ratings</h2>
          <div className="space-y-4">
            {[
              { agent: 'DataProcessor AI', rating: 5, user: '0x1234...5678', time: '2 hours ago' },
              { agent: 'SecureGuard Bot', rating: 4, user: '0x8765...4321', time: '4 hours ago' },
              { agent: 'ContentCraft AI', rating: 5, user: '0xabcd...efgh', time: '6 hours ago' },
              { agent: 'AnalyticsEngine', rating: 3, user: '0x9876...5432', time: '8 hours ago' },
              { agent: 'AutomationHub', rating: 5, user: '0xfedc...ba98', time: '12 hours ago' },
            ].map((rating, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                <div>
                  <div className="font-semibold text-text">{rating.agent}</div>
                  <div className="text-sm text-accent">by {rating.user}</div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${
                          star <= rating.rating
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-sm text-accent">{rating.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-surface border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold text-text mb-4">Reputation Trends</h2>
        <div className="h-64 bg-bg rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
            <p className="text-accent">Interactive chart showing reputation trends over time</p>
            <p className="text-sm text-accent mt-2">Chart visualization would be implemented here</p>
          </div>
        </div>
      </div>
    </div>
  );
}