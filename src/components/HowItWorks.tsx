import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Upload Your Profile',
      description: 'Create your profile with CV, skills, and preferences. Tell us what you\'re looking for.',
      icon: '📋',
      color: 'purple'
    },
    {
      number: '2',
      title: 'Discover Opportunities',
      description: 'Browse through curated job opportunities that match your skills and career goals.',
      icon: '🔍',
      color: 'blue'
    },
    {
      number: '3',
      title: 'Swipe to Match',
      description: 'Swipe right on jobs you love, left on those you don\'t. Companies do the same with profiles.',
      icon: '📱',
      color: 'green'
    },
    {
      number: '4',
      title: 'Connect & Interview',
      description: 'When both parties swipe right, start chatting and schedule your interview immediately.',
      icon: '🤝',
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
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our simple 4-step process connects you with your dream job faster than traditional applications.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
              {/* Content */}
              <div className="flex-1 text-center lg:text-left">
                <div className={`inline-flex items-center justify-center w-12 h-12 ${getGradientClass(step.color)} text-white rounded-full font-bold text-xl mb-4`}>
                  {step.number}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0">
                  {step.description}
                </p>
              </div>

              {/* Visual */}
              <div className="flex-1 flex justify-center">
                <div 
                  className={`w-64 h-64 ${getGradientClass(step.color)} rounded-3xl flex items-center justify-center text-8xl text-white shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-3xl hover:-translate-y-1`}
                  style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  {step.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-purple-dark to-blue-dark p-8 rounded-2xl text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to try it yourself?</h3>
            <p className="text-xl mb-6 opacity-90">
              Experience the future of job searching with our interactive demo below.
            </p>
            <button 
              className="px-8 py-4 bg-white text-purple-dark rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:scale-105 hover:-translate-y-0.5 active:scale-100"
              style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              Start Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;