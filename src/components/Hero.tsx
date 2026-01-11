export default function Hero() {
  const scrollToListings = () => {
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-gradient-to-r from-emerald-700 to-teal-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Find Your Perfect<br />Piece of Land
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-emerald-50 max-w-3xl mx-auto">
            Discover prime real estate opportunities across the country. From mountain views to waterfront properties, your dream land awaits.
          </p>
          <button
            onClick={scrollToListings}
            className="bg-white text-emerald-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Properties
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  );
}
