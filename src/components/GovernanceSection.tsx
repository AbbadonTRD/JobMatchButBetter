import React from 'react';

const GovernanceSection: React.FC = () => {
  const platforms = [
    {
      name: "Discord",
      bgColor: "bg-[#f5c2b8]",
      textColor: "text-cow-dark"
    },
    {
      name: "Forum",
      bgColor: "bg-cow-green",
      textColor: "text-white"
    },
    {
      name: "Snapshot",
      bgColor: "bg-[#8b2f2f]",
      textColor: "text-white"
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-cow-dark rounded-[3rem] p-8 md:p-16 text-center">
          {/* Icon placeholder */}
          <div className="w-16 h-16 mx-auto mb-8 bg-white rounded-2xl flex items-center justify-center">
            <svg className="w-8 h-8 text-cow-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Governance
          </h2>
          
          <p className="text-lg text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Anyone can join CoW DAO by holding{' '}
            <span className="underline">COW tokens</span>. Tokenholders contribute to CoW DAO's mission by participating in "CoWmunity" discussions on Discord, by adding proposals to the CoW DAO Forum, and by voting on governance actions in Snapshot.
          </p>

          {/* Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map((platform, index) => (
              <div 
                key={index}
                className={`${platform.bgColor} ${platform.textColor} rounded-2xl p-8 min-h-[200px] flex flex-col items-center justify-center hover:scale-105 transition-transform cursor-pointer`}
              >
                {/* Icon placeholder */}
                <div className="w-20 h-20 mb-4 opacity-50 flex items-center justify-center">
                  <div className="w-full h-full rounded-xl bg-current opacity-20"></div>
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