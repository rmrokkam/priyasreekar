import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './LanguageContext';
import TopBar from './TopBar';
import WeddingPage from './wedding/WeddingPage';
import StayPage from './stay/StayPage';
import TravelPage from './travel/TravelPage';
import WeddingDayPlanPage from './wedding/WeddingDayPlanPage';
import ChatWidget from './wedding/ChatWidget';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <TopBar />
        <Routes>
          <Route path="/" element={<WeddingPage />} />
          <Route path="/stay" element={<StayPage />} />
          <Route path="/travel" element={<TravelPage />} />
          <Route path="/wedding-day-plan" element={<WeddingDayPlanPage />} />
        </Routes>
        {/* Rendered once here (not inside each page) so it never unmounts on
            navigation — the conversation, panel position/size, and open/
            closed state all survive switching between Schedule/Stay/Travel. */}
        <ChatWidget />
      </BrowserRouter>
    </LanguageProvider>
  );
}
