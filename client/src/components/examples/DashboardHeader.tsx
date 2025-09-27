import DashboardHeader from '../DashboardHeader';

export default function DashboardHeaderExample() {
  const handleBack = () => {
    console.log('Back button clicked');
  };

  return (
    <DashboardHeader 
      title="School Air Quality Dashboard"
      subtitle="Monitor pollutant levels and safety thresholds"
      onBack={handleBack}
    />
  );
}