"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useFitLog } from "../context/FitLogContext";

const SORT_OPTIONS = [
  { label: "Duration", value: "duration" },
  { label: "Calories", value: "calories" },
  { label: "Rating", value: "rating" },
];

export default function MyPlanPage() {
  const {
    todayPlan,
    savedWorkouts,
    doneIds,
    hydrated,
    removeFromPlan,
    removeFromSaved,
    toggleDone,
  } = useFitLog();

  const [activeTab, setActiveTab] = useState("plan");
  const [sortBy, setSortBy] = useState("duration");

  const totalExercises = todayPlan.length;
  const totalMinutes = useMemo(
    () => todayPlan.reduce((sum, item) => sum + (Number(item.duration) || 0), 0),
    [todayPlan]
  );
  const totalCalories = useMemo(
    () =>
      todayPlan.reduce(
        (sum, item) => sum + (Number(item.caloriesBurned) || 0),
        0
      ),
    [todayPlan]
  );

  const currentList = activeTab === "plan" ? todayPlan : savedWorkouts;

  const sortedList = useMemo(() => {
    const copy = [...currentList];
    if (sortBy === "duration") {
      return copy.sort((a, b) => (a.duration || 0) - (b.duration || 0));
    }
    if (sortBy === "calories") {
      return copy.sort(
        (a, b) => (b.caloriesBurned || 0) - (a.caloriesBurned || 0)
      );
    }
    if (sortBy === "rating") {
      return copy.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return copy;
  }, [currentList, sortBy]);

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
          MY PLAN
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Cap of five lifts for today. Finish them, then load more.
        </p>
      </div>

      {/* Metrics Summary Row */}
      <section className="mt-6 rounded-2xl bg-[#16171b] border border-white/10 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x sm:divide-white/10">
        <div className="sm:pr-6">
          <p className="text-xs text-zinc-400 font-medium">Exercises</p>
          <p className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#ccff00]">
            {totalExercises}
          </p>
        </div>

        <div className="sm:px-6">
          <p className="text-xs text-zinc-400 font-medium">Minutes</p>
          <p className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            {totalMinutes}
          </p>
        </div>

        <div className="sm:pl-6">
          <p className="text-xs text-zinc-400 font-medium">Calories</p>
          <p className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            {totalCalories}
          </p>
        </div>
      </section>

      {/* Tabs + Sort Row */}
      <div className="mt-8 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Plan views"
          className="inline-flex items-center rounded-xl bg-[#16171b] border border-white/10 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "plan"}
            onClick={() => setActiveTab("plan")}
            className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeTab === "plan"
                ? "bg-white/10 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Today&apos;s Plan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "saved"}
            onClick={() => setActiveTab("saved")}
            className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              activeTab === "saved"
                ? "bg-white/10 text-white"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Saved
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <label
            htmlFor="sort-by"
            className="text-xs text-zinc-400 font-medium"
          >
            Sort By
          </label>
          <div className="relative">
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-[#16171b] border border-white/10 text-white text-xs rounded-lg pl-3 pr-8 py-1.5 focus:outline-none focus:border-[#ccff00]/50 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-4 h-4 text-zinc-400 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {!hydrated && (
        <div className="flex items-center gap-3 text-sm text-zinc-400 py-10">
          <span className="loading loading-spinner loading-sm text-[#ccff00]" />
          <span>Loading workouts…</span>
        </div>
      )}

      {/* Empty State */}
      {hydrated && sortedList.length === 0 && (
        <div className="rounded-2xl bg-[#16171b] border border-white/10 p-10 sm:p-14 text-center">
          <h2 className="font-display text-2xl font-bold uppercase text-white">
            NOTHING HERE YET
          </h2>
          <p className="text-sm text-zinc-400 mt-2">
            Browse the library and add a lift to get today moving.
          </p>
          <Link
            href="/"
            className="btn mt-6 bg-[#ccff00] hover:bg-[#b8e600] text-black border-none font-bold text-xs uppercase rounded-lg px-5"
          >
            Go to workouts
          </Link>
        </div>
      )}

      {/* Workout Cards List */}
      {hydrated && sortedList.length > 0 && (
        <div className="space-y-4">
          {sortedList.map((workout) => {
            const isDone = doneIds.includes(workout.id);

            return (
              <div
                key={workout.id}
                className="rounded-xl bg-[#16171b] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Left: Thumbnail + Details */}
                <div className="flex items-center gap-4">
                  <div className="relative w-28 sm:w-32 h-20 rounded-lg overflow-hidden shrink-0 bg-zinc-900">
                    <Image
                      src={workout.image}
                      alt={workout.name}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3
                      className={`font-display text-lg font-bold uppercase tracking-tight ${
                        isDone && activeTab === "plan"
                          ? "text-zinc-500 line-through"
                          : "text-white"
                      }`}
                    >
                      {workout.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {workout.equipment}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-300 mt-2">
                      <span className="inline-flex items-center gap-1.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-3.5 h-3.5 text-[#ccff00]"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {workout.duration} min
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-3.5 h-3.5 text-[#ccff00]"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M13.5 4.938a7 7 0 11-9.006 1.737c.202-.257.59-.218.793.039.278.352.594.672.943.954.332.269.786-.049.773-.476a5.977 5.977 0 01.572-2.759 6.026 6.026 0 012.486-2.665c.247-.14.55-.016.677.238A6.967 6.967 0 0013.5 4.938zM14 12a4 4 0 01-4 4c-1.913 0-3.52-1.398-3.91-3.182-.093-.429.44-.643.814-.413a4.043 4.043 0 001.601.564c.303.038.531-.24.51-.544a5.975 5.975 0 011.315-4.192.447.447 0 01.431-.16A4.001 4.001 0 0114 12z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {workout.caloriesBurned} kcal
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className="w-3.5 h-3.5 text-[#ccff00]"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {workout.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href={`/workouts/${workout.id}`}
                    className="btn btn-sm btn-outline border-white/15 hover:border-white/30 hover:bg-white/5 text-white rounded-full px-4 text-xs font-medium"
                  >
                    View Details
                  </Link>

                  {activeTab === "plan" && (
                    <button
                      type="button"
                      onClick={() => toggleDone(workout.id)}
                      className={`btn btn-sm rounded-full border-none font-bold px-4 text-xs inline-flex items-center gap-1.5 ${
                        isDone
                          ? "bg-white/10 text-[#ccff00] hover:bg-white/15"
                          : "bg-[#ccff00] hover:bg-[#b8e600] text-black"
                      }`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{isDone ? "Done" : "Mark as Done"}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    aria-label={`Remove ${workout.name}`}
                    onClick={() =>
                      activeTab === "plan"
                        ? removeFromPlan(workout.id)
                        : removeFromSaved(workout.id)
                    }
                    className="btn btn-sm btn-ghost btn-circle text-zinc-400 hover:text-red-400"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-4 h-4"
                      aria-hidden="true"
                    >
                      <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
