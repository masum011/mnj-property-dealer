import { MapPin, Maximize2, IndianRupee , Mail, Phone } from 'lucide-react';
import type { Database } from '../lib/database.types';

type Land = Database['public']['Tables']['lands']['Row'];

interface LandCardProps {
  land: Land;
  onEnquire: (land: Land) => void;
}

export default function LandCard({ land, onEnquire }: LandCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <img
          src={land.image_url}
          alt={land.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {land.status.charAt(0).toUpperCase() + land.status.slice(1)}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{land.title}</h3>

        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-2 text-emerald-600" />
          <span className="text-sm">{land.city}, Mumbai</span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{land.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center">
            <IndianRupee className="h-5 w-5 text-emerald-600 mr-2" />
            <div>
              <p className="text-xs text-gray-500">Price</p>
              <p className="text-lg font-bold text-gray-900">{formatPrice(land.price)}</p>
            </div>
          </div>
          <div className="flex items-center">
            <Maximize2 className="h-5 w-5 text-emerald-600 mr-2" />
            <div>
              <p className="text-xs text-gray-500">Size</p>
              <p className="text-lg font-bold text-gray-900">{land.area_acres} acres</p>
            </div>
          </div>
        </div>

        {land.features && land.features.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {land.features.slice(0, 3).map((feature, index) => (
                <span
                  key={index}
                  className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium"
                >
                  {feature}
                </span>
              ))}
              {land.features.length > 3 && (
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                  +{land.features.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        <div className="border-t pt-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-gray-900">{land.contact_name}</p>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <Phone className="h-3 w-3 mr-1" />
                {/* {land.contact_phone} */}{}+91 9800252637
              </div>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <Mail className="h-3 w-3 mr-1" />
                {land.contact_email}
              </div>
            </div>
          </div>

          <button
            onClick={() => onEnquire(land)}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
          >
            Send Enquiry
          </button>
        </div>
      </div>
    </div>
  );
}
