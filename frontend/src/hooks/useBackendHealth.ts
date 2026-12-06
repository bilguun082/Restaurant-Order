"use client";

import { useState, useEffect } from "react";
import { apiService } from "@/services/api";

/**
 * Custom hook to periodically monitor backend and database health.
 * Keeps status polling decoupled from navigation UI.
 */
export function useBackendHealth(intervalMs: number = 10000) {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const checkHealth = async () => {
    setIsChecking(true);
    try {
      const res = await apiService.checkHealth();
      setIsOnline(res.status === "ok");
    } catch {
      setIsOnline(false);
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, intervalMs);
    return () => clearInterval(interval);
  }, [intervalMs]);

  return { isOnline, isChecking, refetch: checkHealth };
}
