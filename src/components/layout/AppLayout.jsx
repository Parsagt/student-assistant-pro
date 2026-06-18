import { Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { BottomNav } from './BottomNav';
import { PageTransition } from './PageTransition';
import { Toast } from '../ui/Toast';

export const AppLayout = () => {
  return (
    <div className="app-bg h-full flex flex-col max-w-lg mx-auto relative">
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <PageTransition>
            <div className="h-full scroll-container safe-bottom safe-top">
              <Outlet />
            </div>
          </PageTransition>
        </AnimatePresence>
      </main>
      <BottomNav />
      <Toast />
    </div>
  );
};

export default AppLayout;
