import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Heart, MapPin, TrendingUp, Cigarette } from "lucide-react";
import { HealthImpactChart } from "./HealthImpactChart";
import { SchoolComparisonChart } from "./SchoolComparisonChart";

// todo: remove mock data functionality
const mockData = {
  currentSchool: "Lincoln Elementary",
  airQualityIndex: 68,
  healthImpact: {
    cigaretteEquivalent: 2.3,
    description: "Being at school today is like passively smoking 2.3 cigarettes"
  },
  schoolComparison: {
    rank: 8,
    totalSchools: 24,
    percentile: 67
  },
  weeklyProgress: 72,
  improvements: [
    { metric: "Air Quality", change: "+12%", trend: "up" },
    { metric: "Particulate Matter", change: "-8%", trend: "down" },
    { metric: "Overall Health Score", change: "+5%", trend: "up" }
  ]
};

export default function PublicUserDashboard() {
  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return "bg-chart-2";
    if (aqi <= 100) return "bg-chart-3";
    return "bg-destructive";
  };

  const getAQILabel = (aqi: number) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    return "Unhealthy";
  };

  return (
    <div className="p-6 space-y-6">
      {/* School Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {mockData.currentSchool} - Today's Air Quality
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`w-24 h-24 ${getAQIColor(mockData.airQualityIndex)} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <span className="text-2xl font-bold text-white" data-testid="aqi-value">
                  {mockData.airQualityIndex}
                </span>
              </div>
              <p className="font-medium text-foreground">Air Quality Index</p>
              <Badge variant="secondary">{getAQILabel(mockData.airQualityIndex)}</Badge>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                <Cigarette className="w-8 h-8 text-destructive" />
              </div>
              <p className="text-2xl font-bold text-foreground" data-testid="cigarette-equivalent">
                {mockData.healthImpact.cigaretteEquivalent}
              </p>
              <p className="text-sm text-muted-foreground text-center">
                {mockData.healthImpact.description}
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-primary-foreground">
                  #{mockData.schoolComparison.rank}
                </span>
              </div>
              <p className="font-medium text-foreground">School Ranking</p>
              <p className="text-sm text-muted-foreground">
                Out of {mockData.schoolComparison.totalSchools} local schools
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Health Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            This Week's Health Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Overall Air Quality Improvement</span>
              <span className="text-sm text-muted-foreground">{mockData.weeklyProgress}%</span>
            </div>
            <Progress value={mockData.weeklyProgress} className="h-2" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {mockData.improvements.map((improvement, index) => (
                <div key={index} className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium text-foreground">{improvement.metric}</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <TrendingUp className={`w-4 h-4 ${improvement.trend === 'up' ? 'text-chart-2' : 'text-destructive'}`} />
                    <span className={`font-bold ${improvement.trend === 'up' ? 'text-chart-2' : 'text-destructive'}`}>
                      {improvement.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>7-Day Health Impact Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <HealthImpactChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Compare With Other Schools</CardTitle>
          </CardHeader>
          <CardContent>
            <SchoolComparisonChart />
          </CardContent>
        </Card>
      </div>

      {/* Simple Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Tips for Better Air Quality</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">At Home</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Use air purifiers in bedrooms</li>
                <li>• Keep windows closed during high pollution</li>
                <li>• Choose walking/biking over driving</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">At School</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Encourage carpooling programs</li>
                <li>• Support anti-idling policies</li>
                <li>• Advocate for better ventilation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}