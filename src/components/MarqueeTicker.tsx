import React from 'react';
import { useApp } from '../context/AppContext';
import { AspirasiCard } from './AspirasiCard';

export const MarqueeTicker: React.FC = () => {
  const { aspirasiList } = useApp();
  const visibleList = aspirasiList.filter(a => a.tampil);

  if (visibleList.length === 0) {
    return null;
  }

  const duplicatedList = [...visibleList, ...visibleList, ...visibleList];

  return (
    <div className="relative w-full overflow-hidden py-2">
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

      <div className="flex gap-5 animate-marquee hover:[animation-play-state:paused] w-max">
        {duplicatedList.map((item, index) => (
          <AspirasiCard key={`${item.id}-${index}`} aspirasi={item} compact />
        ))}
      </div>
    </div>
  );
};
