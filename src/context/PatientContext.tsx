import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Patient } from '../types';

interface PatientContextType {
  patients: Patient[];
  loading: boolean;
  addPatient: (patient: Patient) => Promise<void>;
  updatePatient: (id: string, updates: Partial<Patient>) => Promise<void>;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/patients')
      .then(r => r.json())
      .then((data: Patient[]) => setPatients(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const addPatient = async (patient: Patient) => {
    const res = await fetch('/api/patients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patient),
    });
    const created: Patient = await res.json();
    setPatients(prev => [created, ...prev]);
  };

  const updatePatient = async (id: string, updates: Partial<Patient>) => {
    const res = await fetch(`/api/patients/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    const updated: Patient = await res.json();
    setPatients(prev => prev.map(p => p.id === id ? updated : p));
  };

  return (
    <PatientContext.Provider value={{ patients, loading, addPatient, updatePatient }}>
      {children}
    </PatientContext.Provider>
  );
};

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
};
