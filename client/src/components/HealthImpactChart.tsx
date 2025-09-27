import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// todo: remove mock data functionality
const mockData = [
  { day: 'Mon', cigaretteEquivalent: 1.8, airQualityIndex: 45 },
  { day: 'Tue', cigaretteEquivalent: 2.1, airQualityIndex: 52 },
  { day: 'Wed', cigaretteEquivalent: 2.5, airQualityIndex: 68 },
  { day: 'Thu', cigaretteEquivalent: 2.3, airQualityIndex: 62 },
  { day: 'Fri', cigaretteEquivalent: 1.9, airQualityIndex: 48 },
  { day: 'Sat', cigaretteEquivalent: 1.4, airQualityIndex: 38 },
  { day: 'Sun', cigaretteEquivalent: 1.2, airQualityIndex: 32 },
];

export function HealthImpactChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="day" 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            label={{ value: 'Cigarette Equivalent', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px'
            }}
            formatter={(value: number) => [`${value} cigarettes`, 'Daily Equivalent']}
          />
          <Area 
            type="monotone" 
            dataKey="cigaretteEquivalent" 
            stroke="hsl(var(--destructive))" 
            fill="hsl(var(--destructive))" 
            fillOpacity={0.3}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}