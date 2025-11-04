import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { name: 'Facebook', icon: <Facebook className="w-5 h-5" />, url: '#' },
    { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, url: '#' },
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, url: '#' },
    { name: 'YouTube', icon: <Youtube className="w-5 h-5" />, url: '#' }
  ];

  const pageLinks = [
    { name: 'Home', url: '#' },
    { name: 'About', url: '#' },
    { name: 'Events', url: '#' },
    { name: 'Team', url: '#' }
  ];

  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">DRESTEIN</h3>
            <p className="text-purple-400 font-semibold">2025</p>
            <p className="text-gray-300 leading-relaxed">
              Innovating the future with cutting-edge technology and creative solutions.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Site Views:</span>
              <img 
                src="/api/placeholder/100/20" 
                alt="Site counter" 
                className="h-5"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">FOLLOW US</h4>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url}
                  className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors duration-300"
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
              <a 
                href="#"
                className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors duration-300"
              >
                <div className="w-5 h-5 bg-purple-500 rounded"></div>
                <span>Arattai</span>
              </a>
            </div>
          </div>

          {/* Pages & Location */}
          <div className="space-y-6">
            {/* Pages */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">PAGES</h4>
              <div className="space-y-2">
                {pageLinks.map((page) => (
                  <a 
                    key={page.name}
                    href={page.url}
                    className="block text-gray-300 hover:text-purple-400 transition-colors duration-300"
                  >
                    {page.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">LOCATION</h4>
              <div className="space-y-2 text-gray-300 text-sm">
                <div className="flex items-start space-x-2">
                  <span>📍</span>
                  <div>
                    <p>Saveetha Nagar,</p>
                    <p>Sriperumbadur Taluk, Kanchipuram District</p>
                    <p>Chennai - 602105</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span>📞</span>
                  <span>+91 89399 02737</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span>✉️</span>
                  <span>drestein@saveetha.ac.in</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400 text-sm">
            Copyright © DRESTEIN 2025 - Saveetha Engineering College. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}