"use client"

import { SimulaProvider } from "@simula/react-sdk"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SimulaProvider config={{ apiKey: 'pub_7c4e1a92d8f64b3ea51c09f7b2d6e8a4' }}>
      {children}
    </SimulaProvider>
  )
}
