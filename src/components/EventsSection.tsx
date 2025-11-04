import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Tag } from 'lucide-react';

export default function EventsSection() {
  const events = [
    {
      id: 1,
      title: "Techscape",
      image: "/api/placeholder/400/250",
      date: "2025-11-08",
      time: "08:00",
      category: "Technical",
      type: "Common Event"
    },
    {
      id: 2,
      title: "NO CODE RUSH",
      image: "/api/placeholder/400/250",
      date: "2025-11-08",
      time: "08:00",
      category: "Technical",
      type: "Common Event"
    },
    {
      id: 3,
      title: "FRONTEND FUSION",
      image: "/api/placeholder/400/250",
      date: "2025-11-08",
      time: "09:00",
      category: "Technical",
      type: "Common Event"
    },
    {
      id: 4,
      title: "LOGICLOOM",
      image: "/api/placeholder/400/250",
      date: "2025-11-07",
      time: "01:00",
      category: "Technical",
      type: "Common Event"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Events
          </h2>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {events.map((event) => (
            <Card 
              key={event.id}
              className="bg-gray-800/50 border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-sm overflow-hidden group cursor-pointer"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {event.title}
                </h3>
                
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span>{event.date}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-pink-400" />
                    <span>{event.time}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-blue-400" />
                    <span>{event.category}</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <span className="inline-block px-3 py-1 bg-purple-600/20 text-purple-300 text-xs rounded-full">
                    {event.type}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="text-center">
          <Button 
            size="lg"
            variant="outline" 
            className="!bg-transparent !hover:bg-transparent border-purple-500 text-purple-400 hover:text-purple-300 px-8 py-3"
          >
            Explore More
          </Button>
        </div>
      </div>
    </section>
  );
}