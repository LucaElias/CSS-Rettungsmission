/**
 * LocalStorage Helper Functions
 * Handles saving and loading code from browser storage
 */

const STORAGE_PREFIX = 'css-mission-';
const AUTOSAVE_KEY = `${STORAGE_PREFIX}autosave`;
const PROGRESS_KEY = `${STORAGE_PREFIX}progress`;

/**
 * Save code to localStorage with error handling
 * @param {string} key - Storage key
 * @param {string} code - Code to save
 * @returns {boolean} Success status
 */
export const saveCode = (key, code) => {
  try {
    const storageKey = `${STORAGE_PREFIX}${key}`;
    const data = {
      code,
      timestamp: Date.now(),
      version: '1.0'
    };
    localStorage.setItem(storageKey, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Failed to save code:', error);
    // Handle quota exceeded
    if (error.name === 'QuotaExceededError') {
      clearOldSaves();
      return false;
    }
    return false;
  }
};

/**
 * Load code from localStorage
 * @param {string} key - Storage key
 * @returns {string|null} Saved code or null
 */
export const loadCode = (key) => {
  try {
    const storageKey = `${STORAGE_PREFIX}${key}`;
    const saved = localStorage.getItem(storageKey);
    
    if (!saved) return null;
    
    const data = JSON.parse(saved);
    return data.code || null;
  } catch (error) {
    console.error('Failed to load code:', error);
    return null;
  }
};

/**
 * Auto-save code with debouncing handled by caller
 * @param {string} code - Code to auto-save
 * @returns {boolean} Success status
 */
export const autoSave = (code) => {
  return saveCode('autosave', code);
};

/**
 * Load auto-saved code
 * @returns {string|null} Auto-saved code or null
 */
export const loadAutoSaved = () => {
  return loadCode('autosave');
};

/**
 * Save progress for a specific level
 * @param {string} levelId - Level identifier
 * @param {object} data - Progress data
 */
export const saveProgress = (levelId, data) => {
  try {
    const allProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    allProgress[levelId] = {
      ...data,
      timestamp: Date.now()
    };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
    return true;
  } catch (error) {
    console.error('Failed to save progress:', error);
    return false;
  }
};

/**
 * Load progress for a specific level
 * @param {string} levelId - Level identifier
 * @returns {object|null} Progress data or null
 */
export const loadProgress = (levelId) => {
  try {
    const allProgress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    return allProgress[levelId] || null;
  } catch (error) {
    console.error('Failed to load progress:', error);
    return null;
  }
};

/**
 * Clear old saves to free up space (keep last 5)
 */
const clearOldSaves = () => {
  try {
    const keys = Object.keys(localStorage).filter(key => 
      key.startsWith(STORAGE_PREFIX) && !key.includes('progress')
    );
    
    // Sort by timestamp and remove oldest
    const saves = keys.map(key => ({
      key,
      data: JSON.parse(localStorage.getItem(key))
    })).sort((a, b) => b.data.timestamp - a.data.timestamp);
    
    // Keep only last 5, remove rest
    saves.slice(5).forEach(save => {
      localStorage.removeItem(save.key);
    });
  } catch (error) {
    console.error('Failed to clear old saves:', error);
  }
};

/**
 * Clear all app data from localStorage
 */
export const clearAllData = () => {
  try {
    const keys = Object.keys(localStorage).filter(key => 
      key.startsWith(STORAGE_PREFIX)
    );
    keys.forEach(key => localStorage.removeItem(key));
    return true;
  } catch (error) {
    console.error('Failed to clear data:', error);
    return false;
  }
};

/**
 * Get storage usage statistics
 * @returns {object} Storage stats
 */
export const getStorageStats = () => {
  try {
    let totalSize = 0;
    const keys = Object.keys(localStorage).filter(key => 
      key.startsWith(STORAGE_PREFIX)
    );
    
    keys.forEach(key => {
      totalSize += localStorage.getItem(key).length;
    });
    
    return {
      itemCount: keys.length,
      totalSize,
      totalSizeKB: (totalSize / 1024).toFixed(2)
    };
  } catch (error) {
    console.error('Failed to get storage stats:', error);
    return { itemCount: 0, totalSize: 0, totalSizeKB: 0 };
  }
};
