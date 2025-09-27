import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { School, Users, Building } from "lucide-react";
import heroImage from "@assets/stock_images/clean_school_environ_4645d61f.jpg";

interface LandingPageProps {
  onUserTypeSelect: (userType: 'school' | 'public' | 'policy') => void;
}

export default function LandingPage({ onUserTypeSelect }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            School Air Quality Monitoring
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Real-time environmental data and insights for healthier learning environments
          </p>
        </div>
      </div>

      {/* User Type Selection */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Choose Your Dashboard
          </h2>
          <p className="text-xl text-muted-foreground">
            Select your role to access relevant environmental data and insights
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* School Official Card */}
          <Card className="hover-elevate cursor-pointer transition-transform hover:scale-105" onClick={() => onUserTypeSelect('school')}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <School className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">School Officials</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Monitor pollutant levels, track idling patterns, and receive safety alerts with cost impact analysis for your school operations.
              </p>
              <Button 
                className="w-full" 
                onClick={(e) => {
                  e.stopPropagation();
                  onUserTypeSelect('school');
                }}
                data-testid="button-school-official"
              >
                Access School Dashboard
              </Button>
            </CardContent>
          </Card>

          {/* Public User Card */}
          <Card className="hover-elevate cursor-pointer transition-transform hover:scale-105" onClick={() => onUserTypeSelect('public')}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-chart-2 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Parents & Families</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                View simplified exposure data, understand health impacts, and compare your school's air quality with others in the area.
              </p>
              <Button 
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  onUserTypeSelect('public');
                }}
                data-testid="button-public-user"
              >
                View Public Dashboard
              </Button>
            </CardContent>
          </Card>

          {/* Policymaker Card */}
          <Card className="hover-elevate cursor-pointer transition-transform hover:scale-105" onClick={() => onUserTypeSelect('policy')}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-chart-3 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Policymakers</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Access aggregate data, health impact models, equity analysis, and ROI projections for informed policy decisions.
              </p>
              <Button 
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  onUserTypeSelect('policy');
                }}
                data-testid="button-policymaker"
              >
                Open Policy Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}