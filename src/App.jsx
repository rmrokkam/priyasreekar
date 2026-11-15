import React from 'react';
import { LanguageProvider } from './LanguageContext';
import TopBar from './TopBar';
import WeddingPage from './wedding/WeddingPage';

// Single page for now; once more sections/pages exist, this is where
// routing gets added (TopBar + LanguageProvider stay, WeddingPage becomes
// one of several routed pages below TopBar).
export default function App() {
  return (
    <LanguageProvider>
      <TopBar />
      <WeddingPage />
    </LanguageProvider>
  );
}
