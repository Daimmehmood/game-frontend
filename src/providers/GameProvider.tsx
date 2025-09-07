
// src/providers/GameProvider.tsx
import React, { createContext } from 'react'

const GameContext = createContext({})

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  return <GameContext.Provider value={{}}>{children}</GameContext.Provider>
}