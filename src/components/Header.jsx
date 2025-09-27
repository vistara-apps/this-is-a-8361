import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Plus } from 'lucide-react';
import { useAccount } from 'wagmi';

const Header = () => {
  const { isConnected } = useAccount();
  const navigate = useNavigate();

  return (
    <header className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-accent-500" />
            <span className="text-xl font-bold text-white">VeriDraw</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white/80 hover:text-white transition-colors">
              Home
            </Link>
            {isConnected && (
              <>
                <Link to="/dashboard" className="text-white/80 hover:text-white transition-colors">
                  Dashboard
                </Link>
                <button
                  onClick={() => navigate('/create')}
                  className="flex items-center space-x-2 btn-primary"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Draw</span>
                </button>
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;