// Create a new file: src/contexts/CreativeContext.js
import React, { createContext, useContext, useState, useCallback } from 'react';

const CreativeContext = createContext();

export const useCreative = () => {
  const context = useContext(CreativeContext);
  if (!context) {
    throw new Error('useCreative must be used within a CreativeProvider');
  }
  return context;
};

export const CreativeProvider = ({ children }) => {
  const [sharedCreativeData, setSharedCreativeData] = useState({
    file: null,
    videoUrl: '',
    uploadProgress: 0,
    uploadSuccess: false,
    uploadFailed: false,
    isUploading: false
  });

  const updateCreativeData = useCallback((newData) => {
    setSharedCreativeData(prev => ({
      ...prev,
      ...newData
    }));
  }, []);

  const resetCreativeData = useCallback(() => {
    setSharedCreativeData({
      file: null,
      videoUrl: '',
      uploadProgress: 0,
      uploadSuccess: false,
      uploadFailed: false,
      isUploading: false
    });
  }, []);

  const syncFileUpload = useCallback((file, videoUrl) => {
    updateCreativeData({
      file,
      videoUrl,
      uploadSuccess: true,
      uploadProgress: 100,
      uploadFailed: false,
      isUploading: false
    });
  }, [updateCreativeData]);

  const value = {
    sharedCreativeData,
    updateCreativeData,
    resetCreativeData,
    syncFileUpload
  };

  return (
    <CreativeContext.Provider value={value}>
      {children}
    </CreativeContext.Provider>
  );
};