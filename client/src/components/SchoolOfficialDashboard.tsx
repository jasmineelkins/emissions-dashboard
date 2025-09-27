import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, DollarSign, Thermometer, Wind, TrendingUp } from "lucide-react";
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
    <div className="p-6">
      <Tabs defaultValue="daily" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="daily" data-testid="tab-daily">Daily Report</TabsTrigger>
          <TabsTrigger value="trends" data-testid="tab-trends">Trends Over Time</TabsTrigger>
          <TabsTrigger value="financial" data-testid="tab-financial">Financial Report</TabsTrigger>
        </TabsList>

        {/* Daily Report Tab */}
        <TabsContent value="daily" className="space-y-6">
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

          {/* Combined Air Quality Measurements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5" />
                Current Air Quality Measurements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {Object.entries(mockData.airQuality).map(([pollutant, data]) => (
                  <div key={pollutant} className="text-center p-4 bg-muted rounded-lg">
                    <h4 className="text-sm font-medium uppercase mb-2">
                      {pollutant.replace(/(\d+)/, ' $1')}
                    </h4>
                    <div className="text-2xl font-bold mb-2" data-testid={`metric-${pollutant}`}>
                      {data.value} {data.unit}
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">
                      Threshold: {data.threshold} {data.unit}
                    </div>
                    <Badge variant={data.value > data.threshold ? "destructive" : "secondary"}>
                      {data.value > data.threshold ? "Exceeded" : "Safe"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 24 Hour Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wind className="h-5 w-5" />
                24-Hour Pollutant Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <PollutantChart />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Trends Over Time Tab */}
        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Monthly Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <PollutantChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quarterly Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <PollutantChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Yearly Analysis</CardTitle>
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
        </TabsContent>

        {/* Financial Report Tab */}
        <TabsContent value="financial" className="space-y-6">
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

          <Card>
            <CardHeader>
              <CardTitle>Budget Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Energy Costs</h4>
                    <p className="text-2xl font-bold text-destructive">+$1,250</p>
                    <p className="text-sm text-muted-foreground">Due to increased filtration</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">Health Savings</h4>
                    <p className="text-2xl font-bold text-chart-2">-$4,100</p>
                    <p className="text-sm text-muted-foreground">Reduced sick days</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}