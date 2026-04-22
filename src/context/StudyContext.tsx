import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Study } from '../types';

interface StudyContextType {
  studies: Study[];
  loading: boolean;
  addStudy: (study: Study) => Promise<void>;
  updateStudy: (id: string, updates: Partial<Study>) => Promise<void>;
  incrementEnrollment: (id: string) => Promise<void>;
}

const StudyContext = createContext<StudyContextType | undefined>(undefined);

export const StudyProvider = ({ children }: { children: ReactNode }) => {
  const [studies, setStudies] = useState<Study[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/studies')
      .then(r => r.json())
      .then((data: Study[]) => setStudies(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const addStudy = async (study: Study) => {
    const res = await fetch('/api/studies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(study),
    });
    const created: Study = await res.json();
    setStudies(prev => [created, ...prev]);
  };

  const updateStudy = async (id: string, updates: Partial<Study>) => {
    const res = await fetch(`/api/studies/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated: Study = await res.json();
    setStudies(prev => prev.map(s => s.id === id ? updated : s));
  };

  const incrementEnrollment = async (id: string) => {
    const study = studies.find(s => s.id === id);
    if (!study) return;
    await updateStudy(id, { enrolled: study.enrolled + 1 });
  };

  return (
    <StudyContext.Provider value={{ studies, loading, addStudy, updateStudy, incrementEnrollment }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudies = () => {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudies must be used within a StudyProvider');
  }
  return context;
};
