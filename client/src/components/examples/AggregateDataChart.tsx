import { AggregateDataChart } from '../AggregateDataChart';

export default function AggregateDataChartExample() {
  return (
    <div className="p-4 bg-card rounded-lg">
      <h3 className="text-lg font-semibold mb-4">District-Wide Pollution Trends</h3>
      <AggregateDataChart />
    </div>
  );
}