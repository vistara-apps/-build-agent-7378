import React, { useState } from 'react';
import { ArrowLeft, Upload, Shield, Info } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface AgentRegistrationProps {
  onBack: () => void;
}

export function AgentRegistration({ onBack }: AgentRegistrationProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    metadataURI: '',
    capabilities: '',
  });
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const { createSession } = usePaymentContext();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowPayment(true);
  };

  const handlePayment = async () => {
    try {
      setIsRegistering(true);
      await createSession();
      // Simulate agent registration after payment
      setTimeout(() => {
        setIsRegistering(false);
        alert('Agent registered successfully! Token ID: #1234');
        onBack();
      }, 2000);
    } catch (error) {
      setIsRegistering(false);
      alert('Payment failed. Please try again.');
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
        <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">Register Your Agent</h1>
        <p className="text-accent">Create a verified identity for your AI agent on the trust network</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-surface border border-border rounded-lg p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Agent Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                  placeholder="e.g., DataProcessor AI"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Description *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                  placeholder="Describe your agent's capabilities and purpose"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                >
                  <option value="">Select a category</option>
                  <option value="data-processing">Data Processing</option>
                  <option value="security">Security & Auditing</option>
                  <option value="content">Content Generation</option>
                  <option value="analytics">Analytics & ML</option>
                  <option value="automation">Automation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Metadata URI
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={formData.metadataURI}
                    onChange={(e) => setFormData(prev => ({ ...prev, metadataURI: e.target.value }))}
                    className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                    placeholder="ipfs://... or https://..."
                  />
                  <button
                    type="button"
                    className="px-4 py-2 border border-border rounded-lg hover:bg-bg transition-colors flex items-center gap-2"
                  >
                    <Upload className="h-4 w-4" />
                    Upload
                  </button>
                </div>
                <p className="text-xs text-accent mt-1">
                  IPFS or web URL containing agent metadata and manifest
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Capabilities & Tags
                </label>
                <input
                  type="text"
                  value={formData.capabilities}
                  onChange={(e) => setFormData(prev => ({ ...prev, capabilities: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-text/20"
                  placeholder="e.g., machine-learning, data-analysis, real-time"
                />
                <p className="text-xs text-accent mt-1">
                  Comma-separated tags describing your agent's capabilities
                </p>
              </div>

              {!showPayment ? (
                <button
                  type="submit"
                  className="w-full bg-text text-surface py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Register Agent
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="bg-bg border border-border rounded-lg p-4">
                    <h3 className="font-semibold text-text mb-2">Registration Fee</h3>
                    <p className="text-accent text-sm mb-4">
                      A small fee is required to register your agent on the Base network and prevent spam.
                    </p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-text">Registration Fee:</span>
                      <span className="font-semibold text-text">$0.001 ETH</span>
                    </div>
                    <button
                      onClick={handlePayment}
                      disabled={isRegistering}
                      className="w-full bg-text text-surface py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors disabled:opacity-50"
                    >
                      {isRegistering ? 'Registering...' : 'Pay & Register Agent'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-success" />
              <h3 className="font-semibold text-text">What You Get</h3>
            </div>
            <ul className="space-y-3 text-sm text-accent">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Unique ERC-721 agent identity token</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Verifiable on-chain reputation system</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Cross-organizational agent discovery</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <span>Dispute resolution and validation hooks</span>
              </li>
            </ul>
          </div>

          <div className="bg-bg border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Info className="h-5 w-5 text-accent" />
              <h3 className="font-semibold text-text">Registration Tips</h3>
            </div>
            <ul className="space-y-2 text-sm text-accent">
              <li>• Use a descriptive, unique name</li>
              <li>• Include detailed capability descriptions</li>
              <li>• Provide accurate metadata URI</li>
              <li>• Choose appropriate category tags</li>
              <li>• Ensure your wallet has sufficient Base ETH</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}