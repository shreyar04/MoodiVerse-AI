import { useEffect } from 'react';

export const useWellnessActivity = () => {
  const markTodayAsActive = () => {
    const today = new Date();
    const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    
    const stored = localStorage.getItem('wellnessActivity');
    let activityData = {};
    
    if (stored) {
      try {
        activityData = JSON.parse(stored);
      } catch {
        activityData = {};
      }
    }
    
    activityData[dateKey] = true;
    localStorage.setItem('wellnessActivity', JSON.stringify(activityData));
  };

  const getActivityData = () => {
    const stored = localStorage.getItem('wellnessActivity');
    if (!stored) return {};
    try {
      return JSON.parse(stored);
    } catch {
      return {};
    }
  };

  const calculateStreak = () => {
    const activityData = getActivityData();
    const today = new Date();
    let streak = 0;
    
    // Check backwards from today
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const dateKey = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
      
      if (activityData[dateKey]) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  return {
    markTodayAsActive,
    getActivityData,
    calculateStreak
  };
};