import { useEffect, useState, useRef } from 'react';

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    events: 0,
    speakers: 0,
    prize: 0,
    workshops: 0
  });
  
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { 
      id: 'events', 
      label: 'Events', 
      value: 50, 
      suffix: '+', 
      icon: '🎯',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      id: 'speakers', 
      label: 'Expert Speakers', 
      value: 25, 
      suffix: '+', 
      icon: '🎤',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      id: 'prize', 
      label: 'Prize Pool', 
      value: 5, 
      suffix: 'L+', 
      icon: '💰',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      id: 'workshops', 
      label: 'Workshops', 
      value: 15, 
      suffix: '+', 
      icon: '🛠️',
      color: 'from-orange-500 to-red-500'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat) => {
        let start = 0;
        const end = stat.value;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCounts(prev => ({ ...prev, [stat.id]: end }));
            clearInterval(timer);
          } else {
            setCounts(prev => ({ ...prev, [stat.id]: Math.floor(start) }));
          }
        }, 16);
      });
    }
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-black via-gray-900 to-purple-900/20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              EVENT HIGHLIGHTS
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Glowing Background Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>
              
              {/* Icon */}
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              
              {/* Counter */}
              <div className="mb-4">
                <span className={`text-5xl md:text-6xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent block leading-none`}>
                  {counts[stat.id as keyof typeof counts]}{stat.suffix}
                </span>
              </div>
              
              {/* Label */}
              <p className="text-gray-300 text-lg font-semibold group-hover:text-white transition-colors duration-300">
                {stat.label}
              </p>

              {/* Animated Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} 
                   style={{ padding: '2px', background: `linear-gradient(45deg, transparent, ${stat.color.split(' ')[1]}, transparent)` }}>
                <div className="w-full h-full bg-gray-800/90 rounded-2xl"></div>
              </div>

              {/* Floating Particles */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className={`absolute w-2 h-2 bg-gradient-to-r ${stat.color} rounded-full opacity-0 group-hover:opacity-70 animate-bounce`}
                    style={{
                      left: `${20 + i * 30}%`,
                      top: `${10 + i * 20}%`,
                      animationDelay: `${i * 0.5}s`,
                      animationDuration: '2s'
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {['🏆 Best Tech Fest 2024', '🌟 Innovation Award', '🎯 Excellence in Education'].map((badge, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-6 py-3 text-white font-semibold hover:scale-105 transition-transform duration-300 animate-fade-in-up"
              style={{ animationDelay: `${3 + index * 0.2}s` }}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}