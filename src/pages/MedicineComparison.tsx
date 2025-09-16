import { useState } from 'react';
import { 
  Search, 
  Pill, 
  Leaf, 
  Beaker, 
  Zap,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

// ✅ Types
type SystemDetails = {
  name: string;
  dosage: string;
  mechanism: string;
  sideEffects: string[];
  effectiveness: string;
  cost: string;
  duration: string;
  pros: string[];
  cons: string[];
};

type MedicineEntry = {
  name: string;
  condition: string;
  allopathic: SystemDetails;
  ayurvedic: SystemDetails;
  homeopathic: SystemDetails;
};

type MedicineDatabase = Record<string, MedicineEntry>;

// ✅ Medicine database
const medicineDatabase: MedicineDatabase = {
  ibuprofen: {
    name: 'Ibuprofen',
    condition: 'Pain and Inflammation',
    allopathic: {
      name: 'Ibuprofen (Advil, Motrin)',
      dosage: '200-400mg every 4-6 hours',
      mechanism: 'NSAIDs - reduces inflammation by blocking COX enzymes',
      sideEffects: ['Stomach irritation', 'Kidney issues with long-term use', 'Increased bleeding risk'],
      effectiveness: '85%',
      cost: 'Rs 20-50',
      duration: '4-6 hours',
      pros: ['Fast-acting', 'Widely available', 'Well-researched'],
      cons: ['Side effects', 'Not suitable for everyone', 'Temporary relief']
    },
    ayurvedic: {
      name: 'Turmeric + Boswellia',
      dosage: '500mg turmeric + 300mg boswellia, twice daily',
      mechanism: 'Natural anti-inflammatory compounds (curcumin, boswellic acids)',
      sideEffects: ['Mild stomach upset', 'May interact with blood thinners'],
      effectiveness: '70%',
      cost: 'Rs 50-100',
      duration: '6-8 hours',
      pros: ['Natural ingredients', 'Fewer side effects', 'Additional health benefits'],
      cons: ['Slower onset', 'Variable quality', 'May need higher doses']
    },
    homeopathic: {
      name: 'Arnica Montana + Rhus Tox',
      dosage: '30C potency, 3 pellets, 3 times daily',
      mechanism: "Stimulates body's healing response through micro-doses",
      sideEffects: ['Generally none reported', 'Very rare allergic reactions'],
      effectiveness: '45%',
      cost: 'Rs 230-500',
      duration: 'Variable',
      pros: ['No known side effects', 'Safe for all ages', 'Holistic approach'],
      cons: ['Limited scientific evidence', 'Individual response varies', 'Slower results']
    }
  },
  paracetamol: {
    name: 'Paracetamol',
    condition: 'Pain and Fever',
    allopathic: {
      name: 'Paracetamol (Tylenol)',
      dosage: '500-1000mg every 4-6 hours',
      mechanism: 'Blocks pain signals in the central nervous system',
      sideEffects: ['Liver damage with overdose', 'Rare skin reactions'],
      effectiveness: '80%',
      cost: 'Rs 10-30',
      duration: '4-6 hours',
      pros: ['Safe for most people', 'Good for fever', 'Minimal stomach irritation'],
      cons: ['No anti-inflammatory effect', 'Liver toxicity risk', 'Less effective for inflammation']
    },
    ayurvedic: {
      name: 'Willow Bark + Ginger',
      dosage: '400mg willow bark + 250mg ginger, twice daily',
      mechanism: 'Natural salicin and gingerols provide analgesic effects',
      sideEffects: ['Mild digestive upset', 'May interact with blood thinners'],
      effectiveness: '65%',
      cost: 'Rs 50-120',
      duration: '5-7 hours',
      pros: ['Natural pain relief', 'Anti-inflammatory properties', 'Digestive benefits'],
      cons: ['Slower acting', 'Variable potency', 'Not suitable during pregnancy']
    },
    homeopathic: {
      name: 'Belladonna + Chamomilla',
      dosage: '30C potency, 3 pellets every 2 hours',
      mechanism: 'Stimulates natural healing and pain relief mechanisms',
      sideEffects: ['No known side effects'],
      effectiveness: '40%',
      cost: 'Rs 150-300',
      duration: 'Variable',
      pros: ['Completely safe', 'No drug interactions', 'Suitable for children'],
      cons: ['Limited evidence', 'Individual variation', 'May need frequent dosing']
    }
  },
  aspirin: {
    name: 'Aspirin',
    condition: 'Pain, Inflammation and Blood Clotting',
    allopathic: {
      name: 'Aspirin (Acetylsalicylic acid)',
      dosage: '325-650mg every 4 hours for pain',
      mechanism: 'Irreversibly blocks COX enzymes, reduces inflammation and clotting',
      sideEffects: ['Stomach ulcers', 'Increased bleeding', 'Tinnitus at high doses'],
      effectiveness: '82%',
      cost: 'Rs 50-100',
      duration: '4-6 hours',
      pros: ['Cardiovascular protection', 'Anti-inflammatory', 'Very affordable'],
      cons: ['Bleeding risk', 'Stomach irritation', "Not for children (Reye's syndrome)"]
    },
    ayurvedic: {
      name: 'Guggul + Ashwagandha',
      dosage: '500mg guggul + 300mg ashwagandha, twice daily',
      mechanism: 'Natural compounds reduce inflammation and support circulation',
      sideEffects: ['Mild stomach upset', 'May affect thyroid medication'],
      effectiveness: '68%',
      cost: 'Rs 30-150',
      duration: '6-8 hours',
      pros: ['Natural blood thinning', 'Stress reduction', 'Cholesterol benefits'],
      cons: ['Drug interactions', 'Slower onset', 'Quality varies by brand']
    },
    homeopathic: {
      name: 'Salix Alba + Crataegus',
      dosage: '6C potency, 5 pellets twice daily',
      mechanism: 'Micro-doses support natural circulation and pain relief',
      sideEffects: ['No reported side effects'],
      effectiveness: '38%',
      cost: 'Rs 35-90',
      duration: 'Variable',
      pros: ['No bleeding risk', 'Safe long-term use', 'No drug interactions'],
      cons: ['Lower effectiveness', 'Limited research', 'Individual response varies']
    }
  }
};

// ✅ Popular medicines list
const popularMedicines = [
  'Ibuprofen', 'Paracetamol', 'Aspirin'
];

export default function MedicineComparison() {
  const [searchTerm, setSearchTerm] = useState('');
  const [comparison, setComparison] = useState<MedicineEntry | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const showToast = (title: string, description: string, variant: 'default' | 'destructive' = 'default') => {
    const toastDiv = document.createElement('div');
    toastDiv.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
      variant === 'destructive' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
    }`;
    toastDiv.innerHTML = `<div class="font-medium">${title}</div><div class="text-sm">${description}</div>`;
    document.body.appendChild(toastDiv);
    setTimeout(() => {
      document.body.removeChild(toastDiv);
    }, 3000);
  };

  const searchMedicine = async (medicineName?: string) => {
    const term = medicineName || searchTerm;

    if (!term.trim()) {
      showToast("Enter a medicine name", "Please enter a medicine name to compare alternatives.", "destructive");
      return;
    }

    setIsSearching(true);
    setSearchError('');
    
    setTimeout(() => {
      const searchKey = term.toLowerCase().trim();
      const foundMedicine = medicineDatabase[searchKey];
      
      if (foundMedicine) {
        setComparison(foundMedicine);
        showToast("Comparison ready", `Found alternatives for ${term}.`);
      } else {
        setSearchError(`No data found for "${term}". Try: ${Object.keys(medicineDatabase).join(', ')}`);
        setComparison(null);
        showToast("Medicine not found", `No data available for "${term}".`, "destructive");
      }
      
      setIsSearching(false);
    }, 800);
  };

  const getSystemIcon = (system: string) => {
    switch (system) {
      case 'allopathic': return <Beaker className="h-5 w-5 text-blue-600" />;
      case 'ayurvedic': return <Leaf className="h-5 w-5 text-green-600" />;
      case 'homeopathic': return <Zap className="h-5 w-5 text-purple-600" />;
      default: return <Pill className="h-5 w-5" />;
    }
  };

  const getSystemColor = (system: string) => {
    switch (system) {
      case 'allopathic': return 'from-blue-50 to-blue-25';
      case 'ayurvedic': return 'from-green-50 to-green-25';
      case 'homeopathic': return 'from-purple-50 to-purple-25';
      default: return 'from-gray-50 to-gray-25';
    }
  };

  const getEffectivenessColor = (percentage: string) => {
    const num = parseInt(percentage);
    if (num >= 80) return 'text-green-600';
    if (num >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 via-purple-600 to-green-600">
              <Pill className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Medicine <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Comparison</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Compare medications across Allopathic, Ayurvedic, and Homeopathic systems to make informed healthcare decisions.
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="e.g., Ibuprofen, Paracetamol, Aspirin..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchMedicine()}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button 
              onClick={() => searchMedicine()}
              disabled={isSearching}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:from-blue-700 hover:to-green-700 disabled:opacity-50 font-medium"
            >
              {isSearching ? 'Searching...' : 'Compare'}
            </button>
          </div>

          {searchError && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {searchError}
            </div>
          )}

          <div className="mt-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Popular Searches:</p>
            <div className="flex flex-wrap gap-2">
              {popularMedicines.map((medicine) => (
                <button
                  key={medicine}
                  onClick={() => searchMedicine(medicine)}
                  className="px-3 py-1 text-xs border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
                >
                  {medicine}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Comparison Results */}
        {comparison ? (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-2">
                Alternatives for <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">{comparison.name}</span>
              </h2>
              <p className="text-gray-600">Comparing treatments for: {comparison.condition}</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {(['allopathic', 'ayurvedic', 'homeopathic'] as const).map((system) => {
                const details = comparison[system];
                return (
                  <div key={system} className={`bg-gradient-to-br ${getSystemColor(system)} rounded-lg shadow-lg border-2 p-6`}>
                    <div className="flex items-center space-x-3 mb-4">
                      {getSystemIcon(system)}
                      <h3 className="capitalize text-xl font-bold">{system}</h3>
                    </div>
                    <p className="font-medium text-gray-700 mb-4">{details.name}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-white/70 rounded-lg">
                        <p className={`text-2xl font-bold ${getEffectivenessColor(details.effectiveness)}`}>
                          {details.effectiveness}
                        </p>
                        <p className="text-xs text-gray-600">Effectiveness</p>
                      </div>
                      <div className="text-center p-3 bg-white/70 rounded-lg">
                        <p className="text-2xl font-bold text-gray-800">{details.cost}</p>
                        <p className="text-xs text-gray-600">Cost Range</p>
                      </div>
                    </div>

                    <p className="text-sm"><strong>Dosage:</strong> {details.dosage}</p>
                    <p className="text-sm"><strong>Duration:</strong> {details.duration}</p>
                    <p className="text-sm mt-2"><strong>How it works:</strong> {details.mechanism}</p>

                    <div className="mt-3">
                      <h4 className="text-sm font-semibold text-green-700">Pros:</h4>
                      {details.pros.map((pro, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <p>{pro}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3">
                      <h4 className="text-sm font-semibold text-red-700">Cons:</h4>
                      {details.cons.map((con, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs">
                          <XCircle className="h-4 w-4 text-red-600" />
                          <p>{con}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3">
                      <h4 className="text-sm font-semibold text-gray-800">Side Effects:</h4>
                      {details.sideEffects.map((effect, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs">
                          <AlertTriangle className="h-3 w-3 text-yellow-600" />
                          <p>{effect}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <h3 className="text-xl font-medium text-gray-900 mb-2">Ready to Compare</h3>
            <p className="text-gray-600">Search for any medicine to see alternatives across Allopathic, Ayurvedic, and Homeopathic systems.</p>
            <p className="text-sm text-gray-500 mt-2">Available: Ibuprofen, Paracetamol, Aspirin</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-12 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            <div>
              <p className="font-medium text-yellow-800">Medical Disclaimer</p>
              <p className="text-sm text-yellow-700">
                This comparison is for informational purposes only. Always consult with qualified healthcare providers before changing medications. 
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
