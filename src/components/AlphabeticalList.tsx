'use client';

import { useEffect, useState, useCallback, memo } from 'react';
import { AvatarItem, groupByFirstLetter } from '@/utils/generators';

interface AlphabeticalListProps {
  items: AvatarItem[];
  title: string;
}

// Memoized avatar item component for better performance
const AvatarCard = memo(({ item, onCopy }: { item: AvatarItem; onCopy: (name: string) => void }) => (
  <div 
    className="bg-white dark:bg-slate-800 rounded-lg shadow p-2 flex flex-col items-center hover:shadow-md transition-shadow cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700"
    onClick={() => onCopy(item.name)}
  >
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img 
      src={item.avatar} 
      alt={`Avatar for ${item.name}`} 
      width={60} 
      height={60} 
      className="pixelated mb-2" 
      loading="lazy" // Lazy load images for better performance
    />
    <p className="text-xs text-center font-medium truncate w-full" title={item.name}>
      {item.name}
    </p>
  </div>
));

AvatarCard.displayName = 'AvatarCard';

// Letter section component for better organization
const LetterSection = memo(({ letter, items, onCopy }: { letter: string; items: AvatarItem[]; onCopy: (name: string) => void }) => (
  <div className="mb-16 animate-fade-in">
    <div className="text-xl font-bold mb-4 pl-2 border-l-4 border-primary flex items-center sticky top-24 bg-white dark:bg-black py-2 z-10 shadow-sm">
      <span className="mr-2">{letter}</span>
      <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
        {items.length} names
      </span>
    </div>
    
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {items.map((item, index) => (
        <div 
          key={item.id} 
          className="animate-scale-in" 
          style={{ animationDelay: `${index % 12 * 0.05}s` }}
        >
          <AvatarCard item={item} onCopy={onCopy} />
        </div>
      ))}
    </div>
  </div>
));

LetterSection.displayName = 'LetterSection';

export default function AlphabeticalList({ items, title }: AlphabeticalListProps) {
  const [groupedItems, setGroupedItems] = useState<Record<string, AvatarItem[]>>({});
  const [letters, setLetters] = useState<string[]>([]);
  const [notification, setNotification] = useState({ show: false, text: '' });

  useEffect(() => {
    const grouped = groupByFirstLetter(items);
    setGroupedItems(grouped);
    
    // Get all letters and sort them
    const allLetters = Object.keys(grouped).sort();
    setLetters(allLetters);
  }, [items]);

  const copyToClipboard = useCallback((name: string) => {
    navigator.clipboard.writeText(name);
    
    // Show notification instead of alert
    setNotification({ show: true, text: `Copied "${name}" to clipboard!` });
    
    // Hide notification after 2 seconds
    setTimeout(() => {
      setNotification({ show: false, text: '' });
    }, 2000);
  }, []);

  const scrollToLetter = useCallback((letter: string) => {
    const element = document.getElementById(`letter-section-${letter}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="w-full">
      {/* Notification toast */}
      {notification.show && (
        <div className="fixed bottom-4 right-4 bg-primary text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-up">
          {notification.text}
        </div>
      )}
      
      <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
      
      {/* Alphabet navigation */}
      <div className="sticky top-0 z-20 pt-2 pb-4 bg-white dark:bg-black shadow-md">
        <div className="flex flex-wrap justify-center gap-1 md:gap-2 mb-2">
          {letters.map(letter => (
            <button
              key={letter}
              onClick={() => scrollToLetter(letter)}
              className="w-10 h-10 rounded-full font-bold text-sm flex items-center justify-center bg-slate-200 dark:bg-slate-700 hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors duration-300"
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
      
      {/* All letter sections */}
      <div className="mt-6">
        {letters.map(letter => (
          <div key={letter} id={`letter-section-${letter}`}>
            <LetterSection 
              letter={letter} 
              items={groupedItems[letter]} 
              onCopy={copyToClipboard} 
            />
          </div>
        ))}
      </div>
    </div>
  );
}
