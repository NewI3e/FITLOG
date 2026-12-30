"use client";

import { createContext, useContext, useEffect, useState } from "react";

const FitLogContext = createContext(null);

const PLAN_STORAGE_KEY = "fitlog_today_plan";
const SAVED_STORAGE_KEY = "fitlog_saved_workouts";
const DONE_STORAGE_KEY = "fitlog_done_ids";
const MAX_PLAN_ITEMS = 5;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function FitLogProvider({ children }) {
  const [todayPlan, setTodayPlan] = useState([]);
  const [savedWorkouts, setSavedWorkouts] = useState([]);
  const [doneIds, setDoneIds] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setTodayPlan(readStorage(PLAN_STORAGE_KEY, []));
      setSavedWorkouts(readStorage(SAVED_STORAGE_KEY, []));
      setDoneIds(readStorage(DONE_STORAGE_KEY, []));
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(todayPlan));
  }, [todayPlan, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedWorkouts));
  }, [savedWorkouts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(DONE_STORAGE_KEY, JSON.stringify(doneIds));
  }, [doneIds, hydrated]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2500);
  };

  const addToPlan = (workout) => {
    if (!workout) return;
    if (todayPlan.some((item) => item.id === workout.id)) {
      showToast(`"${workout.name}" is already in today's plan`);
      return;
    }
    if (todayPlan.length >= MAX_PLAN_ITEMS) {
      showToast("Today's plan is full (max 5 lifts)");
      return;
    }
    setTodayPlan((prev) => [...prev, workout]);
    showToast("Added to today's plan");
  };

  const saveForLater = (workout) => {
    if (!workout) return;
    if (savedWorkouts.some((item) => item.id === workout.id)) {
      showToast(`"${workout.name}" is already saved`);
      return;
    }
    setSavedWorkouts((prev) => [...prev, workout]);
    showToast("Saved for later");
  };

  const removeFromPlan = (id) => {
    setTodayPlan((prev) => prev.filter((item) => item.id !== id));
    setDoneIds((prev) => prev.filter((doneId) => doneId !== id));
    showToast("Removed from today's plan");
  };

  const removeFromSaved = (id) => {
    setSavedWorkouts((prev) => prev.filter((item) => item.id !== id));
    showToast("Removed from saved");
  };

  const toggleDone = (id) => {
    setDoneIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "Marked as not done" : "Marked as done");
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  return (
    <FitLogContext.Provider
      value={{
        todayPlan,
        savedWorkouts,
        doneIds,
        hydrated,
        addToPlan,
        saveForLater,
        removeFromPlan,
        removeFromSaved,
        toggleDone,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="toast toast-end toast-bottom z-50">
          <div className="alert bg-[#16171b] border border-[#ccff00]/40 text-white text-sm shadow-lg">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </FitLogContext.Provider>
  );
}

export function useFitLog() {
  const ctx = useContext(FitLogContext);
  if (!ctx) {
    throw new Error("useFitLog must be used inside FitLogProvider");
  }
  return ctx;
}
