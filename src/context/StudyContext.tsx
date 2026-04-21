import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Study } from '../types';
import { STUDIES as INITIAL_STUDIES } from '../mockData';

interface StudyContextType {
  studies: Study[];
  addStudy: (study: Study) => void;
  updateStudy: (id: string, updates: Partial<Study>) => void;
  incrementEnrollment: (id: string) => void;
}

const StudyContext = createContext<StudyContextType | undefined>(undefined);

export const StudyProvider = ({ children }: { children: ReactNode }) => {
  const [studies, setStudies] = useState<Study[]>(INITIAL_STUDIES);

  const addStudy = (study: Study) => {
    setStudies(prev => [study, ...prev]);
  };

  const updateStudy = (id: string, updates: Partial<Study>) => {
    setStudies(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const incrementEnrollment = (id: string) => {
    setStudies(prev => prev.map(s => s.id === id ? { ...s, enrolled: s.enrolled + 1 } : s));
  };

  return (
    <StudyContext.Provider value={{ studies, addStudy, updateStudy, incrementEnrollment }}>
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
