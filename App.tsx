import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ManualControlView from './components/ManualControlView';
import CameraView from './components/CameraView';
import SettingsView from './components/SettingsView';
import StatusBar from './components/StatusBar';
import { useSerial } from './hooks/useSerial';
import { AppView } from './types';
import SystemCheckView from './components/SystemCheckView';
import Chatbot from './components/Chatbot';
import { ChatIcon } from './components/common/Icons';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.Dashboard);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [visionSystemActive, setVisionSystemActive] = useState(false);
  const serial = useSerial();

  const renderView = () => {
    switch (currentView) {
      case AppView.Dashboard:
        return <DashboardView robotState={serial.robotState} isConnected={serial.isConnected} visionSystemActive={visionSystemActive} />;
      case AppView.ManualControl:
        return <ManualControlView sendCommand={serial.sendCommand} isConnected={serial.isConnected} setStatusMessage={serial.setStatusMessage} robotState={serial.robotState} />;
      case AppView.Camera:
        return <CameraView setVisionSystemActive={setVisionSystemActive} />;
      case AppView.SystemCheck:
        return <SystemCheckView sendCommand={serial.sendCommand} isConnected={serial.isConnected} setStatusMessage={serial.setStatusMessage} />;
      case AppView.Settings:
        return <SettingsView serial={serial} />;
      default:
        return <DashboardView robotState={serial.robotState} isConnected={serial.isConnected} visionSystemActive={visionSystemActive} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex flex-col flex-1 relative">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderView()}
        </main>
        <StatusBar 
          isConnected={serial.isConnected} 
          port={serial.settings.port} 
          baudRate={serial.settings.baudRate} 
          statusMessage={serial.statusMessage}
        />
        <button
          onClick={() => setIsChatOpen(true)}
          className="absolute bottom-16 right-6 bg-cyan-500 hover:bg-cyan-400 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          aria-label="Open AI Assistant"
        >
          <ChatIcon className="w-8 h-8" />
        </button>
        <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </div>
  );
};

export default App;