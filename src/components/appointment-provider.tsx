
"use client";

import React, { createContext, useContext, useState } from 'react';

type AppointmentContextType = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export function AppointmentProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AppointmentContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointment() {
  const context = useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error('useAppointment must be used within an AppointmentProvider');
  }
  return context;
}
