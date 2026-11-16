import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './LanguageContext';
import TopBar from './TopBar';
import WeddingPage from './wedding/WeddingPage';
import StayPage from './stay/StayPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <TopBar />
        <Routes>
          <Route path="/" element={<WeddingPage />} />
          <Route path="/stay" element={<StayPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
