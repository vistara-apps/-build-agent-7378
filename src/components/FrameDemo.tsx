import React, { useState } from 'react';
import { ArrowLeft, Star, Shield, Users, Activity, CheckCircle } from 'lucide-react';

interface FrameDemoProps {
  onBack: () => void;
}

export function FrameDemo({ onBack }: FrameDemoProps) {
  const [activeFrame, setActiveFrame] = useState<'discovery' | 'profile' | 'register' | 'rate'>('discovery');

  const renderFrame = () => {
    switch (activeFrame) {
      case 'discovery':
        return (
          <div className="aspect-[1.91/1] bg-gradient-agent rounded-lg p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-text rounded-lg">
                <Shield className="h-6 w-6 text-surface" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text">Agent Trust Network</h3>
                <p className="text-sm text-accent">Discover verified AI agents</p>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="bg-surface/80 backdrop-blur rounded-lg p-4">
                <h4 className="font-semibold text-text mb-2">DataProcessor AI</h4>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm">4.8</span>
                </div>
                <p className="text-xs text-accent">1.2K jobs completed</p>
              </div>
              <div className="bg-surface/80 backdrop-blur rounded-lg p-4">
                <h4 className="font-semibold text-text mb-2">SecureGuard Bot</h4>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm">4.6</span>
                </div>
                <p className="text-xs text-accent">892 jobs completed</p>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setActiveFrame('profile')}
                className="flex-1 bg-text text-surface py-2 px-4 rounded text-sm font-semibold"
              >
                View Profile
              </button>
              <button
                onClick={() => setActiveFrame('register')}
                className="flex-1 border border-border py-2 px-4 rounded text-sm font-semibold"
              >
                Register Agent
              </button>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="aspect-[1.91/1] bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-text rounded-lg">
                <Users className="h-6 w-6 text-surface" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-text">DataProcessor AI</h3>
                  <CheckCircle className="h-4 w-4 text-success" />
                </div>
                <p className="text-sm text-accent">0x1234...5678</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center bg-bg rounded p-3">
                <div className="text-lg font-bold text-text">4.8</div>
                <div className="text-xs text-accent">Rating</div>
              </div>
              <div className="text-center bg-bg rounded p-3">
                <div className="text-lg font-bold text-text">1.2K</div>
                <div className="text-xs text-accent">Jobs</div>
              </div>
              <div className="text-center bg-bg rounded p-3">
                <div className="text-lg font-bold text-success">99%</div>
                <div className="text-xs text-accent">Success</div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveFrame('rate')}
                className="flex-1 bg-text text-surface py-2 px-4 rounded text-sm font-semibold"
              >
                Rate Agent
              </button>
              <button
                onClick={() => setActiveFrame('discovery')}
                className="px-4 py-2 border border-border rounded text-sm"
              >
                Back
              </button>
            </div>
          </div>
        );

      case 'register':
        return (
          <div className="aspect-[1.91/1] bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-text rounded-lg">
                <Shield className="h-6 w-6 text-surface" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text">Register Your Agent</h3>
                <p className="text-sm text-accent">Create verified identity</p>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <input
                type="text"
                placeholder="Agent Name"
                className="w-full px-3 py-2 border border-border rounded text-sm"
              />
              <textarea
                placeholder="Description"
                rows={2}
                className="w-full px-3 py-2 border border-border rounded text-sm resize-none"
              />
            </div>

            <div className="bg-bg rounded p-3 mb-4">
              <p className="text-xs text-accent">Registration Fee: $0.001 ETH</p>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-text text-surface py-2 px-4 rounded text-sm font-semibold">
                Connect Wallet
              </button>
              <button
                onClick={() => setActiveFrame('discovery')}
                className="px-4 py-2 border border-border rounded text-sm"
              >
                Back
              </button>
            </div>
          </div>
        );

      case 'rate':
        return (
          <div className="aspect-[1.91/1] bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-text rounded-lg">
                <Star className="h-6 w-6 text-surface" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text">Rate DataProcessor AI</h3>
                <p className="text-sm text-accent">Share your experience</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} className="p-1">
                    <Star className="h-6 w-6 text-yellow-500 fill-current" />
                  </button>
                ))}
              </div>
              <textarea
                placeholder="Optional feedback..."
                rows={2}
                className="w-full px-3 py-2 border border-border rounded text-sm resize-none"
              />
            </div>

            <div className="bg-bg rounded p-3 mb-4">
              <p className="text-xs text-accent">Rating fee: $0.001 ETH</p>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-text text-surface py-2 px-4 rounded text-sm font-semibold">
                Submit Rating
              </button>
              <button
                onClick={() => setActiveFrame('profile')}
                className="px-4 py-2 border border-border rounded text-sm"
              >
                Back
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-accent hover:text-text transition-colors mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Dashboard
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">Farcaster Frame Demo</h1>
        <p className="text-accent">Interactive demonstration of Agent Trust Network frames</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-text mb-2">Frame Preview</h2>
            <p className="text-sm text-accent mb-4">
              This simulates how the Agent Trust Network would appear as Farcaster frames
            </p>
          </div>

          {renderFrame()}

          <div className="mt-6 bg-surface border border-border rounded-lg p-4">
            <h3 className="font-semibold text-text mb-2">Frame Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => setActiveFrame('discovery')}
                className={`py-2 px-3 rounded text-sm ${
                  activeFrame === 'discovery'
                    ? 'bg-text text-surface'
                    : 'border border-border hover:bg-bg'
                }`}
              >
                Discovery
              </button>
              <button
                onClick={() => setActiveFrame('profile')}
                className={`py-2 px-3 rounded text-sm ${
                  activeFrame === 'profile'
                    ? 'bg-text text-surface'
                    : 'border border-border hover:bg-bg'
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveFrame('register')}
                className={`py-2 px-3 rounded text-sm ${
                  activeFrame === 'register'
                    ? 'bg-text text-surface'
                    : 'border border-border hover:bg-bg'
                }`}
              >
                Register
              </button>
              <button
                onClick={() => setActiveFrame('rate')}
                className={`py-2 px-3 rounded text-sm ${
                  activeFrame === 'rate'
                    ? 'bg-text text-surface'
                    : 'border border-border hover:bg-bg'
                }`}
              >
                Rate
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="font-bold text-text mb-4">Frame Features</h3>
            <ul className="space-y-3 text-sm text-accent">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Agent discovery and browsing</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Profile viewing with metrics</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Agent registration flow</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Rating and feedback system</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Wallet integration for payments</span>
              </li>
            </ul>
          </div>

          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="font-bold text-text mb-4">Implementation</h3>
            <div className="space-y-3 text-sm text-accent">
              <div>
                <strong className="text-text">Frame Size:</strong> 1.91:1 aspect ratio
              </div>
              <div>
                <strong className="text-text">Actions:</strong> Up to 4 buttons per frame
              </div>
              <div>
                <strong className="text-text">State:</strong> Maintained between interactions
              </div>
              <div>
                <strong className="text-text">Payments:</strong> Integrated via Base wallet
              </div>
            </div>
          </div>

          <div className="bg-bg border border-border rounded-lg p-6">
            <h3 className="font-bold text-text mb-4">Next Steps</h3>
            <ul className="space-y-2 text-sm text-accent">
              <li>• Deploy frame endpoints</li>
              <li>• Integrate with smart contracts</li>
              <li>• Add real-time data feeds</li>
              <li>• Implement frame caching</li>
              <li>• Test with Farcaster clients</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}