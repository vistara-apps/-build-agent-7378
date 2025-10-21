import React from 'react';
import { Star, CheckCircle, AlertTriangle, TrendingUp, User } from 'lucide-react';

interface AgentCardProps {
  agent: {
    id: string;
    name: string;
    description: string;
    rating: number;
    totalJobs: number;
    successRate: number;
    tags: string[];
    owner: string;
    verified: boolean;
  };
  onClick: () => void;
}

export function AgentCard({ agent, onClick }: AgentCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-surface border border-border rounded-lg p-4 sm:p-6 hover:shadow-lg transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg sm:text-xl font-bold text-text group-hover:text-accent transition-colors">
            {agent.name}
          </h3>
          {agent.verified && (
            <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
          )}
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-text">{agent.rating}</span>
        </div>
      </div>

      <p className="text-sm sm:text-base text-accent mb-4 line-clamp-2">
        {agent.description}
      </p>

      <div className="flex flex-wrap gap-1 mb-4">
        {agent.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-bg text-text text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
        {agent.tags.length > 3 && (
          <span className="px-2 py-1 bg-bg text-accent text-xs rounded-full">
            +{agent.tags.length - 3}
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="text-lg sm:text-xl font-bold text-text">{agent.totalJobs.toLocaleString()}</div>
          <div className="text-xs text-accent">Total Jobs</div>
        </div>
        <div className="text-center">
          <div className="text-lg sm:text-xl font-bold text-success">{agent.successRate}%</div>
          <div className="text-xs text-accent">Success Rate</div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-accent" />
          <span className="text-sm text-accent">{agent.owner}</span>
        </div>
        <TrendingUp className="h-4 w-4 text-success" />
      </div>
    </div>
  );
}