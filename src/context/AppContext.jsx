import { createContext, useState, useCallback } from 'react';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [showSplash, setShowSplash] = useState(true);
  const [activeModal, setActiveModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const hideSplash = useCallback(() => setShowSplash(false), []);

  const openModal = useCallback((modalId) => setActiveModal(modalId), []);
  const closeModal = useCallback(() => setActiveModal(null), []);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const toggleSidebar = useCallback(() => setSidebarOpen((prev) => !prev), []);

  return (
    <AppContext.Provider
      value={{
        showSplash,
        hideSplash,
        activeModal,
        openModal,
        closeModal,
        toast,
        showToast,
        sidebarOpen,
        setSidebarOpen,
        toggleSidebar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
