'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { generateHumanName, generatePetName, generateHumanAvatar, generatePetAvatar } from '@/utils/generators';
import { exportToExcel } from '@/utils/exportUtils';

interface GeneratorProps {
  type: 'human' | 'pet';
}

export default function Generator({ type }: GeneratorProps) {
  const [name, setName] = useState<string>('');
  const [avatar, setAvatar] = useState<string>('');
  const [seed, setSeed] = useState<string>(Math.random().toString());
  const [history, setHistory] = useState<Array<{ name: string; avatar: string }>>([]);

  const generateNew = async () => {
    const newSeed = Math.random().toString();
    setSeed(newSeed);
    
    const newName = type === 'human' ? generateHumanName() : generatePetName();
    const newAvatar = await (type === 'human' ? generateHumanAvatar(newSeed) : generatePetAvatar(newSeed));
    
    setName(newName);
    setAvatar(newAvatar);
    
    // Add to history (max 5 items)
    setHistory(prev => {
      const newHistory = [{ name: newName, avatar: newAvatar }, ...prev];
      return newHistory.slice(0, 5);
    });
  };

  // Generate on first load
  useEffect(() => {
    generateNew();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(name);
    alert('Name copied to clipboard!');
  };

  const handleExport = () => {
    // Create an array with the current item and history items
    const itemsToExport = [
      { name, avatar },
      ...history
    ];
    
    // Export to Excel
    exportToExcel(itemsToExport, type);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 w-full mb-6">
        <div className="flex flex-col items-center">
          {avatar && (
            <div className="mb-4 border-4 border-primary rounded-lg overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={avatar} 
                alt={`${type} avatar for ${name}`} 
                width={128} 
                height={128} 
                className="pixelated" // This class will be defined in globals.css
              />
            </div>
          )}
          
          <h2 className="text-xl font-bold mb-2 text-center">{name}</h2>
          
          <div className="flex space-x-2 mt-4 w-full">
            <button
              onClick={generateNew}
              className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-2 px-4 rounded"
            >
              Generate New
            </button>
            <button
              onClick={copyToClipboard}
              className="bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-black dark:text-white font-bold py-2 px-4 rounded"
            >
              Copy Name
            </button>
          </div>
          
          <button
            onClick={handleExport}
            className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export to Excel
          </button>
        </div>
      </div>
      
      {history.length > 0 && (
        <div className="w-full">
          <h3 className="text-lg font-semibold mb-3">Recent Generations</h3>
          <div className="grid grid-cols-3 gap-3">
            {history.map((item, index) => (
              <div key={index} className="flex flex-col items-center bg-white dark:bg-slate-800 rounded p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.avatar} 
                  alt={`${type} avatar history`} 
                  width={50} 
                  height={50} 
                  className="pixelated mb-1" 
                />
                <p className="text-xs text-center truncate w-full">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
