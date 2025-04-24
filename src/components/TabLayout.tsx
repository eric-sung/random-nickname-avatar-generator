'use client';

import { useState } from 'react';
import Generator from './Generator';

export default function TabLayout() {
  const [activeTab, setActiveTab] = useState<'human' | 'pet'>('human');

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-6 border-b border-slate-200 dark:border-slate-700">
        <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
          <li className="mr-2">
            <button
              onClick={() => setActiveTab('human')}
              className={`inline-block p-4 rounded-t-lg ${
                activeTab === 'human'
                  ? 'text-primary border-b-2 border-primary dark:text-primary dark:border-primary'
                  : 'hover:text-slate-600 hover:border-slate-300 dark:hover:text-slate-300'
              }`}
            >
              Human Names & Avatars
            </button>
          </li>
          <li className="mr-2">
            <button
              onClick={() => setActiveTab('pet')}
              className={`inline-block p-4 rounded-t-lg ${
                activeTab === 'pet'
                  ? 'text-primary border-b-2 border-primary dark:text-primary dark:border-primary'
                  : 'hover:text-slate-600 hover:border-slate-300 dark:hover:text-slate-300'
              }`}
            >
              Pet Names & Avatars
            </button>
          </li>
        </ul>
      </div>
      
      <Generator type={activeTab} />
    </div>
  );
}
