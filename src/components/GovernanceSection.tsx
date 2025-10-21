import React from 'react';

const GovernanceSection: React.FC = () => {
  const platforms = [
    {
      name: "Slack",
      bgColor: "bg-[#f5c2b8]",
      textColor: "text-cow-dark",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Slack logo - hash/hashtag symbol */}
          {/* Vertical bars */}
          <rect x="70" y="60" width="18" height="50" rx="9" fill="#E01E5A" />
          <rect x="112" y="90" width="18" height="50" rx="9" fill="#36C5F0" />
          
          {/* Horizontal bars */}
          <rect x="60" y="70" width="50" height="18" rx="9" fill="#2EB67D" />
          <rect x="90" y="112" width="50" height="18" rx="9" fill="#ECB22E" />
          
          {/* Small accent circles */}
          <circle cx="145" cy="75" r="8" fill="#E01E5A" />
          <circle cx="55" cy="125" r="8" fill="#36C5F0" />
        </svg>
      )
    },
    {
      name: "Career Tips",
      bgColor: "bg-cow-green",
      textColor: "text-white",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Lightbulb */}
          <path d="M 100 140 L 100 170" stroke="#fef08a" strokeWidth="8" fill="none" />
          <circle cx="100" cy="100" r="45" fill="#fde047" />
          <path d="M 100 55 Q 100 30, 120 35" fill="none" stroke="#fef08a" strokeWidth="6" strokeLinecap="round" />
          <rect x="85" y="135" width="30" height="15" rx="3" fill="#fef08a" />
          
          {/* Green rays */}
          <rect x="95" y="25" width="10" height="20" rx="5" fill="#86efac" />
          <rect x="150" y="50" width="20" height="10" rx="5" fill="#86efac" />
          <rect x="165" y="95" width="20" height="10" rx="5" fill="#86efac" />
          <rect x="30" y="50" width="20" height="10" rx="5" fill="#86efac" transform="rotate(0 40 55)" />
          <rect x="15" y="95" width="20" height="10" rx="5" fill="#86efac" />
        </svg>
      )
    },
    {
      name: "Events",
      bgColor: "bg-[#8b2f2f]",
      textColor: "text-white",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Ballot box base */}
          <path d="M 40 110 L 160 110 L 180 160 L 20 160 Z" fill="#ea580c" />
          <path d="M 40 110 L 160 110 L 180 160 L 20 160 Z" fill="#f97316" opacity="0.7" />
          
          {/* Ballot paper */}
          <rect x="70" y="60" width="60" height="80" rx="4" fill="#7dd3fc" />
          <rect x="75" y="65" width="50" height="70" rx="2" fill="#bae6fd" />
          
          {/* Checkmark */}
          <path d="M 85 100 L 95 110 L 115 85" fill="none" stroke="#7c2d12" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 px-6 font-rational">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#21191a] rounded-[3rem] p-8 md:p-16 text-center">
          {/* Icon placeholder */}
          <div className="w-16 h-16 mx-auto mb-8 bg-white rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-[#21191a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Our Community
          </h2>
          
          <p className="text-lg text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Connect with thousands of apprentices and training companies in our vibrant community. Share your experiences on{' '}
            <span className="underline">Slack</span>, discuss career tips in our Forum, and participate in community events to expand your professional network.
          </p>

          {/* Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map((platform, index) => (
              <div 
                key={index}
                className={`${platform.bgColor} ${platform.textColor} rounded-2xl p-8 min-h-[280px] flex flex-col items-center justify-between hover:scale-105 transition-transform cursor-pointer`}
              >
                {/* Illustration */}
                <div className="w-full h-40 mb-6 flex items-center justify-center">
                  {platform.illustration}
                </div>
                <h3 className="text-2xl font-bold">{platform.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GovernanceSection;