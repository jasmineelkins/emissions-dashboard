import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// todo: remove mock data functionality
const mockData = [
  { month: 'Jan', districtAvg: 52, target: 45, worst: 78, best: 32 },
  { month: 'Feb', districtAvg: 48, target: 45, worst: 72, best: 28 },
  { month: 'Mar', districtAvg: 55, target: 45, worst: 85, best: 35 },
  { month: 'Apr', districtAvg: 58, target: 45, worst: 88, best: 38 },
  { month: 'May', districtAvg: 54, target: 45, worst: 82, best: 34 },
  { month: 'Jun', districtAvg: 51, target: 45, worst: 75, best: 31 },
];

export function AggregateDataChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="month" 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            label={{ value: 'AQI', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="districtAvg" 
            stroke="hsl(var(--chart-1))" 
            strokeWidth={3}
            name="District Average"
          />
          <Line 
            type="monotone" 
            dataKey="target" 
            stroke="hsl(var(--chart-2))" 
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Target"
          />
          <Line 
            type="monotone" 
            dataKey="worst" 
            stroke="hsl(var(--destructive))" 
            strokeWidth={2}
            name="Worst School"
          />
          <Line 
            type="monotone" 
            dataKey="best" 
            stroke="hsl(var(--chart-2))" 
            strokeWidth={2}
            name="Best School"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}