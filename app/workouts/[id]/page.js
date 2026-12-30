"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const FITLOG_API = "https://api.api-store.workers.dev/api/fitlog";

function WorkoutDetailContent() {
  const { id } = useParams();
  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (!id) return;
    let active = true;

    fetch(`${FITLOG_API}/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Workout not found.");
        }
        return res.json();
      })
      .then((data) => {
        if (active) {
          setWorkout(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || "Failed to load workout details.");
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2500);
  };

  if (loading) {
    return (
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="flex items-center gap-3 text-sm text-zinc-400 mb-6">
          <span className="loading loading-spinner loading-sm text-[#ccff00]" />
          <span>Loading workout details…</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 animate-pulse">
          <div className="lg:col-span-6 aspect-[4/4.5] rounded-2xl bg-[#16171b] border border-white/10" />
          <div className="lg:col-span-6 space-y-5">
            <div className="h-9 w-2/3 rounded bg-zinc-800" />
            <div className="h-4 w-full rounded bg-zinc-800" />
            <div className="h-4 w-5/6 rounded bg-zinc-800" />
            <div className="flex gap-2">
              <div className="h-6 w-16 rounded-full bg-zinc-800" />
              <div className="h-6 w-16 rounded-full bg-zinc-800" />
            </div>
            <div className="h-64 w-full rounded-xl bg-[#16171b] border border-white/10" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !workout) {
    return (
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="rounded-2xl bg-[#16171b] border border-white/10 p-8 text-center max-w-md mx-auto">
          <h1 className="font-display text-2xl font-bold uppercase text-white">
            Workout Not Found
          </h1>
          <p className="text-sm text-zinc-400 mt-2">
            {error || "We couldn't find the workout you're looking for."}
          </p>
          <Link
            href="/"
            className="btn mt-6 bg-[#ccff00] hover:bg-[#b8e600] text-black border-none font-bold text-xs uppercase rounded-lg px-5"
          >
            Back to Workouts
          </Link>
        </div>
      </main>
    );
  }

  const specs = [
    { label: "EQUIPMENT", value: workout.equipment },
    { label: "DIFFICULTY", value: workout.difficulty },
    { label: "SETS", value: workout.sets },
    { label: "REPS", value: workout.reps },
    { label: "DURATION", value: `${workout.duration} min` },
    { label: "CALORIES", value: `${workout.caloriesBurned} kcal` },
    { label: "RATING", value: workout.rating },
  ];

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Side: Visual / Media */}
        <div className="lg:col-span-6">
          <div className="relative w-full aspect-[4/4.4] rounded-2xl overflow-hidden bg-[#16171b] border border-white/10">
            <Image
              src={workout.image}
              alt={workout.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="lg:col-span-6 flex flex-col">
          {/* Title */}
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
            {workout.name}
          </h1>

          {/* Subtitle / Description */}
          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
            {workout.description}
          </p>

          {/* Category Tags */}
          <div className="flex flex-wrap gap-2 mt-5">
            {workout.muscleGroups?.map((group) => (
              <span
                key={group}
                className="badge badge-sm rounded-full bg-[#ccff00] text-black border-none font-bold text-xs px-3 py-2.5"
              >
                {group}
              </span>
            ))}
          </div>

          {/* Key Specs Table / Panel */}
          <div className="mt-6 rounded-xl bg-[#16171b] border border-white/10 divide-y divide-white/10 overflow-hidden">
            {specs.map(({ label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between px-4 py-3 text-sm"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {label}
                </span>
                <span className="font-medium text-white text-right">
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Instructions Section */}
          <div className="mt-7">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
              INSTRUCTIONS
            </h2>
            <ol className="space-y-2.5 text-sm text-zinc-300">
              {workout.instructions?.map((step, index) => (
                <li key={index} className="flex gap-2.5 leading-relaxed">
                  <span className="text-zinc-400 font-medium shrink-0">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => showToast(`Added "${workout.name}" to today's plan`)}
              className="btn bg-[#ccff00] hover:bg-[#b8e600] text-black border-none font-bold text-xs sm:text-sm rounded-lg px-5 h-11 min-h-11 inline-flex items-center gap-2 shadow-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
              <span>Add to today&apos;s plan</span>
            </button>

            <button
              type="button"
              onClick={() => showToast(`Saved "${workout.name}" for later`)}
              className="btn btn-outline border-white/15 hover:border-white/30 hover:bg-white/5 text-white font-medium text-xs sm:text-sm rounded-lg px-5 h-11 min-h-11 inline-flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                />
              </svg>
              <span>Save for later</span>
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast toast-end toast-bottom z-50">
          <div className="alert bg-[#16171b] border border-[#ccff00]/40 text-white text-sm shadow-lg">
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </main>
  );
}

export default function WorkoutDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-10">
          <div className="flex items-center gap-3 text-sm text-zinc-400">
            <span className="loading loading-spinner loading-sm text-[#ccff00]" />
            <span>Loading workout details…</span>
          </div>
        </main>
      }
    >
      <WorkoutDetailContent />
    </Suspense>
  );
}
