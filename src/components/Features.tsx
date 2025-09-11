import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Smart Matching',
      description: 'Our AI-powered algorithm ensures you only see jobs that align with your skills, experience, and career goals.',
      icon: '🧠',
      color: 'purple'
    },
    {
      title: 'Instant Connections',
      description: 'When both parties swipe right, get instant access to interview scheduling and direct communication.',
      icon: '⚡',
      color: 'blue'
    },
    {
      title: 'Quality Over Quantity',
      description: 'No more spam applications. Every match is meaningful and based on mutual interest and compatibility.',
      icon: '⭐',
      color: 'green'
    },
    {
      title: 'Seamless Experience',
      description: 'Upload your CV once and let companies discover you. Swipe through opportunities in seconds.',
      icon: '🚀',
      color: 'orange'
    }
  ];

  const getGradientClass = (color: string) => {
    switch (color) {
      case 'purple':
        return 'bg-gradient-to-br from-purple-dark to-purple';
      case 'blue':
        return 'bg-gradient-to-br from-blue-dark to-blue';
      case 'green':
        return 'bg-gradient-to-br from-green-dark to-green';
      case 'orange':
        return 'bg-gradient-to-br from-orange-dark to-orange';
      default:
        return 'bg-gradient-to-br from-purple-dark to-purple';
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose The Milk Juggers?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We've revolutionized job searching by making it as simple and engaging as dating apps. 
            Discover opportunities that truly match your aspirations.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 ${getGradientClass(feature.color)} rounded-xl flex items-center justify-center text-3xl text-white mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-green-dark to-green text-white rounded-xl font-semibold text-lg hover:shadow-xl transition-all transform hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;