import React, { createContext, useContext, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const AppContext = createContext(null);

const initialState = {
  jobs: [],
  resumes: [],
  settings: {
    email: '',
    autoDigest: false,
    minScore: 6.0,
    remoteOnly: false,
    roleFilters: [],
    apiConfigured: false
  },
  lastSearchMeta: null,
  loading: false,
  error: null
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_JOBS':
      return {
        ...state,
        jobs: action.jobs,
        lastSearchMeta: action.meta || state.lastSearchMeta
      };
    case 'SET_RESUMES':
      return { ...state, resumes: action.resumes };
    case 'SET_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.settings } };
    case 'SET_LOADING':
      return { ...state, loading: action.loading };
    case 'SET_ERROR':
      return { ...state, error: action.error };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [persistedSettings, setPersistedSettings] = useLocalStorage(
    'job-hunter-settings',
    initialState.settings
  );

  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
    settings: persistedSettings
  });

  const setSettings = (settings) => {
    dispatch({ type: 'SET_SETTINGS', settings });
    setPersistedSettings({ ...state.settings, ...settings });
  };

  const value = {
    state,
    dispatch,
    setSettings
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}

