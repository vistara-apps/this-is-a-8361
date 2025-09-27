import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { useDraw } from '../context/DrawContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { ArrowLeft, Clock, Users, Trophy, Shield, ExternalLink } from 'lucide-react';

const DrawDetails = () => {
  const { id } = useParams();
  const { isConnected, address } = useAccount();
  const { draws, addTicket } = useDraw();
  const { createSession } = usePaymentContext();
  const [ticketCount, setTicketCount] = useState(1);
  const [purchasing, setPurchasing] = useState(false);

  const draw = draws.find(d => d.drawId === id);

  if (!draw) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Draw Not Found</h2>
          <Link to="/dashboard" className="btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  const timeRemaining = new Date(draw.endTime) - new Date();
  const daysLeft = Math.max(0, Math.ceil(timeRemaining / (1000 * 60 * 60 * 24)));
  const ticketPrice = 0.001; // $0.001 per ticket

  const handlePurchaseTickets = async () => {
    if (!isConnected) return;
    
    setPurchasing(true);
    try {
      // Create payment session for the total amount
      await createSession();
      
      // Simulate ticket creation after payment
      for (let i = 0; i < ticketCount; i++) {
        const ticket = {
          ticketId: `ticket_${Date.now()}_${i}`,
          drawId: draw.drawId,
          ownerAddress: address,
          tokenId: Math.floor(Math.random() * 1000000),
          mintTimestamp: new Date().toISOString(),
          status: 'active'
        };
        addTicket(ticket);
      }
      
      alert(`Successfully purchased ${ticketCount} ticket(s)!`);
      setTicketCount(1);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setPurchasing(false);
    }
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link to="/dashboard" className="text-white/70 hover:text-white">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">{draw.name}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="card bg-white/10 backdrop-blur-md border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Description</h2>
              <p className="text-white/80 leading-relaxed">{draw.description}</p>
            </div>

            {/* Prize Details */}
            <div className="card bg-white/10 backdrop-blur-md border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Prize Details</h2>
              <div className="bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Trophy className="h-8 w-8 text-accent-500" />
                  <div>
                    <h3 className="text-lg font-bold text-white">Grand Prize</h3>
                    <p className="text-white/70">For {draw.numberOfWinners} winner(s)</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-white">{draw.prizeDetails}</p>
              </div>
            </div>

            {/* Verification & Security */}
            <div className="card bg-white/10 backdrop-blur-md border-white/20">
              <h2 className="text-xl font-bold text-white mb-4">Verification & Security</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-accent-500" />
                  <div>
                    <div className="font-medium text-white">Blockchain Verified</div>
                    <div className="text-white/70 text-sm">On-chain randomness</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <ExternalLink className="h-6 w-6 text-accent-500" />
                  <div>
                    <div className="font-medium text-white">Smart Contract</div>
                    <div className="text-white/70 text-sm">Auditable code</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Draw Stats */}
            <div className="card bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-white mb-4">Draw Information</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-white/70">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    draw.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-300'
                  }`}>
                    {draw.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Time Remaining:</span>
                  <span className="text-accent-500 font-medium">{daysLeft} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Winners:</span>
                  <span className="text-white">{draw.numberOfWinners}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Network:</span>
                  <span className="text-white">{draw.blockchainNetwork}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">RNG Provider:</span>
                  <span className="text-white">{draw.rngProvider}</span>
                </div>
              </div>
            </div>

            {/* Purchase Tickets */}
            {isConnected && draw.status === 'active' ? (
              <div className="card bg-white/10 backdrop-blur-md border-white/20">
                <h3 className="text-lg font-bold text-white mb-4">Purchase Tickets</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Number of Tickets</label>
                    <select 
                      value={ticketCount}
                      onChange={(e) => setTicketCount(parseInt(e.target.value))}
                      className="input"
                    >
                      {[1, 2, 3, 4, 5, 10].map(num => (
                        <option key={num} value={num}>{num} ticket{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/70">Price per ticket:</span>
                      <span className="text-white">${ticketPrice.toFixed(3)}</span>
                    </div>
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-white">Total:</span>
                      <span className="text-accent-500">${(ticketPrice * ticketCount).toFixed(3)}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={handlePurchaseTickets}
                    disabled={purchasing}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {purchasing ? 'Processing...' : `Purchase ${ticketCount} Ticket${ticketCount > 1 ? 's' : ''}`}
                  </button>
                  
                  <p className="text-white/60 text-xs text-center">
                    Tickets are minted as NFTs to your wallet
                  </p>
                </div>
              </div>
            ) : !isConnected ? (
              <div className="card bg-white/10 backdrop-blur-md border-white/20 text-center">
                <h3 className="text-lg font-bold text-white mb-2">Connect Wallet</h3>
                <p className="text-white/70 mb-4">Connect your wallet to purchase tickets</p>
              </div>
            ) : (
              <div className="card bg-white/10 backdrop-blur-md border-white/20 text-center">
                <h3 className="text-lg font-bold text-white mb-2">Draw Ended</h3>
                <p className="text-white/70">This draw is no longer accepting entries</p>
              </div>
            )}

            {/* Recent Participants */}
            <div className="card bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-white mb-4">Recent Participants</h3>
              <div className="space-y-3">
                {['0x1234...5678', '0x8765...4321', '0x9999...1111'].map((addr, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full"></div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{addr}</div>
                      <div className="text-white/60 text-xs">{index + 1} ticket{index !== 0 ? 's' : ''}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrawDetails;