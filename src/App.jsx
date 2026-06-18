import { BrowserRouter } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { AppProvider } from './context/AppContext';
import { SplashScreen } from './components/layout/SplashScreen';
import { AppRoutes } from './routes';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <DataProvider>
            <AppProvider>
              <div className="h-full app-bg">
                <AnimatePresence>
                  <SplashScreen />
                </AnimatePresence>
                <AppRoutes />
              </div>
            </AppProvider>
          </DataProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
