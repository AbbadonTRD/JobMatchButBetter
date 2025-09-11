import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-purple to-purple-dark rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-br from-blue to-blue-dark rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/3 left-1/4 w-16 h-16 bg-gradient-to-br from-green to-green-dark rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto mb-4 bg-primary rounded-2xl flex items-center justify-center text-4xl text-primary-foreground shadow-lg">
            🐄
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
            The Milk Juggers
          </h1>
        </div>

        {/* Tagline */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl text-muted-foreground mb-6 max-w-3xl mx-auto leading-relaxed">
            Finding the perfect job match - mother's milk straight from the source
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The revolutionary job matching platform where companies and candidates swipe to find their perfect match. 
            No more endless applications - just meaningful connections.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
          <button className="px-8 py-4 bg-gradient-to-r from-purple-dark to-purple text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105">
            Try the Demo
          </button>
          <button className="px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold text-lg hover:bg-primary hover:text-primary-foreground transition-all">
            Learn More
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">10K+</div>
            <div className="text-muted-foreground">Job Matches</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">500+</div>
            <div className="text-muted-foreground">Companies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground mb-2">95%</div>
            <div className="text-muted-foreground">Match Success</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;