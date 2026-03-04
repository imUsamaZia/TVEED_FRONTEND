// src/store/videoStore.js
import { create } from 'zustand';

const useVideoStore = create((set) => ({
  videoFile: null,
  videoUrl: '',
  uploadProgress: 0,
  uploading: false,
  uploadSuccess: false,
  uploadFailed: false,
  
  // Actions
  setVideoFile: (file) => set({ videoFile: file }),
  setVideoUrl: (url) => set({ videoUrl: url }),
  setUploadProgress: (progress) => set({ uploadProgress: progress }),
  setUploading: (status) => set({ uploading: status }),
  setUploadSuccess: (status) => set({ uploadSuccess: status }),
  setUploadFailed: (status) => set({ uploadFailed: status }),
  
  // Reset all video state
  resetVideo: () => set({
    videoFile: null,
    videoUrl: '',
    uploadProgress: 0,
    uploading: false,
    uploadSuccess: false,
    uploadFailed: false
  })
}));

export default useVideoStore;