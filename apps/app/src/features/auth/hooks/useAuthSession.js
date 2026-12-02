import { useCallback } from 'react';
import { userStore } from '@/stores/userStore';
import { scheduledExamStore } from '@/stores/scheduledExamStore';

/* Loads everything the app needs right after a successful sign in
   (email or Google): profile, history, then dashboard data.
   The dashboard call is best effort and never fails the sign in. */
export function useAuthSession() {
  const fetchUserInfo = userStore((state) => state.fetchUserInfo);
  const fetchUserHistory = userStore((state) => state.fetchUserHistory);
  const getDashboardInfo = scheduledExamStore((state) => state.getDashboardInfo);

  return useCallback(async () => {
    await Promise.all([fetchUserInfo(), fetchUserHistory()]);
    await getDashboardInfo().catch(() => {});
  }, [fetchUserInfo, fetchUserHistory, getDashboardInfo]);
}
