import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-text rounded-lg">
              <Shield className="h-6 w-6 text-surface" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-text">Agent Trust Network</h1>
              <p className="text-xs sm:text-sm text-accent hidden sm:block">Decentralized AI Agent Verification</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}