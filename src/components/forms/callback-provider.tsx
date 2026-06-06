"use client";

import { createContext, useContext, useState } from "react";
import { CallbackModal } from "@/components/forms/callback-modal";

interface CallbackContextType {
  openCallback: () => void;
  closeCallback: () => void;
}

const CallbackContext = createContext<CallbackContextType | null>(null);

export function useCallbackModal() {
  const ctx = useContext(CallbackContext);
  if (!ctx) throw new Error("useCallbackModal must be used within CallbackProvider");
  return ctx;
}

export function CallbackProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <CallbackContext.Provider
      value={{
        openCallback: () => setOpen(true),
        closeCallback: () => setOpen(false),
      }}
    >
      {children}
      <CallbackModal open={open} onOpenChange={setOpen} />
    </CallbackContext.Provider>
  );
}
