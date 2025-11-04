import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import EventsSection from '@/components/EventsSection';
import StatsSection from '@/components/StatsSection';
import SponsorsSection from '@/components/SponsorsSection';
import RegistrationSection from '@/components/RegistrationSection';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Add proper IDs for navigation */}
      <section id="home">
        <HeroSection />
      </section>
      
      <section id="about">
        <AboutSection />
      </section>
      
      <section id="events">
        <EventsSection />
      </section>
      
      <section id="stats">
        <StatsSection />
      </section>
      
      <section id="sponsors">
        <SponsorsSection />
      </section>
      
      <section id="registration">
        <RegistrationSection />
      </section>
      
      <Footer />
    </div>
  );
}