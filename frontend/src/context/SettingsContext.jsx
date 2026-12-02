import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../utils/api';
import defaultBusinessConfig from '../config/businessConfig';

const SettingsContext = createContext({
  settings: defaultBusinessConfig,
  loading: false,
  refreshSettings: async () => {},
});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultBusinessConfig);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await api.get('/settings');
      if (res.data?.data) {
        setSettings({
          ...defaultBusinessConfig,
          ...res.data.data,
          socialLinks: {
            ...defaultBusinessConfig.socialLinks,
            ...(res.data.data.socialLinks || {}),
          },
        });
      }
    } catch {
      // Fallback gracefully to centralized config defaults
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
