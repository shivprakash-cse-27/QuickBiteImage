import React from 'react'
import './skeleton.css';

// SkeletonDashboard.jsx
const SkeletonDashboard = () => {
  return (
    <div className="w-screen min-h-screen bg-gray-50">

      {/* NAVBAR */}
      <div className="bg-white border-b border-gray-100 px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="sk w-7 h-7 rounded-md" />
          <div className="sk w-32 h-4 rounded" />
        </div>
        <div className="flex gap-7">
          <div className="sk w-10 h-3 rounded" />
          <div className="sk w-10 h-3 rounded" />
          <div className="sk w-12 h-3 rounded" />
        </div>
        <div className="flex gap-3 items-center">
          <div className="sk w-18 h-8 rounded-full" />
          <div className="sk w-20 h-8 rounded-full" />
          <div className="sk w-9 h-9 rounded-full" />
        </div>
      </div>

      {/* HERO BANNER */}
      <div className="relative w-full h-56 overflow-hidden mb-8">
        <div className="sk w-full h-full" />
        {/* Frosted text card */}
        <div className="absolute top-6 left-6 bg-white/85 rounded-xl p-5 w-72 flex flex-col gap-2.5">
          {[90, 100, 95, 80, 70].map((w, i) => (
            <div key={i} className="sk h-3 rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
        {/* Corgi image placeholder */}
        <div className="absolute top-3 right-3 bottom-3 w-72 rounded-xl overflow-hidden">
          <div className="sk w-full h-full" />
        </div>
      </div>

      {/* Section label */}
      <div className="px-6 mb-5">
        <div className="sk w-36 h-5 rounded" />
      </div>

      {/* MASONRY GRID */}
      <div className="px-6 pb-10 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {[195, 308, 308, 240, 200, 220].map((h, i) => (
          <div key={i} className="break-inside-avoid rounded-xl overflow-hidden bg-white border border-gray-100">
            <div className="sk w-full" style={{ height: h }} />
            {i === 2 && (
              <div className="px-3 py-2.5 flex items-center justify-between border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="sk w-7 h-7 rounded-full" />
                  <div className="sk w-10 h-3 rounded" />
                </div>
                <div className="sk w-24 h-7 rounded-md" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkeletonDashboard
