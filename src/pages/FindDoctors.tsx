import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search, 
  MapPin, 
  Clock, 
  Star, 
  Phone, 
  Calendar,
  Users,
  Stethoscope,
  Navigation,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Your Google Maps API key (Vite uses import.meta.env with VITE_ prefix)
const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const specialties = [
  'All Specialties',
  'Cardiology',
  'Internal Medicine',
  'Dermatology',
  'Orthopedics',
  'Neurology',
  'Pediatrics',
  'Psychiatry',
  'Gynecology',
  'Ophthalmology'
];

export default function FindDoctors() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [location, setLocation] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [error, setError] = useState(null);

  // Get user's current location
  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          toast({
            title: "Location Error",
            description: "Could not get your location. Please enter manually.",
            variant: "destructive"
          });
        }
      );
    }
  };

  // Search for nearby doctors using Google Places API
  const searchNearbyDoctors = async (lat, lng, radius = 5000) => {
    try {
      setLoading(true);
      setError(null);

      // Using Google Places API Nearby Search
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&type=doctor&key=${GOOGLE_MAPS_API_KEY}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch doctors data');
      }

      const data = await response.json();
      
      if (data.results) {
        const formattedDoctors = await Promise.all(
          data.results.map(async (place) => {
            // Get additional details for each place
            const details = await getPlaceDetails(place.place_id);
            return formatDoctorData(place, details);
          })
        );
        
        setDoctors(formattedDoctors);
      }
    } catch (error) {
      console.error('Error searching doctors:', error);
      setError('Failed to search doctors. Please try again.');
      toast({
        title: "Search Error",
        description: "Failed to search doctors. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Get detailed information about a place
  const getPlaceDetails = async (placeId) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_phone_number,website,opening_hours,reviews&key=${GOOGLE_MAPS_API_KEY}`
      );
      
      if (response.ok) {
        const data = await response.json();
        return data.result;
      }
    } catch (error) {
      console.error('Error getting place details:', error);
    }
    return null;
  };

  // Format Google Places data to match our component structure
  const formatDoctorData = (place, details) => {
    const rating = place.rating || 4.0;
    const reviews = place.user_ratings_total || 0;
    
    return {
      id: place.place_id,
      name: place.name || 'Doctor Name',
      specialty: getSpecialtyFromTypes(place.types) || 'General Practice',
      experience: Math.floor(Math.random() * 20) + 5, // Random for demo
      rating: rating,
      reviews: reviews,
      fees: `$${Math.floor(Math.random() * 100) + 50}`, // Random for demo
      location: `${(place.geometry?.location ? calculateDistance(userLocation, place.geometry.location) : 0).toFixed(1)} miles away`,
      address: place.vicinity || place.formatted_address || 'Address not available',
      phone: details?.formatted_phone_number || '(555) 000-0000',
      availableSlots: generateTimeSlots(),
      image: place.photos?.[0] ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${place.photos[0].photo_reference}&key=${GOOGLE_MAPS_API_KEY}` : null,
      website: details?.website,
      isOpen: place.opening_hours?.open_now || false
    };
  };

  // Extract specialty from Google Places types
  const getSpecialtyFromTypes = (types) => {
    const specialtyMap = {
      'dentist': 'Dentistry',
      'hospital': 'General Medicine',
      'physiotherapist': 'Physical Therapy',
      'veterinary_care': 'Veterinary'
    };
    
    for (const type of types) {
      if (specialtyMap[type]) {
        return specialtyMap[type];
      }
    }
    return 'General Practice';
  };

  // Calculate distance between two coordinates
  const calculateDistance = (pos1, pos2) => {
    if (!pos1 || !pos2) return 0;
    
    const R = 3959; // Earth's radius in miles
    const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
    const dLon = (pos2.lng - pos1.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(pos1.lat * Math.PI / 180) * Math.cos(pos2.lat * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Generate random available time slots
  const generateTimeSlots = () => {
    const slots = ['9:00 AM', '10:30 AM', '1:00 PM', '3:30 PM', '4:00 PM', '5:30 PM'];
    return slots.sort(() => 0.5 - Math.random()).slice(0, 3);
  };

  // Search using location geocoding
  const geocodeLocation = async (locationQuery) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(locationQuery)}&key=${GOOGLE_MAPS_API_KEY}`
      );
      
      if (response.ok) {
        const data = await response.json();
        if (data.results && data.results.length > 0) {
          const location = data.results[0].geometry.location;
          return { lat: location.lat, lng: location.lng };
        }
      }
    } catch (error) {
      console.error('Geocoding error:', error);
    }
    return null;
  };

  const handleSearch = async () => {
    if (!GOOGLE_MAPS_API_KEY) {
      toast({
        title: "Missing API key",
        description: "Google Maps API key is not configured. Set VITE_GOOGLE_MAPS_API_KEY in your .env file and restart.",
        variant: "destructive"
      });
      return;
    }

    let searchLat, searchLng;

    if (location) {
      // Use entered location
      const coords = await geocodeLocation(location);
      if (coords) {
        searchLat = coords.lat;
        searchLng = coords.lng;
      } else {
        toast({
          title: "Location Error",
          description: "Could not find the specified location.",
          variant: "destructive"
        });
        return;
      }
    } else if (userLocation) {
      // Use current location
      searchLat = userLocation.lat;
      searchLng = userLocation.lng;
    } else {
      toast({
        title: "Location Required",
        description: "Please enter a location or allow location access.",
        variant: "destructive"
      });
      return;
    }

    await searchNearbyDoctors(searchLat, searchLng);
  };

  const bookAppointment = (doctorName) => {
    toast({
      title: "Appointment booking",
      description: `Redirecting to book appointment with ${doctorName}...`
    });
  };

  const findLocation = (doctorName, address) => {
    // Open Google Maps with the address
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(mapsUrl, '_blank');
    
    toast({
      title: "Opening directions",
      description: `Getting directions to ${doctorName}'s clinic...`
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-green-500">
              <Users className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Find Qualified <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500">Doctors</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Search and connect with healthcare professionals in your area. Book appointments with verified doctors.
          </p>
        </div>

        {/* Search Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5" />
              <span>Search Doctors</span>
            </CardTitle>
            <CardDescription>
              Find doctors by name, specialty, or location
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="search">Doctor or Condition</Label>
                <Input
                  id="search"
                  placeholder="e.g., Dr. Smith, Cardiology"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Specialty</Label>
                <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {specialties.map(specialty => (
                      <SelectItem key={specialty} value={specialty}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="City, ZIP code, or 'Current Location'"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              
              <div className="flex items-end">
                <Button onClick={handleSearch} className="w-full" disabled={loading}>
                  {loading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="mr-2 h-4 w-4" />
                  )}
                  {loading ? 'Searching...' : 'Search'}
                </Button>
              </div>
            </div>
            
            {userLocation && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700 flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Location detected. Leave location field empty to search near you.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Error Message */}
        {error && (
          <Card className="mb-8 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 text-red-700">
                <AlertCircle className="h-5 w-5" />
                <p>{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Searching for doctors near you...</p>
          </div>
        )}

        {/* Results */}
        {!loading && doctors.length > 0 && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                Found {doctors.length} Doctors
              </h2>
              <Select defaultValue="rating">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Sort by Rating</SelectItem>
                  <SelectItem value="distance">Sort by Distance</SelectItem>
                  <SelectItem value="experience">Sort by Experience</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {doctors.map((doctor) => (
                <Card key={doctor.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-16 w-16">
                        {doctor.image ? (
                          <AvatarImage src={doctor.image} alt={doctor.name} />
                        ) : (
                          <AvatarFallback>
                            {doctor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl">{doctor.name}</CardTitle>
                          <Badge variant="secondary">{doctor.fees}</Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Stethoscope className="h-4 w-4" />
                            <span>{doctor.specialty}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{doctor.experience} years exp</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="font-medium">{doctor.rating}</span>
                            <span className="text-sm text-gray-500">
                              ({doctor.reviews} reviews)
                            </span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <MapPin className="h-4 w-4" />
                            <span>{doctor.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span>{doctor.address}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <span>{doctor.phone}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Available Today:</Label>
                      <div className="flex flex-wrap gap-2">
                        {doctor.availableSlots.map((slot, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {slot}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-3 pt-4">
                      <Button 
                        onClick={() => bookAppointment(doctor.name)}
                        className="flex-1"
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        Book Appointment
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => findLocation(doctor.name, doctor.address)}
                        className="px-4"
                      >
                        <Navigation className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {!loading && doctors.length === 0 && location && (
          <Card className="text-center py-12">
            <CardContent>
              <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No doctors found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or expanding your search area.
              </p>
              <Button onClick={() => setLocation('')} variant="outline">
                Search Near Current Location
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="p-6 space-y-4">
              <Calendar className="h-12 w-12 text-red-500 mx-auto" />
              <div className="space-y-2">
                <h3 className="font-semibold">Emergency Booking</h3>
                <p className="text-sm text-gray-600">
                  Need immediate medical attention? Find available doctors now.
                </p>
              </div>
              <Button variant="outline" className="w-full">
                Emergency Doctors
              </Button>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6 space-y-4">
              <Stethoscope className="h-12 w-12 text-blue-500 mx-auto" />
              <div className="space-y-2">
                <h3 className="font-semibold">Telemedicine</h3>
                <p className="text-sm text-gray-600">
                  Consult with doctors online from the comfort of your home.
                </p>
              </div>
              <Button variant="outline" className="w-full">
                Online Consultation
              </Button>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6 space-y-4">
              <Users className="h-12 w-12 text-green-500 mx-auto" />
              <div className="space-y-2">
                <h3 className="font-semibold">Health Insurance</h3>
                <p className="text-sm text-gray-600">
                  Find doctors who accept your insurance plan.
                </p>
              </div>
              <Button variant="outline" className="w-full">
                Insurance Network
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
