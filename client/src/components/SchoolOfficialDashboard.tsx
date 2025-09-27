import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, DollarSign, Thermometer, Wind } from "lucide-react";
import { PollutantChart } from "./PollutantChart";
import { IdlingPatternsChart } from "./IdlingPatternsChart";

// todo: remove mock data functionality
const mockData = {
  airQuality: {
    pm25: { value: 45, threshold: 35, unit: "μg/m³" },
    pm10: { value: 62, threshold: 50, unit: "μg/m³" },
    no2: { value: 28, threshold: 40, unit: "ppb" },
    co: { value: 1.2, threshold: 9, unit: "ppm" }
  },
  alerts: [
    { type: "warning", message: "PM2.5 levels exceeded safe threshold by 29%", time: "2 hours ago" },
    { type: "info", message: "Bus idling patterns increased during morning pickup", time: "4 hours ago" }
  ],
  costSavings: {
    monthly: 2850,
    annual: 34200,
    recommendations: [
      "Reduce bus idling by 30 minutes daily",
      "Implement air filtration upgrades",
      "Optimize pickup/dropoff zones"
    ]
  }
};

export default function SchoolOfficialDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Alert Section */}
      <div className="space-y-3">
        {mockData.alerts.map((alert, index) => (
          <Alert key={index} variant={alert.type === "warning" ? "destructive" : "default"}>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <div className="flex justify-between items-center">
                <span>{alert.message}</span>
                <span className="text-sm text-muted-foreground">{alert.time}</span>
              </div>
            </AlertDescription>
          </Alert>
        ))}
      </div>

      {/* Air Quality Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(mockData.airQuality).map(([pollutant, data]) => (
          <Card key={pollutant}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium uppercase">
                {pollutant.replace(/(\d+)/, ' $1')}
              </CardTitle>
              <Thermometer className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`metric-${pollutant}`}>
                {data.value} {data.unit}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-muted-foreground">
                  Threshold: {data.threshold} {data.unit}
                </span>
                <Badge variant={data.value > data.threshold ? "destructive" : "secondary"}>
                  {data.value > data.threshold ? "Exceeded" : "Safe"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wind className="h-5 w-5" />
              Pollutant Trends (24 Hours)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <PollutantChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vehicle Idling Patterns</CardTitle>
          </CardHeader>
          <CardContent>
            <IdlingPatternsChart />
          </CardContent>
        </Card>
      </div>

      {/* Cost Impact Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Cost Impact & Savings Opportunities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Monthly Savings Potential</p>
              <p className="text-3xl font-bold text-chart-2" data-testid="savings-monthly">
                ${mockData.costSavings.monthly.toLocaleString()}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Annual Projection</p>
              <p className="text-3xl font-bold text-chart-2" data-testid="savings-annual">
                ${mockData.costSavings.annual.toLocaleString()}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Action Items</p>
              <ul className="space-y-1">
                {mockData.costSavings.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-foreground">• {rec}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}