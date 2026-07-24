import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white px-8">
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Ghost 404 */}
      <span
        className="absolute select-none pointer-events-none text-gray-100 font-serif font-bold"
        style={{
          fontSize: "clamp(180px, 35vw, 320px)",
          lineHeight: 1,
          letterSpacing: "-0.05em",
        }}
        aria-hidden="true"
      >
        404
      </span>

      {/* Content */}
      <div className="relative z-10 text-center max-w-md">
        <div className="flex items-center justify-center gap-2 mb-6 text-gray-400 text-xs tracking-widest uppercase font-mono">
          <span className="w-7 h-px bg-gray-300" />
          Error 404
          <span className="w-7 h-px bg-gray-300" />
        </div>

        <h1 className="font-serif text-4xl font-bold text-gray-900 leading-tight mb-3">
          This page has
          <br />
          <em className="italic text-gray-400">gone missing.</em>
        </h1>

        <p className="font-mono text-sm text-gray-500 leading-relaxed mb-8">
          We looked everywhere — under the
          <br />
          components, behind the routes — nothing.
        </p>

        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gray-900 text-white rounded-lg px-5 py-2.5 font-mono text-xs tracking-wide hover:opacity-75 transition-opacity"
          >
            ← go home
          </Link>

          <button className="inline-flex items-center gap-2 border border-gray-300 text-gray-500 rounded-lg px-5 py-2.5 font-mono text-xs tracking-wide hover:bg-gray-50 hover:text-gray-900 transition-colors">
            report broken link
          </button>
        </div>

        <p className="mt-6 font-mono text-xs text-gray-400">
          The requested page could not be found.
        </p>
      </div>
    </div>
  );
};

export default NotFound;