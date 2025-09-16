import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Stethoscope, Clock, User, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const commonSymptoms = [
  'Headache', 'Fever', 'Cough', 'Fatigue', 'Nausea', 'Dizziness',
  'Chest Pain', 'Shortness of Breath', 'Abdominal Pain', 'Back Pain',
  'Joint Pain', 'Skin Rash', 'Sore Throat', 'Loss of Appetite'
];

const urgencyLevels = [
  { level: 'Low', color: 'bg-accent', description: 'Monitor symptoms, consider seeing a doctor if they persist' },
  { level: 'Medium', color: 'bg-warning', description: 'Schedule an appointment with your doctor soon' },
  { level: 'High', color: 'bg-destructive', description: 'Seek immediate medical attention' }
];

export default function AIDiseasePredictor() {
  const { toast } = useToast();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) 
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const analyzeSymptoms = async () => {
    if (selectedSymptoms.length === 0) {
      toast({
        title: "No symptoms selected",
        description: "Please select at least one symptom to analyze.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis = {
        possibleConditions: [
          { name: 'Common Cold', probability: 75, description: 'Viral upper respiratory infection' },
          { name: 'Seasonal Allergies', probability: 45, description: 'Allergic reaction to environmental factors' },
          { name: 'Migraine', probability: 30, description: 'Neurological condition causing severe headaches' }
        ],
        urgency: urgencyLevels[Math.floor(Math.random() * urgencyLevels.length)],
        recommendations: [
          'Stay hydrated and get adequate rest',
          'Monitor symptoms for any changes',
          'Consider over-the-counter pain relievers if appropriate',
          'Consult with a healthcare provider if symptoms worsen'
        ],
        whenToSeekHelp: [
          'If fever exceeds 102°F (38.9°C)',
          'If symptoms worsen or persist beyond 7-10 days',
          'If you experience difficulty breathing',
          'If you develop severe headache or neck stiffness'
        ]
      };
      
      setAnalysis(mockAnalysis);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis complete",
        description: "Your symptom analysis is ready for review."
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-r from-primary to-secondary">
              <Stethoscope className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">
            AI-Powered <span className="text-gradient">Disease Predictor</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Describe your symptoms and get instant AI predictions with personalized recommendations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="medical-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Enter Your Symptoms</span>
                </CardTitle>
                <CardDescription>
                  Choose all symptoms you're currently experiencing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {commonSymptoms.map((symptom) => (
                    <div key={symptom} className="flex items-center space-x-2">
                      <Checkbox
                        id={symptom}
                        checked={selectedSymptoms.includes(symptom)}
                        onCheckedChange={() => toggleSymptom(symptom)}
                      />
                      <Label htmlFor={symptom} className="text-sm font-medium cursor-pointer">
                        {symptom}
                      </Label>
                    </div>
                  ))}
                </div>
                
                {selectedSymptoms.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Selected Symptoms:</Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedSymptoms.map((symptom) => (
                        <Badge key={symptom} variant="secondary" className="cursor-pointer" onClick={() => toggleSymptom(symptom)}>
                          {symptom} ×
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="medical-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Additional Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="duration">How long have you had these symptoms?</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 2 days, 1 week"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="medical-input"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="severity">How would you rate the severity? (1-10)</Label>
                  <Input
                    id="severity"
                    type="number"
                    min="1"
                    max="10"
                    placeholder="5"
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value)}
                    className="medical-input"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="additional">Any additional details?</Label>
                  <Textarea
                    id="additional"
                    placeholder="Describe any other symptoms, triggers, or relevant information..."
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="medical-input min-h-[100px]"
                  />
                </div>
                
                <Button 
                  onClick={analyzeSymptoms} 
                  disabled={isAnalyzing}
                  className="medical-button w-full"
                >
                  {isAnalyzing ? 'Predicting...' : 'Predict Disease'}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {analysis ? (
              <>
                <Card className="medical-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <AlertTriangle className={`h-5 w-5 ${analysis.urgency.level === 'High' ? 'text-destructive' : analysis.urgency.level === 'Medium' ? 'text-warning' : 'text-accent'}`} />
                      <span>Urgency Level: {analysis.urgency.level}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`p-4 rounded-lg ${analysis.urgency.color}/10 border border-current/20`}>
                      <p className="text-sm font-medium">{analysis.urgency.description}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="medical-card">
                  <CardHeader>
                    <CardTitle>Predicted Conditions</CardTitle>
                    <CardDescription>Based on your symptoms, here are likely matches</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {analysis.possibleConditions.map((condition: any, index: number) => (
                      <div key={index} className="p-4 border border-border rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <h4 className="font-medium">{condition.name}</h4>
                          <Badge variant="outline">{condition.probability}% match</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{condition.description}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="medical-card">
                  <CardHeader>
                    <CardTitle>Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {analysis.recommendations.map((rec: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 rounded-full bg-accent mt-2"></div>
                        <p className="text-sm">{rec}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="medical-card border-warning/20">
                  <CardHeader>
                    <CardTitle className="text-warning">When to Seek Immediate Help</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {analysis.whenToSeekHelp.map((warning: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3">
                        <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                        <p className="text-sm">{warning}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="medical-card">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <User className="h-12 w-12 text-muted-foreground" />
                  <div className="space-y-2">
                    <h3 className="font-medium">Ready for Prediction</h3>
                    <p className="text-sm text-muted-foreground">
                      Select your symptoms and click "Predict" to get personalized health insights.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-center text-muted-foreground">
            <strong>Medical Disclaimer:</strong> This tool is for informational purposes only and should not replace professional medical advice. 
            Always consult with a qualified healthcare provider for proper diagnosis and treatment.
          </p>
        </div>
      </div>
    </div>
  );
}