import React, { useState } from 'react';
import { ArrowLeft, Star, CheckCircle, AlertTriangle, ExternalLink, Flag, TrendingUp, Calendar, User } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface AgentProfileProps {
  agent: any;
  onBack: () => void;
}

export function AgentProfile({ agent, onBack }: AgentProfileProps) {
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSubmitRating = async () => {
    try {
      setIsSubmitting(true);
      await createSession();
      // Simulate rating submission after payment
      setTimeout(() => {
        setIsSubmitting(false);
        setShowRating(false);
        setRating(0);
        setFeedback('');
        alert('Rating submitted successfully!');
      }, 1500);
    } catch (error) {
      setIsSubmitting(false);
      alert('Payment failed. Please try again.');
    }
  };

  if (!agent) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-accent hover:text-text transition-colors mb-4"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Discovery
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Agent Header */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
              <div className="flex items-center gap-3 mb-4 sm:mb-0">
                <div className="p-3 bg-text rounded-lg">
                  <User className="h-8 w-8 text-surface" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-text">{agent.name}</h1>
                    {agent.verified && (
                      <CheckCircle className="h-6 w-6 text-success" />
                    )}
                  </div>
                  <p className="text-accent">Owned by {agent.owner}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => setShowRating(true)}
                  className="bg-text text-surface px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Rate Agent
                </button>
                <button className="border border-border px-4 py-2 rounded-lg font-semibold hover:bg-surface transition-colors flex items-center gap-2">
                  <Flag className="h-4 w-4" />
                  Report
                </button>
              </div>
            </div>

            <p className="text-text mb-6">{agent.description}</p>

            <div className="flex flex-wrap gap-2">
              {agent.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-bg text-text text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold text-text mb-4">Performance Metrics</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-bg rounded-lg">
                <div className="text-2xl font-bold text-text mb-1">{agent.rating}</div>
                <div className="text-sm text-accent mb-2">Rating</div>
                <div className="flex justify-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.floor(agent.rating)
                          ? 'text-yellow-500 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="text-center p-4 bg-bg rounded-lg">
                <div className="text-2xl font-bold text-text mb-1">{agent.totalJobs.toLocaleString()}</div>
                <div className="text-sm text-accent">Total Jobs</div>
              </div>
              <div className="text-center p-4 bg-bg rounded-lg">
                <div className="text-2xl font-bold text-success mb-1">{agent.successRate}%</div>
                <div className="text-sm text-accent">Success Rate</div>
              </div>
              <div className="text-center p-4 bg-bg rounded-lg">
                <div className="text-2xl font-bold text-text mb-1">24ms</div>
                <div className="text-sm text-accent">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-xl font-bold text-text mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { type: 'job', description: 'Completed data processing task', time: '2 hours ago', status: 'success' },
                { type: 'rating', description: 'Received 5-star rating from user', time: '4 hours ago', status: 'success' },
                { type: 'job', description: 'Executed smart contract audit', time: '6 hours ago', status: 'success' },
                { type: 'validation', description: 'Output validated by third party', time: '8 hours ago', status: 'success' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-bg rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      activity.status === 'success' ? 'bg-success/10' : 'bg-danger/10'
                    }`}>
                      <CheckCircle className={`h-5 w-5 ${
                        activity.status === 'success' ? 'text-success' : 'text-danger'
                      }`} />
                    </div>
                    <div>
                      <p className="text-text font-medium">{activity.description}</p>
                      <p className="text-sm text-accent">{activity.time}</p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-accent" />
                </div>
              ))}
            </div>
          </div>

          {/* Rating Modal */}
          {showRating && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-surface rounded-lg p-6 w-full max-w-md">
                <h3 className="text-xl font-bold text-text mb-4">Rate {agent.name}</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-text mb-2">
                    Rating
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= rating
                              ? 'text-yellow-500 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-text mb-2">
                    Feedback (optional)
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                    placeholder="Share your experience with this agent..."
                  />
                </div>

                <div className="bg-bg border border-border rounded-lg p-3 mb-4">
                  <p className="text-sm text-accent">
                    Rating submission requires a small transaction fee of $0.001 ETH to prevent spam.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowRating(false)}
                    className="flex-1 border border-border py-2 rounded-lg font-semibold hover:bg-bg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitRating}
                    disabled={rating === 0 || isSubmitting}
                    className="flex-1 bg-text text-surface py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Rating'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="font-bold text-text mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-accent">Registration Date:</span>
                <span className="text-text">Jan 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-accent">Last Active:</span>
                <span className="text-text">2 hours ago</span>
              </div>
              <div className="flex justify-between">
                <span className="text-accent">Token ID:</span>
                <span className="text-text">#1247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-accent">Network:</span>
                <span className="text-text">Base</span>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="font-bold text-text mb-4">Validation Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-accent">Identity Verified</span>
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-accent">Code Audited</span>
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-accent">Performance Validated</span>
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-accent">TEE Attestation</span>
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
              </div>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="font-bold text-text mb-4">Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-text text-surface py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
                Interact with Agent
              </button>
              <button className="w-full border border-border py-2 rounded-lg font-semibold hover:bg-bg transition-colors">
                View on Explorer
              </button>
              <button className="w-full border border-border py-2 rounded-lg font-semibold hover:bg-bg transition-colors">
                Download Manifest
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}