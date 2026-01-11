import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchFilter from './components/SearchFilter';
import LandCard from './components/LandCard';
import EnquiryModal from './components/EnquiryModal';
import { supabase } from './lib/supabase';
import type { Database } from './lib/database.types';

type Land = Database['public']['Tables']['lands']['Row'];

function App() {
  const [lands, setLands] = useState<Land[]>([]);
  const [filteredLands, setFilteredLands] = useState<Land[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLand, setSelectedLand] = useState<Land | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    fetchLands();
  }, []);

  useEffect(() => {
    filterLands();
  }, [lands, searchTerm, minPrice, maxPrice]);

  const fetchLands = async () => {
    try {
      const { data, error } = await supabase
        .from('lands')
        .select('*')
        .eq('status', 'available')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setLands(data || []);
    } catch (error) {
      console.error('Error fetching lands:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLands = () => {
    let filtered = [...lands];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (land) =>
          land.city.toLowerCase().includes(term) ||
          land.state.toLowerCase().includes(term) ||
          land.location.toLowerCase().includes(term) ||
          land.title.toLowerCase().includes(term)
      );
    }

    if (minPrice) {
      const min = parseFloat(minPrice);
      filtered = filtered.filter((land) => land.price >= min);
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      filtered = filtered.filter((land) => land.price <= max);
    }

    setFilteredLands(filtered);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
  };

  const handleEnquire = (land: Land) => {
    setSelectedLand(land);
  };

  const handleCloseModal = () => {
    setSelectedLand(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="listings">
        <SearchFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          onReset={handleResetFilters}
        />

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-12 w-12 text-emerald-600 animate-spin" />
          </div>
        ) : filteredLands.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">
              No lands found matching your criteria. Try adjusting your filters.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredLands.length}</span>{' '}
                {filteredLands.length === 1 ? 'property' : 'properties'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredLands.map((land) => (
                <LandCard key={land.id} land={land} onEnquire={handleEnquire} />
              ))}
            </div>
          </>
        )}
      </main>
      <footer className="bg-gray-900 text-white py-10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">

          <p className="text-lg font-semibold">
            M N J Property Dealer
          </p>

          <p className="text-sm text-gray-400">
            GSTIN: 09ACFFM6978C1ZU
          </p>

          <p className="text-sm text-gray-400">
            Badhni Bazar, Parsohiya, Siddharthnagar, Uttar Pradesh – 272205
          </p>

          <p className="text-xs text-gray-500 pt-3">
            &copy; 2026 M N J Property Dealer. All rights reserved.
            Find your perfect piece of land today.
          </p>

        </div>
      </footer>


      {selectedLand && <EnquiryModal land={selectedLand} onClose={handleCloseModal} />}
    </div>
  );
}

export default App;
