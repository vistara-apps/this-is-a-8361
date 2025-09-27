import React, { createContext, useContext, useState } from 'react';

const DrawContext = createContext();

export const useDraw = () => {
  const context = useContext(DrawContext);
  if (!context) {
    throw new Error('useDraw must be used within a DrawProvider');
  }
  return context;
};

export const DrawProvider = ({ children }) => {
  const [draws, setDraws] = useState([
    {
      drawId: 'draw_1',
      organizerId: '0x1234567890123456789012345678901234567890',
      name: 'ETH Giveaway',
      description: 'Win 1 ETH in this exclusive prize draw! Open to all verified participants.',
      startTime: '2024-01-01T00:00:00Z',
      endTime: '2024-02-01T00:00:00Z',
      prizeDetails: '1 ETH',
      winningCriteria: 'random',
      smartContractAddress: '0xabcdef1234567890abcdef1234567890abcdef12',
      blockchainNetwork: 'Base',
      status: 'active',
      numberOfWinners: 1,
      rngProvider: 'Chainlink VRF'
    },
    {
      drawId: 'draw_2',
      organizerId: '0x9876543210987654321098765432109876543210',
      name: 'NFT Collection Drop',
      description: 'Exclusive NFT collection featuring rare digital art pieces. Limited to 100 participants.',
      startTime: '2024-01-15T00:00:00Z',
      endTime: '2024-01-30T23:59:59Z',
      prizeDetails: 'Rare NFT Collection (5 pieces)',
      winningCriteria: 'random',
      smartContractAddress: '0x1234567890abcdef1234567890abcdef12345678',
      blockchainNetwork: 'Ethereum',
      status: 'active',
      numberOfWinners: 5,
      rngProvider: 'Chainlink VRF'
    }
  ]);

  const [userTickets, setUserTickets] = useState([]);

  const addDraw = (draw) => {
    setDraws(prev => [...prev, draw]);
  };

  const addTicket = (ticket) => {
    setUserTickets(prev => [...prev, ticket]);
  };

  const updateDraw = (drawId, updates) => {
    setDraws(prev => prev.map(draw => 
      draw.drawId === drawId ? { ...draw, ...updates } : draw
    ));
  };

  const value = {
    draws,
    userTickets,
    addDraw,
    addTicket,
    updateDraw
  };

  return (
    <DrawContext.Provider value={value}>
      {children}
    </DrawContext.Provider>
  );
};