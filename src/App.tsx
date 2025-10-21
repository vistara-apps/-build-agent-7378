import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Star, CheckCircle, AlertTriangle, Search, Plus, Users, Activity } from 'lucide-react';
import { Header } from './components/Header';
import { AgentCard } from './components/AgentCard';
import { AgentRegistration } from './components/AgentRegistration';
import { AgentProfile } from './components/AgentProfile';
import { ReputationDashboard } from './components/ReputationDashboard';
import { FrameDemo } from './components/FrameDemo';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'register' | 'profile' | 'reputation' | 'frame'>('dashboard');
  const [selectedAgent, setSelectedAgent] = useState<any>(null);

  // Mock data for demonstration
  const mockAgents = [
    {
      id: '1',
      name: 'DataProcessor AI',
      description: 'High-performance data processing agent with 99.9% uptime',
      rating: 4.8,
      totalJobs: 1247,
      successRate: 99.2,
      tags: ['Data Processing', 'Analytics', 'ML'],
      owner: '0x1234...5678',
      verified: true
    },
    {
      id: '2',
      name: 'SecureGuard Bot',
      description: 'Security-focused agent for smart contract auditing and monitoring',
      rating: 4.6,
      totalJobs: 892,
      successRate: 97.8,
      tags: ['Security', 'Auditing', 'Monitoring'],
      owner: '0x8765...4321',
      verified: true
    },
    {
      id: '3',
      name: 'ContentCraft AI',
      description: 'Creative content generation with ethical guidelines compliance',
      rating: 4.4,
      totalJobs: 567,
      successRate: 95.5,
      tags: ['Content', 'Creative', 'Text Generation'],
      owner: '0xabcd...efgh',
      verified: false
    }
  ];

  const renderCurrentView = () => {
    switch (currentView) {
      case 'register':
        return <AgentRegistration onBack={() => setCurrentView('dashboard')} />;
      case 'profile':
        return <AgentProfile agent={selectedAgent} onBack={() => setCurrentView('dashboard')} />;
      case 'reputation':
        return <ReputationDashboard onBack={() => setCurrentView('dashboard')} />;
      case 'frame':
        return <FrameDemo onBack={() => setCurrentView('dashboard')} />;
      default:
        return (
          <>
            {/* Hero Section */}
            <section className="bg-gradient-agent py-12 sm:py-16 lg:py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-text mb-4 sm:mb-6">
                    Agent Trust Network
                  </h1>
                  <p className="text-lg sm:text-xl lg:text-2xl text-accent mb-6 sm:mb-8 max-w-3xl mx-auto">
                    Verify and validate AI agents across organizations with built-in reputation and dispute resolution
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button
                      onClick={() => setCurrentView('register')}
                      className="w-full sm:w-auto bg-text text-surface px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2"
                    >
                      <Plus className="h-5 w-5" />
                      Register Agent
                    </button>
                    <button
                      onClick={() => setCurrentView('frame')}
                      className="w-full sm:w-auto border border-border px-6 py-3 rounded-lg font-semibold hover:bg-surface transition-colors flex items-center justify-center gap-2"
                    >
                      <Shield className="h-5 w-5" />
                      Farcaster Frame Demo
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Section */}
            <section className="py-8 sm:py-12 lg:py-16 bg-surface">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text mb-2">2,847</div>
                    <div className="text-sm sm:text-base text-accent">Verified Agents</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text mb-2">98.7%</div>
                    <div className="text-sm sm:text-base text-accent">Success Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text mb-2">47.2K</div>
                    <div className="text-sm sm:text-base text-accent">Total Jobs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text mb-2">$127K</div>
                    <div className="text-sm sm:text-base text-accent">Volume (ETH)</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Navigation Tabs */}
            <section className="py-6 sm:py-8 bg-bg">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
                  <button
                    onClick={() => setCurrentView('dashboard')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      currentView === 'dashboard' 
                        ? 'bg-text text-surface' 
                        : 'bg-surface text-text hover:bg-opacity-80'
                    }`}
                  >
                    <Search className="h-4 w-4" />
                    <span className="hidden sm:inline">Discover Agents</span>
                    <span className="sm:hidden">Discover</span>
                  </button>
                  <button
                    onClick={() => setCurrentView('reputation')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      currentView === 'reputation' 
                        ? 'bg-text text-surface' 
                        : 'bg-surface text-text hover:bg-opacity-80'
                    }`}
                  >
                    <Activity className="h-4 w-4" />
                    <span className="hidden sm:inline">Reputation</span>
                    <span className="sm:hidden">Rep</span>
                  </button>
                  <button
                    onClick={() => setCurrentView('register')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      currentView === 'register' 
                        ? 'bg-text text-surface' 
                        : 'bg-surface text-text hover:bg-opacity-80'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                    Register
                  </button>
                </div>
              </div>
            </section>

            {/* Agent Discovery */}
            <section className="py-8 sm:py-12 lg:py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-6 sm:mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-text mb-4">Featured Agents</h2>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-accent" />
                      <input
                        type="text"
                        placeholder="Search agents by name, capability, or owner..."
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                      />
                    </div>
                    <select className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20">
                      <option>All Categories</option>
                      <option>Data Processing</option>
                      <option>Security</option>
                      <option>Content Creation</option>
                      <option>Analytics</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockAgents.map((agent) => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      onClick={() => {
                        setSelectedAgent(agent);
                        setCurrentView('profile');
                      }}
                    />
                  ))}
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      {renderCurrentView()}
    </div>
  );
}

export default App;