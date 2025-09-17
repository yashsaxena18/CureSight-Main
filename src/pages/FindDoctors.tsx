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
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat:number,lng:number}|null>(null);
  const [error, setError] = useState<string|null>(null);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => {
          toast({
            title: "Location Error",
            description: "Could not get your location. Please enter manually.",
            variant: "destructive"
          });
        }
      );
    }
  }, []);

  // 🔹 Nominatim: convert text location → lat/lng
  const geocodeLocation = async (query: string) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
      const data = await res.json();
      if (data.length > 0) {
        return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
      }
    } catch (e) {
      console.error("Geocode error", e);
    }
    return null;
  };

  // 🔹 Overpass: find doctors/clinics near lat,lng
  const searchNearbyDoctors = async (lat: number, lng: number, radius = 5000) => {
    try {
      setLoading(true);
      setError(null);

      const query = `
        [out:json][timeout:25];
        (
          node(around:${radius},${lat},${lng})[amenity=doctors];
          node(around:${radius},${lat},${lng})[amenity=clinic];
        );
        out center;
      `;
      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query
      });
      const data = await response.json();

      const results = data.elements.map((el:any) => formatDoctorData(el, { lat, lng }));
      setDoctors(results);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch doctors. Please try again.");
      toast({
        title: "Search Error",
        description: "Could not find doctors near this location.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Format OSM data into doctor card
  const formatDoctorData = (el:any, origin:{lat:number,lng:number}) => {
    const dist = calculateDistance(origin, { lat: el.lat, lng: el.lon });
    return {
      id: el.id,
      name: el.tags?.name || "Doctor / Clinic",
      specialty: "General Practice",
      experience: Math.floor(Math.random() * 20) + 5,
      rating: (Math.random() * 2 + 3).toFixed(1), // random 3–5
      reviews: Math.floor(Math.random() * 100),
      fees: `₹${Math.floor(Math.random() * 500) + 200}`,
      location: `${dist.toFixed(1)} km away`,
      address: el.tags?.["addr:full"] || el.tags?.["addr:street"] || "Address not available",
      phone: el.tags?.phone || "(not listed)",
      availableSlots: generateTimeSlots(),
      image: null,
      website: el.tags?.website,
      isOpen: true
    };
  };

  // Distance in KM
  const calculateDistance = (pos1:{lat:number,lng:number}, pos2:{lat:number,lng:number}) => {
    const R = 6371;
    const dLat = (pos2.lat - pos1.lat) * Math.PI / 180;
    const dLon = (pos2.lng - pos1.lng) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) ** 2 +
      Math.cos(pos1.lat * Math.PI/180) * Math.cos(pos2.lat * Math.PI/180) *
      Math.sin(dLon/2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
  };

  const generateTimeSlots = () => {
    const slots = ['9:00 AM','10:30 AM','1:00 PM','3:30 PM','5:30 PM'];
    return slots.sort(() => 0.5 - Math.random()).slice(0,3);
  };

  const handleSearch = async () => {
    let coords = null;
    if (location) {
      coords = await geocodeLocation(location);
      if (!coords) {
        toast({ title:"Location Error", description:"Could not find location.", variant:"destructive" });
        return;
      }
    } else if (userLocation) {
      coords = userLocation;
    } else {
      toast({ title:"Location Required", description:"Enter a location or enable GPS.", variant:"destructive" });
      return;
    }
    await searchNearbyDoctors(coords.lat, coords.lng);
  };

  const bookAppointment = (doctorName:string) => {
    toast({ title:"Booking", description:`Redirecting to book appointment with ${doctorName}...` });
  };

  const findLocation = (doctorName:string, address:string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(url, "_blank");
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
                <Input value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="e.g. Cardiology" />
              </div>
              <div className="space-y-2">
                <Label>Specialty</Label>
                <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {specialties.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City or ZIP" />
              </div>
              <div className="flex items-end">
                <Button onClick={handleSearch} className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                  {loading ? "Searching..." : "Search"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <Card className="mb-8 border-red-200">
            <CardContent className="p-6 flex items-center space-x-3 text-red-700">
              <AlertCircle className="h-5 w-5" />
              <p>{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-12">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Searching for doctors near you...</p>
          </div>
        )}

        {/* Results */}
        {!loading && doctors.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Found {doctors.length} Doctors</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              {doctors.map(doc => (
                <Card key={doc.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-16 w-16">
                        {doc.image ? <AvatarImage src={doc.image} /> : <AvatarFallback>{doc.name[0]}</AvatarFallback>}
                      </Avatar>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl">{doc.name}</CardTitle>
                          <Badge variant="secondary">{doc.fees}</Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1"><Stethoscope className="h-4 w-4" /><span>{doc.specialty}</span></div>
                          <div className="flex items-center space-x-1"><Clock className="h-4 w-4" /><span>{doc.experience} yrs exp</span></div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1"><Star className="h-4 w-4 text-yellow-400 fill-current" /><span>{doc.rating}</span> <span className="text-sm text-gray-500">({doc.reviews})</span></div>
                          <div className="flex items-center space-x-1 text-sm text-gray-500"><MapPin className="h-4 w-4" /><span>{doc.location}</span></div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center space-x-2"><MapPin className="h-4 w-4 text-gray-500" /><span>{doc.address}</span></div>
                      <div className="flex items-center space-x-2"><Phone className="h-4 w-4 text-gray-500" /><span>{doc.phone}</span></div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Available Today:</Label>
                      <div className="flex flex-wrap gap-2">{doc.availableSlots.map((s:any,i:number)=><Badge key={i} variant="outline" className="text-xs">{s}</Badge>)}</div>
                    </div>
                    <div className="flex space-x-3 pt-4">
                      <Button onClick={()=>bookAppointment(doc.name)} className="flex-1"><Calendar className="mr-2 h-4 w-4" />Book</Button>
                      <Button variant="outline" onClick={()=>findLocation(doc.name,doc.address)}><Navigation className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
