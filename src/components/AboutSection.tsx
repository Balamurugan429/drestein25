import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, GraduationCap, Users } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: <Lightbulb className="w-8 h-8 text-purple-400" />,
      title: "The Innovation Hub",
      description: "Showcase cutting-edge projects and breakthrough technologies"
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-pink-400" />,
      title: "Learning Platform",
      description: "Workshops, seminars, and hands-on sessions with industry experts"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-400" />,
      title: "Networking Zone",
      description: "Connect with like-minded individuals and industry professionals"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">ABOUT </span>
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DRESTEIN
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            A premier technical festival bringing together the brightest minds in technology, 
            innovation, and creativity for an unforgettable experience.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-sm"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="p-4 rounded-full bg-gray-700/50">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}