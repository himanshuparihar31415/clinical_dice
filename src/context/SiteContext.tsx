import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Site } from '../types';

interface SiteContextType {
  sites: Site[];
  loading: boolean;
  addSite: (site: Site) => Promise<void>;
  updateSite: (id: string, updates: Partial<Site>) => Promise<void>;
  getSitesByStudy: (studyId: string) => Site[];
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider = ({ children }: { children: ReactNode }) => {
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/sites')
      .then(r => r.json())
      .then((data: Site[]) => setSites(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const addSite = async (site: Site) => {
    const res = await fetch('/api/sites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(site),
    });
    const created: Site = await res.json();
    setSites(prev => [created, ...prev]);
  };

  const updateSite = async (id: string, updates: Partial<Site>) => {
    const res = await fetch(`/api/sites/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated: Site = await res.json();
    setSites(prev => prev.map(s => s.id === id ? updated : s));
  };

  const getSitesByStudy = (studyId: string) => {
    return sites.filter(s => s.studyId === studyId);
  };

  return (
    <SiteContext.Provider value={{ sites, loading, addSite, updateSite, getSitesByStudy }}>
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
