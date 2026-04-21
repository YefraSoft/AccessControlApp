"use client";

import { createContext, useState } from "react";
import type { ViewContextType, View, ViewId } from "@/src/libs/types";

export const ViewContext = createContext<ViewContextType | null>(null);

export function ViewProvider({ children }: { children: React.ReactNode }) {
  const [views, setViews] = useState<View[]>([]);
  const [activeView, setActiveView] = useState<ViewId | null>(null);

  return (
    <ViewContext.Provider
      value={{ views, setViews, activeView, setActiveView }}
    >
      {children}
    </ViewContext.Provider>
  );
}