"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FITLOG_API = "https://api.api-store.workers.dev/api/fitlog";

async function fetchWorkouts() {
  const res = await fetch(FITLOG_API);
  if (!res.ok) {
    throw new Error(`Failed to fetch workouts: ${res.status}`);
  }
  return await res.json();
}

export default function LibrarySection() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    fetchWorkouts()
      .then((data) => {
        if (active) {
          setWorkouts(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Failed to load workouts.");
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="library"
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-12"
    >
      {/* Section Header */}
      <div className="mb-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
          THE LIBRARY
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Twelve lifts covering every major muscle group.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div>
          <div className="flex items-center gap-3 text-sm text-zinc-400 mb-6">
            <span className="loading loading-spinner loading-sm text-[#ccff00]" />
            <span>Loading workouts…</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#16171b] border border-white/10 overflow-hidden animate-pulse"
              >
                <div className="w-full aspect-[16/10] bg-zinc-800" />
                <div className="p-5 space-y-3">
                  <div className="flex gap-2">
                    <div className="h-4 w-14 rounded-full bg-zinc-800" />
                    <div className="h-4 w-12 rounded-full bg-zinc-800" />
                  </div>
                  <div className="h-5 w-3/4 rounded bg-zinc-800" />
                  <div className="h-3.5 w-1/2 rounded bg-zinc-800" />
                  <div className="pt-3 flex gap-4">
                    <div className="h-3.5 w-14 rounded bg-zinc-800" />
                    <div className="h-3.5 w-16 rounded bg-zinc-800" />
                    <div className="h-3.5 w-10 rounded bg-zinc-800" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-xl bg-[#16171b] border border-red-500/30 p-6 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* 3x4 Workout Cards Grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout) => (
            <Link
              key={workout.id}
              href={`/workouts/${workout.id}`}
              className="card bg-[#16171b] border border-white/10 rounded-xl overflow-hidden hover:border-[#ccff00]/50 transition-all duration-200 group flex flex-col"
            >
              {/* Card Image */}
              <figure className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-900">
                <Image
                  src={workout.image}
                  alt={workout.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </figure>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Category Tag Pills */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {workout.muscleGroups?.map((group) => (
                    <span
                      key={group}
                      className="badge badge-xs rounded-full bg-[#ccff00] text-black border-none font-bold uppercase text-[10px] tracking-wider px-2.5 py-2"
                    >
                      {group}
                    </span>
                  ))}
                </div>

                {/* Workout Name */}
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white group-hover:text-[#ccff00] transition-colors">
                  {workout.name}
                </h3>

                {/* Equipment Line */}
                <p className="text-xs text-zinc-400 mt-1">
                  {workout.equipment}
                </p>

                {/* Stats Row */}
                <div className="mt-auto pt-4 flex items-center gap-4 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-zinc-500"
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
                      className="w-3.5 h-3.5 text-zinc-500"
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
                      className="w-3.5 h-3.5 text-zinc-500"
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
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
