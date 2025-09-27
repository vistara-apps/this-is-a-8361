import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { useDraw } from '../context/DrawContext';
import { Plus, Clock, Trophy, Users, ExternalLink } from 'lucide-react';

const Dashboard = () => {
  const { isConnected, address } = useAccount();
  const { draws, userTickets } = useDraw();
  const [activeTab, setActiveTab] = useState('available');

  if (!isConnected) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h2>
          <p className="text-white/70 mb-8">Please connect your wallet to access the dashboard</p>
        </div>
      </div>
    );
  }

  const availableDraws = draws.filter(draw => draw.status === 'active');
  const myTickets = userTickets.filter(ticket => ticket.ownerAddress === address);
  const myDraws = draws.filter(draw => draw.organizerId === address);

  const tabs = [
    { id: 'available', label: 'Available Draws', count: availableDraws.length },
    { id: 'tickets', label: 'My Tickets', count: myTickets.length },
    { id: 'created', label: 'My Draws', count: myDraws.length },
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-white/70">Manage your draws and tickets</p>
          </div>
          <Link to="/create" className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Create Draw</span>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Available Draws</p>
                <p className="text-2xl font-bold text-white">{availableDraws.length}</p>
              </div>
              <Clock className="h-8 w-8 text-accent-500" />
            </div>
          </div>
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">My Tickets</p>
                <p className="text-2xl font-bold text-white">{myTickets.length}</p>
              </div>
              <Trophy className="h-8 w-8 text-accent-500" />
            </div>
          </div>
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Draws Created</p>
                <p className="text-2xl font-bold text-white">{myDraws.length}</p>
              </div>
              <Users className="h-8 w-8 text-accent-500" />
            </div>
          </div>
          <div className="card bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-sm">Total Value</p>
                <p className="text-2xl font-bold text-white">$0.00</p>
              </div>
              <ExternalLink className="h-8 w-8 text-accent-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-white/10 backdrop-blur-md rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === 'available' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableDraws.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Clock className="h-16 w-16 text-white/30 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-white mb-2">No Active Draws</h3>
                  <p className="text-white/70">Check back later for new prize draws</p>
                </div>
              ) : (
                availableDraws.map((draw) => (
                  <DrawCard key={draw.drawId} draw={draw} />
                ))
              )}
            </div>
          )}

          {activeTab === 'tickets' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myTickets.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Trophy className="h-16 w-16 text-white/30 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-white mb-2">No Tickets Yet</h3>
                  <p className="text-white/70">Purchase tickets to participate in draws</p>
                </div>
              ) : (
                myTickets.map((ticket) => (
                  <TicketCard key={ticket.ticketId} ticket={ticket} />
                ))
              )}
            </div>
          )}

          {activeTab === 'created' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myDraws.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Users className="h-16 w-16 text-white/30 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-white mb-2">No Draws Created</h3>
                  <p className="text-white/70 mb-4">Start by creating your first prize draw</p>
                  <Link to="/create" className="btn-primary">
                    Create Draw
                  </Link>
                </div>
              ) : (
                myDraws.map((draw) => (
                  <DrawCard key={draw.drawId} draw={draw} isOwner={true} />
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DrawCard = ({ draw, isOwner = false }) => {
  const timeRemaining = new Date(draw.endTime) - new Date();
  const daysLeft = Math.max(0, Math.ceil(timeRemaining / (1000 * 60 * 60 * 24)));

  return (
    <div className="card bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="font-bold text-white text-lg mb-1">{draw.name}</h3>
          <p className="text-white/70 text-sm line-clamp-2">{draw.description}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          draw.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-gray-500/20 text-gray-300'
        }`}>
          {draw.status}
        </span>
      </div>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-white/70">Prize Pool:</span>
          <span className="text-white font-medium">{draw.prizeDetails}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/70">Time Left:</span>
          <span className="text-accent-500 font-medium">{daysLeft} days</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/70">Network:</span>
          <span className="text-white">{draw.blockchainNetwork}</span>
        </div>
      </div>
      
      <Link 
        to={`/draw/${draw.drawId}`}
        className="block w-full text-center py-2 px-4 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
      >
        {isOwner ? 'Manage Draw' : 'View Details'}
      </Link>
    </div>
  );
};

const TicketCard = ({ ticket }) => {
  const { draws } = useDraw();
  const draw = draws.find(d => d.drawId === ticket.drawId);

  return (
    <div className="card bg-white/10 backdrop-blur-md border-white/20">
      <div className="text-center mb-4">
        <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full mx-auto mb-3 flex items-center justify-center">
          <Trophy className="h-8 w-8 text-white" />
        </div>
        <h3 className="font-bold text-white">Ticket #{ticket.ticketId}</h3>
        <p className="text-white/70 text-sm">{draw?.name}</p>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-white/70">Status:</span>
          <span className={`font-medium ${
            ticket.status === 'active' ? 'text-green-300' : 'text-gray-300'
          }`}>
            {ticket.status}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/70">Token ID:</span>
          <span className="text-white">{ticket.tokenId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/70">Purchased:</span>
          <span className="text-white">
            {new Date(ticket.mintTimestamp).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;