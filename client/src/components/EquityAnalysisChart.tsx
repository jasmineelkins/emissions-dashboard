import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// todo: remove mock data functionality
const mockData = [
  { demographic: 'Low Income', aqi: 72, studentCount: 28500, percentile: 85 },
  { demographic: 'Middle Income', aqi: 58, studentCount: 18200, percentile: 60 },
  { demographic: 'High Income', aqi: 44, studentCount: 14100, percentile: 25 },
  { demographic: 'Minority Majority', aqi: 69, studentCount: 22800, percentile: 80 },
  { demographic: 'Special Needs', aqi: 74, studentCount: 8600, percentile: 90 },
];

export function EquityAnalysisChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="demographic" 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            label={{ value: 'Average AQI', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px'
            }}
            formatter={(value: number, name: string, props: any) => [
              `AQI: ${value} (${props.payload.studentCount.toLocaleString()} students)`, 
              'Air Quality Impact'
            ]}
          />
          <Bar 
            dataKey="aqi" 
            fill="hsl(var(--chart-1))" 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}