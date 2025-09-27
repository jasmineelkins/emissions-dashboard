import LandingPage from '../LandingPage';

export default function LandingPageExample() {
  const handleUserTypeSelect = (userType: 'school' | 'public' | 'policy') => {
    console.log(`Selected user type: ${userType}`);
  };

  return <LandingPage onUserTypeSelect={handleUserTypeSelect} />;
}