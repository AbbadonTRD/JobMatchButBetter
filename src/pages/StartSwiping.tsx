import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import heroDecoration from '@/assets/hero-decoration.png';
import matchingIllustration from '@/assets/matching-illustration.png';

const StartSwiping = () => {
  return (
    <div className="min-h-screen bg-cow-pink font-rational">
      <Navigation />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold text-purple-dark mb-6" style={{ fontFamily: "'Roboto Mono', monospace" }}>
              Swipe your way to your dream job
            </h1>
            <p className="text-lg text-stone-700 mb-8 max-w-xl">
              JobMatch has the smartest matching algorithm and the most advanced job discovery platform - so you can find any career opportunity you can imagine
            </p>
            <button className="bg-purple-dark text-white font-bold px-8 py-4 rounded-full hover:bg-purple-900 transition-colors text-lg">
              Start swiping
            </button>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img src={heroDecoration} alt="Job matching illustration" className="w-full max-w-md" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 mb-20">
        <div className="bg-purple-light rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <h3 className="text-4xl sm:text-5xl font-bold text-purple-dark mb-2">50K+</h3>
              <p className="text-purple-dark/70 text-sm">active job seekers daily</p>
            </div>
            <div className="text-center border-l border-r border-purple-dark/20">
              <h3 className="text-4xl sm:text-5xl font-bold text-purple-dark mb-2">#1</h3>
              <p className="text-purple-dark/70 text-sm">swipe-based job platform by matches</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl sm:text-5xl font-bold text-purple-dark mb-2">5M+</h3>
              <p className="text-purple-dark/70 text-sm">successful job matches</p>
            </div>
          </div>
          <div className="text-center">
            <a href="#" className="text-purple-dark font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all">
              View all metrics →
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Card */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 mb-20">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.003-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
              </svg>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              The leading swipe-based job matching platform
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              JobMatch leverages AI matching, smart recommendations, and the largest network of employers to bring you personalized, perfect-fit job opportunities
            </p>
          </div>
          
          <div className="rounded-2xl overflow-hidden">
            <img src={matchingIllustration} alt="How matching works" className="w-full" />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-8 h-8">
              <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm11.378-3.917c-.89-.777-2.366-.777-3.255 0a.75.75 0 01-.988-1.129c1.454-1.272 3.776-1.272 5.23 0 1.513 1.324 1.513 3.518 0 4.842a3.75 3.75 0 01-.837.552c-.676.328-1.028.774-1.028 1.152v.75a.75.75 0 01-1.5 0v-.75c0-1.279 1.06-2.107 1.875-2.502.182-.088.351-.199.503-.331.83-.727.83-1.857 0-2.584zM12 18a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            JobMatch uses AI-powered matching to connect you with opportunities that fit your skills and preferences
          </p>
        </div>

        <div className="space-y-20">
          {/* Profile Matching */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Profile Matching</h3>
              <p className="text-stone-600 text-lg mb-6">
                Our AI analyzes your profile, skills, and preferences to show you personalized job recommendations. Swipe right on opportunities that interest you.
              </p>
              <button className="bg-purple-dark text-white font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition-colors">
                Learn more
              </button>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-12 aspect-square flex items-center justify-center">
              <div className="bg-purple-300 rounded-full w-48 h-48 flex items-center justify-center relative">
                <div className="absolute top-8 left-8 bg-white rounded-full w-16 h-16 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-purple-600">
                    <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-6xl">💰</span>
              </div>
            </div>
          </div>

          {/* Smart Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-purple-500 to-pink-400 rounded-3xl p-12 aspect-square flex items-center justify-center">
                <div className="bg-purple-900 rounded-3xl w-48 h-48 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-pink-300 rounded-tl-[100px]"></div>
                  <span className="text-6xl relative z-10">🧠</span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Smart Recommendations</h3>
              <p className="text-stone-600 text-lg mb-6">
                Machine learning algorithms continuously improve your job feed based on your swipes and preferences, finding better matches over time.
              </p>
              <button className="bg-purple-dark text-white font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition-colors">
                Learn more
              </button>
            </div>
          </div>

          {/* Instant Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Instant Applications</h3>
              <p className="text-stone-600 text-lg mb-6">
                When you match with a job, your application is automatically sent to the employer with your tailored resume, giving you instant visibility.
              </p>
              <p className="text-stone-600 text-base mb-6">
                The employer that reviews your application first gets priority access to connect with you - so speed matters for everyone involved.
              </p>
              <button className="bg-purple-dark text-white font-bold px-6 py-3 rounded-full hover:bg-purple-900 transition-colors">
                Learn more
              </button>
            </div>
            <div className="bg-gradient-to-br from-pink-400 to-purple-300 rounded-3xl p-12 aspect-square flex items-center justify-center relative">
              <div className="absolute top-8 right-8 flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full" style={{
                    background: i === 1 ? '#ea580c' : i === 2 ? '#7c3aed' : i === 3 ? '#c084fc' : '#1f2937',
                    transform: `translateX(-${(i - 1) * 8}px)`
                  }}></div>
                ))}
              </div>
              <div className="absolute bottom-8 left-8 flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full" style={{
                    background: i === 1 ? '#7c3aed' : i === 2 ? '#c084fc' : i === 3 ? '#ea580c' : '#f0abfc',
                    transform: `translateX(-${(i - 1) * 8}px)`
                  }}></div>
                ))}
              </div>
              <span className="text-7xl">💎</span>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="bg-gray-900 text-white py-20 mb-20 rounded-t-[120px]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-gray-900">
                <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 010 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 01-1.422 0l-.395-1.183a1.5 1.5 0 00-.948-.948l-1.183-.395a.75.75 0 010-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0116.5 15z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Going beyond the basics</h2>
            <p className="text-stone-300 text-lg max-w-2xl mx-auto">
              Thanks to our advanced platform, JobMatch can do things other job boards can't
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Advanced matching features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-8">
                <h4 className="font-bold text-xl mb-3">Skill-based filters</h4>
                <p className="text-purple-100 text-sm mb-6">
                  Set specific skill requirements and experience levels. JobMatch shows you only jobs that match your exact capabilities.
                </p>
                <div className="bg-purple-400 rounded-2xl h-32 flex items-center justify-center">
                  <div className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">+</div>
                    <div className="w-16 h-16 bg-orange-500 rounded-full"></div>
                    <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">+</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-300 to-pink-200 rounded-2xl p-8 text-gray-900">
                <h4 className="font-bold text-xl mb-3">Salary preferences</h4>
                <p className="text-pink-900 text-sm mb-6">
                  Set your salary expectations and get matched with roles that meet your requirements, with full transparency upfront.
                </p>
                <div className="bg-purple-500 rounded-2xl h-32 p-4 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 200 100">
                    <polyline points="10,80 50,60 90,40 130,50 170,30" fill="none" stroke="#f472b6" strokeWidth="3" />
                    <circle cx="50" cy="60" r="4" fill="#f97316" />
                    <circle cx="90" cy="40" r="4" fill="#f97316" />
                    <circle cx="130" cy="50" r="4" fill="#f97316" />
                  </svg>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-2xl p-8">
                <h4 className="font-bold text-xl mb-3">Location matching</h4>
                <p className="text-purple-200 text-sm mb-6">
                  Find remote, hybrid, or in-office roles in your preferred locations. Set multiple locations and flexibility preferences.
                </p>
                <div className="bg-purple-300 rounded-2xl h-32 flex items-center justify-center gap-4">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">✓</span>
                  </div>
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center relative">
                    <span className="text-3xl">🐮</span>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-xs">✨</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-center mb-8">Smart application features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-pink-200 to-pink-100 rounded-2xl p-8 text-gray-900">
                <h4 className="font-bold text-xl mb-3">Resume optimization</h4>
                <p className="text-pink-900 text-sm mb-6">
                  AI tailors your resume for each job application, highlighting the most relevant experience and skills for that specific role.
                </p>
                <div className="bg-purple-700 rounded-2xl h-32 flex items-center justify-center p-4">
                  <div className="text-pink-200 text-center text-xs">
                    <div className="mb-2">📄</div>
                    <div className="w-16 h-1 bg-orange-500 mx-auto mb-1"></div>
                    <div className="w-12 h-1 bg-pink-300 mx-auto mb-1"></div>
                    <span className="text-2xl">$</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8">
                <h4 className="font-bold text-xl mb-3">Interview scheduler</h4>
                <p className="text-purple-100 text-sm mb-6">
                  When employers are interested, our platform automatically coordinates interview times based on your availability.
                </p>
                <div className="bg-pink-300 rounded-2xl h-32 flex items-center justify-center">
                  <div className="flex items-center gap-2">
                    <span className="text-4xl">&lt;</span>
                    <div className="w-16 h-16 bg-orange-500 rounded-full"></div>
                    <span className="text-4xl">&gt;</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-2xl p-8">
                <h4 className="font-bold text-xl mb-3">Application tracking</h4>
                <p className="text-purple-200 text-sm mb-6">
                  Monitor all your applications in one place with real-time status updates and employer engagement notifications.
                </p>
                <div className="bg-purple-300 rounded-2xl h-32 flex items-center justify-center">
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                      <div className="w-4 h-4 bg-orange-500 rounded"></div>
                      <div className="w-4 h-4 bg-white rounded"></div>
                      <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    </div>
                    <div className="w-16 h-16 bg-purple-600 rounded-full mx-auto"></div>
                    <div className="flex gap-2 justify-center">
                      <div className="w-4 h-4 bg-white rounded"></div>
                      <div className="w-4 h-4 bg-orange-500 rounded"></div>
                      <div className="w-4 h-4 bg-white rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StartSwiping;
