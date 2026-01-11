import { MapPin } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-gray-900">M N J Property Dealer</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#listings" className="text-gray-700 hover:text-emerald-600 transition-colors">
              Browse Lands
            </a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
