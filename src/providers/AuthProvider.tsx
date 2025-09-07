// src/providers/AuthProvider.tsx
import React, { createContext, useContext } from 'react'

const AuthContext = createContext({})

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>
}
