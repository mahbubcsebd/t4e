"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, startTransition } from "react";
import dynamic from "next/dynamic";
import { LanguageContext, LanguageRegistryContext } from "@/context/LanguageContext";

// Kept out of the first load: most visitors never open it.
const loadAuthModal = () => import("@/components/auth/AuthModal");
const AuthModal = dynamic(loadAuthModal, { ssr: false });
const FIRST_INPUT_EVENTS = ["pointermove", "touchstart", "keydown"];

const AuthModalContext = createContext({
  openAuthModal: () => {},
  closeAuthModal: () => {},
});

export function AuthModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialTab, setInitialTab] = useState("signup");
  const [modalData, setModalData] = useState({});
  const [modalKey, setModalKey] = useState(0);
  const [langValue, setLangValue] = useState(null);
  const outerLang = useContext(LanguageContext);

  // Fetch the modal on the first sign of use, so it is ready by the time of a click.
  useEffect(() => {
    const controller = new AbortController();
    const preload = () => {
      controller.abort();
      // A failed preload is retried by the real open, which reports its own error.
      loadAuthModal().catch((error) => console.warn("Sign-up window preload failed:", error));
    };
    FIRST_INPUT_EVENTS.forEach((event) =>
      window.addEventListener(event, preload, { passive: true, signal: controller.signal }),
    );
    return () => controller.abort();
  }, []);

  // Mounting the modal is a transition: the tap paints first (INP), the window follows.
  const openAuthModal = useCallback((options = {}) => {
    startTransition(() => {
    if (typeof options === "string") {
      setInitialTab(options === "signin" ? "signin" : "signup");
      setModalData({});
    } else if (options && typeof options === "object") {
      setInitialTab(options.tab === "signin" ? "signin" : "signup");
      setModalData({
        mode: options.mode || null,
        prompt: options.prompt || "",
        intentToken: options.intentToken || null,
        preparingMsg: options.preparingMsg || "",
      });
    } else {
      setInitialTab("signup");
      setModalData({});
    }
    setModalKey((prev) => prev + 1);
    setIsOpen(true);
    });
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Never changes: Header and hero must not re-render when the modal opens or closes
  // (nobody reads isOpen from the hook; the modal gets it as a prop).
  const contextValue = useMemo(
    () => ({ openAuthModal, closeAuthModal }),
    [openAuthModal, closeAuthModal],
  );

  return (
    <AuthModalContext.Provider value={contextValue}>
      <LanguageRegistryContext.Provider value={setLangValue}>
        {children}
      </LanguageRegistryContext.Provider>
      <LanguageContext.Provider value={langValue ?? outerLang}>
        {modalKey > 0 && (
          <AuthModal
            key={modalKey}
            isOpen={isOpen}
            onClose={closeAuthModal}
            initialTab={initialTab}
            modalData={modalData}
          />
        )}
      </LanguageContext.Provider>
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error("useAuthModal must be used within an AuthModalProvider");
  }
  return context;
}

