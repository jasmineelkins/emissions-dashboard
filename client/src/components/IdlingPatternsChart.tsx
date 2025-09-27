import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// todo: remove mock data functionality
const mockData = [
  { time: '7:00-8:00 AM', pickupIdling: 45, dropoffIdling: 12, deliveryIdling: 8 },
  { time: '8:00-9:00 AM', pickupIdling: 38, dropoffIdling: 8, deliveryIdling: 5 },
  { time: '2:00-3:00 PM', pickupIdling: 15, dropoffIdling: 32, deliveryIdling: 18 },
  { time: '3:00-4:00 PM', pickupIdling: 22, dropoffIdling: 58, deliveryIdling: 25 },
  { time: '4:00-5:00 PM', pickupIdling: 12, dropoffIdling: 25, deliveryIdling: 15 },
];

export function IdlingPatternsChart() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="time" 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
          />
          <YAxis 
            className="text-xs"
            stroke="hsl(var(--muted-foreground))"
            label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '6px'
            }}
          />
          <Bar 
            dataKey="pickupIdling" 
            fill="hsl(var(--chart-1))" 
            name="Pickup Idling"
            radius={[2, 2, 0, 0]}
          />
          <Bar 
            dataKey="dropoffIdling" 
            fill="hsl(var(--chart-3))" 
            name="Dropoff Idling"
            radius={[2, 2, 0, 0]}
          />
          <Bar 
            dataKey="deliveryIdling" 
            fill="hsl(var(--chart-2))" 
            name="Delivery Idling"
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}