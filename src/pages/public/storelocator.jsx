import { useState, useEffect } from 'react';
import { stores } from '../../data/mockData';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

const StoreLocator = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sortedStores, setSortedStores] = useState(stores);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d.toFixed(1);
  };

  const deg2rad = (deg) => {
    return deg * (Math.PI / 180);
  };

  const getLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;

          setUserLocation({ lat: userLat, lng: userLng });

          // Sort stores by distance
          const storesWithDist = stores.map(store => ({
            ...store,
            distance: calculateDistance(userLat, userLng, store.lat, store.lng)
          })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

          setSortedStores(storesWithDist);
          setLoading(false);
        },
        (error) => {
          console.error(error);
          alert("Could not access your location. Please check browser permissions.");
          setLoading(false);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-[var(--color-background)] min-h-screen pb-20">

      {/* Header */}
      <div className="bg-[#1a1a1a] text-white py-16 text-center">
        <h1 className="text-4xl font-display font-medium mb-4">Find a Showroom</h1>
        <p className="text-white/60 max-w-xl mx-auto">
          Experience our collections in person. Visit one of our showrooms to feel the texture and testing the comfort.
        </p>
      </div>

      <div className="container-custom -mt-8">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-medium text-[var(--color-primary)]">Looking for the nearest store?</h3>
            <p className="text-sm text-gray-500">Allow location access to find showrooms near you.</p>
          </div>
          <button
            onClick={getLocation}
            className="btn-primary flex items-center gap-2"
            disabled={loading}
          >
            {loading ? 'Locating...' : <> <Navigation size={18} /> Use My Location </>}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedStores.map((store) => (
            <div key={store.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-[var(--color-primary)]/10 transition-all group">
              <div className="h-48 bg-gray-200 relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                  alt="Store Interior"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[var(--color-secondary)] shadow-sm">
                  <MapPin size={20} />
                </div>
                {store.distance && (
                  <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold flex items-center gap-1">
                    <Navigation size={12} /> {store.distance} km away
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-[var(--color-primary)] mb-2">{store.name}</h3>
                <p className="text-gray-500 mb-4">{store.address}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <Phone size={16} className="mt-0.5 text-[var(--color-secondary)]" />
                    <span>{store.phone || "+977 1-4000000"}</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <Clock size={16} className="mt-0.5 text-[var(--color-secondary)]" />
                    <span>Open 10:00 AM - 8:00 PM</span>
                  </div>
                </div>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${store.lat},${store.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full btn-outline py-3 text-sm flex justify-center"
                >
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoreLocator;