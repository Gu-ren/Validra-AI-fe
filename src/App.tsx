import { useEffect } from 'react';
import { Container, Theme } from './settings/types';
import { ValidraLanding } from './components/generated/ValidraLanding';
import { ValidateCampaign } from './components/generated/ValidateCampaign';
import { CampaignValidationResult } from './components/generated/CampaignValidationResults';
import { Routes, Route } from 'react-router-dom';

let theme: Theme = 'dark';
// only use 'centered' container for standalone components
let container: Container = 'none';

// Temporary example dashboard
function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <h1 className="text-3xl font-bold">Dashboard Page</h1>
    </div>
  );
}

function App() {
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const AppRoutes = (
    <Routes>
      <Route path="/" element={<ValidraLanding />} />
      <Route path="/validate-campaign" element={<ValidateCampaign />} />
      <Route path="/campaign-validation-result" element={<CampaignValidationResult />} />
    </Routes>
  );

  if (container === 'centered') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center">{AppRoutes}</div>
    );
  }

  return AppRoutes;
}

export default App;
