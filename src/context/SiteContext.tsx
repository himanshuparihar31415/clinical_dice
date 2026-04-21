import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Site } from '../types';
import { SITES as INITIAL_SITES } from '../mockData';

interface SiteContextType {
  sites: Site[];
  addSite: (site: Site) => void;
  updateSite: (id: string, updates: Partial<Site>) => void;
  getSitesByStudy: (studyId: string) => Site[];
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider = ({ children }: { children: ReactNode }) => {
  const [sites, setSites] = useState<Site[]>(INITIAL_SITES);

  const addSite = (site: Site) => {
    setSites(prev => [site, ...prev]);
  };

  const updateSite = (id: string, updates: Partial<Site>) => {
    setSites(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const getSitesByStudy = (studyId: string) => {
    return sites.filter(s => s.studyId === studyId);
  };

  return (
    <SiteContext.Provider value={{ sites, addSite, updateSite, getSitesByStudy }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSites = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSites must be used within a SiteProvider');
  }
  return context;
};
