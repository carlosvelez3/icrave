import { Coffee, MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import { locationInfo } from '../data/siteData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-6 w-6 text-amber-500" />
              <span className="text-xl font-bold text-white">iCrave Café</span>
            </div>
            <p className="text-sm leading-relaxed">
              Where quality meets community. Serving Leesville with exceptional coffee,
              thoughtfully prepared food, and genuine hospitality.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Visit Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-amber-500 flex-shrink-0" />
                <div>
                  <p>{locationInfo.address}</p>
                  <p>{locationInfo.city}, {locationInfo.state} {locationInfo.zip}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <a href={`tel:${locationInfo.phone}`} className="hover:text-amber-500 transition-colors">
                  {locationInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <a href={`mailto:${locationInfo.email}`} className="hover:text-amber-500 transition-colors">
                  {locationInfo.email}
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Hours</h3>
            <div className="space-y-2 text-sm">
              {Object.entries(locationInfo.hours).map(([day, hours]) => (
                <div key={day} className="flex justify-between">
                  <span className="font-medium text-white">{day}</span>
                  <span>{hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-stone-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">
              © {currentYear} iCrave Café. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/cafeguro"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-800 hover:bg-amber-700 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/icrave.cafe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-stone-800 hover:bg-amber-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
