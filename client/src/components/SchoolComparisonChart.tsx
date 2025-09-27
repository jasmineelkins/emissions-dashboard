import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// todo: remove mock data functionality
const mockData = [
  { school: 'Lincoln Elem', aqi: 68, rank: 8 },
  { school: 'Washington MS', aqi: 45, rank: 3 },
  { school: 'Roosevelt HS', aqi: 52, rank: 5 },
  { school: 'Jefferson Elem', aqi: 78, rank: 15 },
  { school: 'Madison MS', aqi: 41, rank: 2 },
  { school: 'Monroe Elem', aqi: 35, rank: 1 },
];

export function SchoolComparisonChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={mockData} layout="horizontal">
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            type="number"
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            label={{ value: 'Air Quality Index', position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            type="category"
            dataKey="school"
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            width={80}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px'
            }}
            formatter={(value: number, name: string, props: any) => [
              `AQI: ${value} (Rank #${props.payload.rank})`, 
              'Air Quality'
            ]}
          />
          <Bar 
            dataKey="aqi" 
            fill="hsl(var(--chart-1))" 
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}