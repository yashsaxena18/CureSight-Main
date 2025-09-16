import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Shield, 
  Upload, 
  Camera, 
  FileImage, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Brain, 
  Microscope, 
  Heart,
  Info,
  ArrowRight,
  Zap,
  Star,
  Users,
  Award
} from 'lucide-react';

const detectionTypes = [
  {
    id: 'skin',
    title: 'Skin Cancer Detection',
    description: 'AI-powered analysis of skin lesions and moles for early melanoma detection',
    icon: Camera,
    accuracy: '94%',
    timeframe: '2-3 minutes',
    color: 'text-orange-500'
  },
  {
    id: 'breast',
    title: 'Breast Cancer Screening',
    description: 'Advanced mammography analysis using deep learning algorithms',
    icon: Heart,
    accuracy: '92%',
    timeframe: '5-7 minutes',
    color: 'text-pink-500'
  },
  {
    id: 'lung',
    title: 'Lung Cancer Detection',
    description: 'CT scan analysis for early-stage lung nodule identification',
    icon: Brain,
    accuracy: '89%',
    timeframe: '3-5 minutes',
    color: 'text-blue-500'
  },
  {
    id: 'cervical',
    title: 'Cervical Cancer Screening',
    description: 'Pap smear and HPV test result analysis with AI assistance',
    icon: Microscope,
    accuracy: '91%',
    timeframe: '2-4 minutes',
    color: 'text-purple-500'
  }
];

const features = [
  {
    icon: Zap,
    title: 'Instant Analysis',
    description: 'Get results in minutes, not days'
  },
  {
    icon: Shield,
    title: 'FDA Approved AI',
    description: 'Clinically validated algorithms'
  },
  {
    icon: Users,
    title: 'Expert Review',
    description: 'All results reviewed by oncologists'
  },
  {
    icon: Award,
    title: '95% Accuracy',
    description: 'Industry-leading detection rates'
  }
];

const stats = [
  { label: 'Scans Analyzed', value: '250K+', icon: FileImage },
  { label: 'Early Detections', value: '15K+', icon: CheckCircle2 },
  { label: 'Lives Saved', value: '3K+', icon: Heart },
  { label: 'Accuracy Rate', value: '95%', icon: Star }
];

export default function CancerDetection() {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleAnalysis = () => {
    if (!selectedType || !uploadedFile) return;
    
    setIsAnalyzing(true);
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false);
      // Here you would typically show results
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                AI-Powered{' '}
                <span className="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Cancer Detection
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                Early detection saves lives. Our advanced AI technology analyzes medical images with 95% accuracy, 
                helping identify potential cancer signs before they become critical.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="medical-button bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Upload className="mr-2 h-5 w-5" />
                Start Screening
              </Button>
              <Button variant="outline" size="lg">
                <Info className="mr-2 h-5 w-5" />
                Learn More
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>FDA Approved</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Expert Reviewed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-3">
                  <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detection Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Choose Your <span className="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Screening Type</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI supports multiple cancer detection types with industry-leading accuracy rates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {detectionTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              
              return (
                <Card 
                  key={type.id} 
                  className={`cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                    isSelected 
                      ? 'ring-2 ring-blue-500 shadow-lg bg-blue-50/50' 
                      : 'hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedType(type.id)}
                >
                  <CardHeader className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10`}>
                        <Icon className={`h-6 w-6 ${type.color}`} />
                      </div>
                      {isSelected && <CheckCircle2 className="h-5 w-5 text-blue-500" />}
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-lg">{type.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {type.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Accuracy:</span>
                      <span className="font-semibold text-green-600">{type.accuracy}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-semibold">{type.timeframe}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Upload Section */}
          {selectedType && (
            <Card className="max-w-2xl mx-auto animate-slideDown">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="h-5 w-5" />
                  <span>Upload Medical Image</span>
                </CardTitle>
                <CardDescription>
                  Upload your medical scan or image for AI analysis. Supported formats: JPEG, PNG, DICOM
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center space-y-4">
                  <div className="flex justify-center">
                    <FileImage className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Drop your file here or click to browse</p>
                    <p className="text-xs text-muted-foreground">Maximum file size: 50MB</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*,.dcm"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button variant="outline" asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Choose File
                    </label>
                  </Button>
                </div>

                {uploadedFile && (
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <span className="text-sm font-medium">{uploadedFile.name}</span>
                    </div>
                    <Button 
                      onClick={handleAnalysis}
                      disabled={isAnalyzing}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      {isAnalyzing ? (
                        <>
                          <Clock className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Brain className="mr-2 h-4 w-4" />
                          Start Analysis
                        </>
                      )}
                    </Button>
                  </div>
                )}

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-amber-800">Important Disclaimer</p>
                      <p className="text-xs text-amber-700">
                        This AI analysis is for screening purposes only and should not replace professional medical diagnosis. 
                        Always consult with qualified healthcare professionals for proper medical evaluation.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50/50 to-purple-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose Our <span className="text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI Detection</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced technology meets medical expertise for the most reliable cancer screening available.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                  <CardHeader className="space-y-4">
                    <div className="flex justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                      <CardDescription>
                        {feature.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Early Detection Saves Lives
              </h2>
              <p className="text-xl text-blue-100">
                Don't wait. Get screened today with our AI-powered cancer detection technology.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50">
                <Shield className="mr-2 h-5 w-5" />
                Start Free Screening
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <ArrowRight className="mr-2 h-5 w-5" />
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}