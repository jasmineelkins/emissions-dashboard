import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import LandingPage from "@/components/LandingPage";
import DashboardHeader from "@/components/DashboardHeader";
import SchoolOfficialDashboard from "@/components/SchoolOfficialDashboard";
import PublicUserDashboard from "@/components/PublicUserDashboard";
import PolicymakerDashboard from "@/components/PolicymakerDashboard";

type UserType = 'school' | 'public' | 'policy' | null;

function App() {
  const [currentUserType, setCurrentUserType] = useState<UserType>(null);

  const handleUserTypeSelect = (userType: 'school' | 'public' | 'policy') => {
    setCurrentUserType(userType);
    console.log(`Navigated to ${userType} dashboard`);
  };

  const handleBackToLanding = () => {
    setCurrentUserType(null);
    console.log('Returned to landing page');
  };

  const getDashboardTitle = (userType: UserType) => {
    switch (userType) {
      case 'school':
        return {
          title: 'School Official Dashboard',
          subtitle: 'Monitor pollutant levels, idling patterns, and cost impacts'
        };
      case 'public':
        return {
          title: 'Public Dashboard',
          subtitle: 'View air quality data and health impacts for your school'
        };
      case 'policy':
        return {
          title: 'Policymaker Dashboard',
          subtitle: 'Access aggregate data, health models, and ROI projections'
        };
      default:
        return { title: '', subtitle: '' };
    }
  };

  const renderDashboard = (userType: UserType) => {
    switch (userType) {
      case 'school':
        return <SchoolOfficialDashboard />;
      case 'public':
        return <PublicUserDashboard />;
      case 'policy':
        return <PolicymakerDashboard />;
      default:
        return null;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          {currentUserType ? (
            // Dashboard View
            <>
              <DashboardHeader
                {...getDashboardTitle(currentUserType)}
                onBack={handleBackToLanding}
              />
              <div className="flex-1">
                {renderDashboard(currentUserType)}
              </div>
            </>
          ) : (
            // Landing Page View
            <LandingPage onUserTypeSelect={handleUserTypeSelect} />
          )}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
