import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, DollarSign, Users, MapPin } from "lucide-react";
import { AggregateDataChart } from "./AggregateDataChart";
import { EquityAnalysisChart } from "./EquityAnalysisChart";

// todo: remove mock data functionality
const mockData = {
  districtOverview: {
    totalSchools: 156,
    studentsAffected: 42580,
    averageAQI: 58,
    criticalAlerts: 23
  },
  healthImpacts: {
    asthmaIncidence: { value: 14.2, trend: "+2.3%" },
    respiratoryIssues: { value: 8.7, trend: "-1.2%" },
    absenceDueToAir: { value: 3.4, trend: "+0.8%" }
  },
  roiProjections: {
    investmentRequired: 2400000,
    annualSavings: 890000,
    paybackPeriod: 2.7,
    healthBenefits: 5200000
  },
  equityMetrics: {
    lowIncomeSchools: { aqi: 72, percentage: 65 },
    highIncomeSchools: { aqi: 44, percentage: 35 },
    disparity: 28
  }
};

export default function PolicymakerDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="total-schools">
              {mockData.districtOverview.totalSchools}
            </div>
            <p className="text-xs text-muted-foreground">
              Across the district
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Students Affected</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="students-affected">
              {mockData.districtOverview.studentsAffected.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              By poor air quality
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">District Average AQI</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="average-aqi">
              {mockData.districtOverview.averageAQI}
            </div>
            <Badge variant="secondary">Moderate</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <TrendingUp className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="critical-alerts">
              {mockData.districtOverview.criticalAlerts}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Health Impact Models */}
      <Card>
        <CardHeader>
          <CardTitle>Health Impact Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(mockData.healthImpacts).map(([metric, data]) => (
              <div key={metric} className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  {metric.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} (%)
                </p>
                <p className="text-2xl font-bold text-foreground">{data.value}%</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className={`w-4 h-4 ${data.trend.startsWith('+') ? 'text-destructive' : 'text-chart-2'}`} />
                  <span className={`text-sm ${data.trend.startsWith('+') ? 'text-destructive' : 'text-chart-2'}`}>
                    {data.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ROI Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Return on Investment Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Initial Investment</p>
              <p className="text-2xl font-bold text-foreground" data-testid="investment-required">
                ${(mockData.roiProjections.investmentRequired / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Annual Savings</p>
              <p className="text-2xl font-bold text-chart-2" data-testid="annual-savings">
                ${(mockData.roiProjections.annualSavings / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Payback Period</p>
              <p className="text-2xl font-bold text-primary">
                {mockData.roiProjections.paybackPeriod} years
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Health Benefits</p>
              <p className="text-2xl font-bold text-chart-2">
                ${(mockData.roiProjections.healthBenefits / 1000000).toFixed(1)}M
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Equity Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Environmental Equity Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Low-Income Schools</span>
                    <span className="text-sm text-muted-foreground">
                      AQI: {mockData.equityMetrics.lowIncomeSchools.aqi}
                    </span>
                  </div>
                  <Progress value={mockData.equityMetrics.lowIncomeSchools.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {mockData.equityMetrics.lowIncomeSchools.percentage}% of schools
                  </p>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">High-Income Schools</span>
                    <span className="text-sm text-muted-foreground">
                      AQI: {mockData.equityMetrics.highIncomeSchools.aqi}
                    </span>
                  </div>
                  <Progress value={mockData.equityMetrics.highIncomeSchools.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {mockData.equityMetrics.highIncomeSchools.percentage}% of schools
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Air Quality Disparity</p>
                  <p className="text-4xl font-bold text-destructive">{mockData.equityMetrics.disparity}</p>
                  <p className="text-sm text-muted-foreground">AQI point difference</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>District-Wide Pollution Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <AggregateDataChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Equity Impact by Demographics</CardTitle>
          </CardHeader>
          <CardContent>
            <EquityAnalysisChart />
          </CardContent>
        </Card>
      </div>

      {/* Policy Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>Key Policy Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Immediate Actions</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Implement district-wide anti-idling policies</li>
                <li>• Prioritize air filtration upgrades in high-impact schools</li>
                <li>• Establish real-time monitoring requirements</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-foreground">Long-term Strategies</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Transition to electric bus fleets</li>
                <li>• Green infrastructure investments</li>
                <li>• Regional air quality collaboration</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}