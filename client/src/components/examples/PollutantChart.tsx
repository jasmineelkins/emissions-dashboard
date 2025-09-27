import { PollutantChart } from '../PollutantChart';

export default function PollutantChartExample() {
  return (
    <div className="p-4 bg-card rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Pollutant Trends Chart</h3>
      <PollutantChart />
    </div>
  );
}