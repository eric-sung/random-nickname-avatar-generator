'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import TabLayout from '@/components/TabLayout';
import AlphabeticalList from '@/components/AlphabeticalList';
import { AvatarItem, generateBulkHumans, generateBulkPets } from '@/utils/generators';
import * as XLSX from 'xlsx';

export default function Home() {
  const [humanAvatars, setHumanAvatars] = useState<AvatarItem[]>([]);
  const [petAvatars, setPetAvatars] = useState<AvatarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'human' | 'pet'>('human');
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Export to Excel function
  const exportToExcel = useCallback(() => {
    setIsExporting(true);
    try {
      const activeAvatars = activeTab === 'human' ? humanAvatars : petAvatars;
      const worksheet = XLSX.utils.json_to_sheet(
        activeAvatars.map(item => ({
          Name: item.name,
          ID: item.id
        }))
      );
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, `${activeTab === 'human' ? 'Human' : 'Pet'} Nicknames`);
      XLSX.writeFile(workbook, `${activeTab === 'human' ? 'Human' : 'Pet'}_Nicknames.xlsx`);
    } catch (error) {
      console.error('Error exporting to Excel:', error);
    }
    setIsExporting(false);
  }, [activeTab, humanAvatars, petAvatars]);

  // Handle scroll event to show/hide the scroll button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    async function generateAvatars() {
      setLoading(true);
      
      // Generate 66 human avatars and 66 pet avatars per letter (total 26*66*2 = 3,432)
      const humans = await generateBulkHumans(66);
      const pets = await generateBulkPets(66);
      
      setHumanAvatars(humans);
      setPetAvatars(pets);
      setLoading(false);
    }
    
    generateAvatars();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="py-12 px-4 bg-gradient-to-r from-primary/80 to-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">
            Random Nickname & Avatar Generator
          </h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Generate unique nicknames and stylish avatars for humans and pets.
          </p>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="mt-8">
        {/* Tab buttons */}
        <div className="flex justify-center mb-8">
          <button
            className={`px-6 py-3 rounded-l-lg font-medium transition-all duration-300 ${activeTab === 'human' ? 'bg-primary text-white shadow-md scale-105' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'}`}
            onClick={() => setActiveTab('human')}
          >
            Human
          </button>
          <button
            className={`px-6 py-3 rounded-r-lg font-medium transition-all duration-300 ${activeTab === 'pet' ? 'bg-primary text-white shadow-md scale-105' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'}`}
            onClick={() => setActiveTab('pet')}
          >
            Pet
          </button>
        </div>
        
        {/* Loading state */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <AlphabeticalList 
            items={activeTab === 'human' ? humanAvatars : petAvatars} 
            title={activeTab === 'human' ? 'Human Nicknames & Avatars' : 'Pet Nicknames & Avatars'}
          />
        )}
      </div>
      
      {/* Floating action buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col space-y-4 z-50">
        <button
          onClick={exportToExcel}
          disabled={isExporting}
          className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
          title="Export to Excel"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </button>
        {showScrollButton && (
          <button 
            onClick={scrollToTop}
            className="bg-primary hover:bg-primary-hover text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
            title="Back to top"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        )}
      </div>
    </>
  );
}
