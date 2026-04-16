import React from 'react';
import PlaneWindowScene from './components/PlaneWindowScene';

const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen text-slate-100 font-sans antialiased overflow-hidden">
      <PlaneWindowScene />
    </div>
  );
};

export default App;