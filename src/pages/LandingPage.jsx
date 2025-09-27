import React from 'react';
import { Link } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { Shield, Zap, Users, Award, ArrowRight, CheckCircle } from 'lucide-react';

const LandingPage = () => {
  const { isConnected } = useAccount();

  const features = [
    {
      icon: Shield,
      title: 'Blockchain Verified',
      description: 'All draws are secured by blockchain technology with verifiable randomness',
    },
    {
      icon: Zap,
      title: 'Instant Results',
      description: 'Get immediate, transparent results with on-chain verification',
    },
    {
      icon: Users,
      title: 'Decentralized Identity',
      description: 'Privacy-preserving identity verification using DID technology',
    },
    {
      icon: Award,
      title: 'NFT Tickets',
      description: 'Each ticket is a unique NFT that you truly own and can trade',
    },
  ];

  const benefits = [
    'Provably fair random number generation',
    'Transparent and auditable draw process',
    'Multi-chain support (Base, Ethereum, Polygon)',
    'Privacy-preserving KYC/AML compliance',
    'Tokenized ticket ownership',
    'Real-time draw monitoring',
  ];

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 py-20 lg:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Decentralized Fair Draws
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience the future of transparent and fair prize draws, powered by blockchain technology 
            and decentralized identity solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            {isConnected ? (
              <Link to="/dashboard" className="btn-primary text-lg px-8 py-4">
                Go to Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            ) : (
              <div className="text-white/60 text-lg">
                Connect your wallet to get started
              </div>
            )}
            <Link to="#features" className="btn-secondary text-lg px-8 py-4">
              Learn More
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-accent-500">100%</div>
              <div className="text-white/70">Transparent</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-500">0</div>
              <div className="text-white/70">Manipulation</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-500">∞</div>
              <div className="text-white/70">Verifiable</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent-500">24/7</div>
              <div className="text-white/70">Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 sm:px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose VeriDraw?
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Built on cutting-edge blockchain technology to ensure fairness, transparency, and trust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {features.map((feature, index) => (
              <div key={index} className="card bg-white/10 backdrop-blur-md border-white/20 text-center">
                <feature.icon className="h-12 w-12 text-accent-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                Platform Benefits
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-accent-500 flex-shrink-0" />
                    <span className="text-white/80">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card bg-white/10 backdrop-blur-md border-white/20">
              <h4 className="text-xl font-bold text-white mb-4">How It Works</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                  <div>
                    <div className="font-medium text-white">Connect Wallet</div>
                    <div className="text-white/70 text-sm">Link your Web3 wallet to participate</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                  <div>
                    <div className="font-medium text-white">Choose Draw</div>
                    <div className="text-white/70 text-sm">Browse available prize draws</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                  <div>
                    <div className="font-medium text-white">Buy Tickets</div>
                    <div className="text-white/70 text-sm">Purchase NFT tickets securely</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center text-white text-sm font-bold">4</div>
                  <div>
                    <div className="font-medium text-white">Win Prizes</div>
                    <div className="text-white/70 text-sm">Verifiable random selection</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="card bg-gradient-to-r from-primary-600/20 to-accent-500/20 backdrop-blur-md border-white/20">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Experience Fair Draws?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Join the revolution of transparent, blockchain-powered prize draws today.
            </p>
            {isConnected ? (
              <Link to="/dashboard" className="btn-primary text-lg px-8 py-4">
                Start Participating
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            ) : (
              <div className="text-white/60 text-lg">
                Connect your wallet to begin
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;