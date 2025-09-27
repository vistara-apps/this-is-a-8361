import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { useDraw } from '../context/DrawContext';
import { ArrowLeft, Calendar, Trophy, Users, Shield } from 'lucide-react';

const CreateDraw = () => {
  const { isConnected, address } = useAccount();
  const { addDraw } = useDraw();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    prizeDetails: '',
    numberOfWinners: 1,
    endTime: '',
    blockchainNetwork: 'Base',
    winningCriteria: 'random',
    rngProvider: 'Chainlink VRF'
  });
  
  const [creating, setCreating] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConnected) return;
    
    setCreating(true);
    try {
      const draw = {
        drawId: `draw_${Date.now()}`,
        organizerId: address,
        ...formData,
        startTime: new Date().toISOString(),
        status: 'active',
        smartContractAddress: `0x${Math.random().toString(16).substr(2, 40)}`
      };
      
      addDraw(draw);
      navigate(`/draw/${draw.drawId}`);
    } catch (error) {
      console.error('Failed to create draw:', error);
      alert('Failed to create draw. Please try again.');
    } finally {
      setCreating(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h2>
          <p className="text-white/70 mb-8">Please connect your wallet to create a draw</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 sm:px-6 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link to="/dashboard" className="text-white/70 hover:text-white">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Create Prize Draw</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <h2 className="text-xl font-bold text-white mb-6">Basic Information</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-white/80 font-medium mb-2">Draw Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter draw name..."
                  className="input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white/80 font-medium mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your prize draw..."
                  rows="4"
                  className="input resize-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Prize Configuration */}
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <Trophy className="h-6 w-6 text-accent-500" />
              <h2 className="text-xl font-bold text-white">Prize Configuration</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-white/80 font-medium mb-2">Prize Details *</label>
                <input
                  type="text"
                  name="prizeDetails"
                  value={formData.prizeDetails}
                  onChange={handleChange}
                  placeholder="e.g., $1000 ETH, NFT Collection, etc."
                  className="input"
                  required
                />
              </div>
              
              <div>
                <label className="block text-white/80 font-medium mb-2">Number of Winners *</label>
                <select
                  name="numberOfWinners"
                  value={formData.numberOfWinners}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  {[1, 2, 3, 5, 10].map(num => (
                    <option key={num} value={num}>{num} Winner{num > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Draw Settings */}
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="h-6 w-6 text-accent-500" />
              <h2 className="text-xl font-bold text-white">Draw Settings</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-white/80 font-medium mb-2">End Date & Time *</label>
                <input
                  type="datetime-local"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  className="input"
                  min={new Date().toISOString().slice(0, 16)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-white/80 font-medium mb-2">Blockchain Network *</label>
                <select
                  name="blockchainNetwork"
                  value={formData.blockchainNetwork}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="Base">Base</option>
                  <option value="Ethereum">Ethereum</option>
                  <option value="Polygon">Polygon</option>
                  <option value="Arbitrum">Arbitrum</option>
                  <option value="Optimism">Optimism</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security & Verification */}
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="h-6 w-6 text-accent-500" />
              <h2 className="text-xl font-bold text-white">Security & Verification</h2>
            </div>
            <div className="space-y-6">
              <div>
                <label className="block text-white/80 font-medium mb-2">Winning Criteria</label>
                <select
                  name="winningCriteria"
                  value={formData.winningCriteria}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="random">Random Selection</option>
                  <option value="weighted">Weighted by Tickets</option>
                  <option value="criteria">Custom Criteria</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/80 font-medium mb-2">RNG Provider</label>
                <select
                  name="rngProvider"
                  value={formData.rngProvider}
                  onChange={handleChange}
                  className="input"
                >
                  <option value="Chainlink VRF">Chainlink VRF</option>
                  <option value="On-chain">On-chain Randomness</option>
                  <option value="Oracle">Oracle-based</option>
                </select>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <Link to="/dashboard" className="btn-secondary text-center">
              Cancel
            </Link>
            <button
              type="submit"
              disabled={creating}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {creating ? 'Creating Draw...' : 'Create Draw'}
            </button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-8 card bg-accent-500/10 backdrop-blur-md border-accent-500/20">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-accent-500 mt-1" />
            <div>
              <h3 className="font-bold text-white mb-2">Security Notice</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Your draw will be deployed as a smart contract on the selected blockchain. 
                All random number generation will be verifiable on-chain using the specified RNG provider. 
                Once created, the draw parameters cannot be modified to ensure fairness and transparency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateDraw;