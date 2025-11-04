export default function SponsorsSection() {
  // Create array of sponsor logos with more variety
  const sponsors = [
    'Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Netflix', 'Tesla', 'IBM',
    'Intel', 'NVIDIA', 'Adobe', 'Spotify', 'Uber', 'Airbnb', 'Twitter', 'LinkedIn',
    'GitHub', 'Figma', 'Slack', 'Zoom', 'Dropbox', 'Salesforce'
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              OUR SPONSORS
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Powered by industry leaders who believe in innovation and excellence
          </p>
        </div>

        {/* Scrolling Sponsors - First Row */}
        <div className="relative mb-8">
          <div className="flex animate-scroll-left space-x-12">
            {/* First set */}
            {sponsors.slice(0, 11).map((sponsor, index) => (
              <div 
                key={`first-${index}`}
                className="flex-shrink-0 group"
              >
                <div className="w-40 h-20 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600/20 hover:to-pink-600/20 transition-all duration-500 border border-gray-700/50 hover:border-purple-500/50 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/20">
                  <span className="text-white font-bold text-lg group-hover:text-purple-300 transition-colors duration-300">
                    {sponsor}
                  </span>
                </div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {sponsors.slice(0, 11).map((sponsor, index) => (
              <div 
                key={`first-dup-${index}`}
                className="flex-shrink-0 group"
              >
                <div className="w-40 h-20 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600/20 hover:to-pink-600/20 transition-all duration-500 border border-gray-700/50 hover:border-purple-500/50 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/20">
                  <span className="text-white font-bold text-lg group-hover:text-purple-300 transition-colors duration-300">
                    {sponsor}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scrolling Sponsors - Second Row (Reverse Direction) */}
        <div className="relative">
          <div className="flex animate-scroll-right space-x-12">
            {/* First set */}
            {sponsors.slice(11).map((sponsor, index) => (
              <div 
                key={`second-${index}`}
                className="flex-shrink-0 group"
              >
                <div className="w-40 h-20 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600/20 hover:to-cyan-600/20 transition-all duration-500 border border-gray-700/50 hover:border-blue-500/50 hover:scale-110 hover:shadow-xl hover:shadow-blue-500/20">
                  <span className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors duration-300">
                    {sponsor}
                  </span>
                </div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {sponsors.slice(11).map((sponsor, index) => (
              <div 
                key={`second-dup-${index}`}
                className="flex-shrink-0 group"
              >
                <div className="w-40 h-20 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600/20 hover:to-cyan-600/20 transition-all duration-500 border border-gray-700/50 hover:border-blue-500/50 hover:scale-110 hover:shadow-xl hover:shadow-blue-500/20">
                  <span className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors duration-300">
                    {sponsor}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          <p className="text-gray-400 mb-6">Want to sponsor DRESTEIN-25?</p>
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30">
            Become a Sponsor
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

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
        
        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }
        
        .animate-scroll-right {
          animation: scroll-right 25s linear infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}