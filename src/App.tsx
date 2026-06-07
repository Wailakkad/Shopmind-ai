import React, { useState } from 'react';
import LandingPage from './components/pages/LandingPage';
import ChatDashboard from './components/pages/ChatDashboard';
import ProductDetail from './components/pages/ProductDetail';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>('/');
  const [routingState, setRoutingState] = useState<any>(null);

  const navigate = (route: string, state?: any) => {
    setRoutingState(state || null);
    setCurrentRoute(route);
    window.scrollTo(0, 0);
  };

  const renderRoute = () => {
    if (currentRoute.startsWith('/product/')) {
      const pId = currentRoute.split('/product/')[1];
      return <ProductDetail productId={pId} onNavigate={navigate} />;
    }

    switch (currentRoute) {
      case '/':
        return <LandingPage onNavigate={navigate} />;
      case '/chat':
        return (
          <ChatDashboard
            onNavigate={navigate}
            initialQuery={routingState?.initialQuery}
          />
        );
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="w-full h-full bg-bg-base text-text-primary overflow-x-hidden select-none">
      {renderRoute()}
    </div>
  );
}
