import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// todo: remove mock data functionality
const mockData = [
  { time: '00:00', pm25: 32, pm10: 45, no2: 25, co: 0.8 },
  { time: '04:00', pm25: 28, pm10: 38, no2: 22, co: 0.7 },
  { time: '08:00', pm25: 52, pm10: 78, no2: 45, co: 1.4 },
  { time: '12:00', pm25: 45, pm10: 62, no2: 38, co: 1.2 },
  { time: '16:00', pm25: 48, pm10: 71, no2: 42, co: 1.3 },
  { time: '20:00', pm25: 35, pm10: 51, no2: 29, co: 0.9 },
  { time: '24:00', pm25: 30, pm10: 42, no2: 24, co: 0.8 },
];

export function PollutantChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="time" 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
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
            dataKey="pm25" 
            stroke="hsl(var(--chart-1))" 
            strokeWidth={2}
            name="PM2.5 (μg/m³)"
          />
          <Line 
            type="monotone" 
            dataKey="pm10" 
            stroke="hsl(var(--chart-3))" 
            strokeWidth={2}
            name="PM10 (μg/m³)"
          />
          <Line 
            type="monotone" 
            dataKey="no2" 
            stroke="hsl(var(--chart-2))" 
            strokeWidth={2}
            name="NO2 (ppb)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}