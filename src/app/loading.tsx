import React from "react";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#070b11] flex flex-col items-center justify-center font-mono text-xs text-[#94a3b8] p-6 antialiased">
      <div className="relative flex flex-col items-center gap-6 max-w-sm w-full text-center">
        
        {/* Futuristic Glowing Spinner */}
        <div className="relative w-12 h-12">
          {/* Outer glowing track */}
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/10"></div>
          {/* Spinning accelerator arc */}
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-400 animate-spin shadow-[0_0_15px_rgba(34,211,238,0.2)]"></div>
          {/* Inner pulsating core */}
          <div className="absolute inset-3 rounded-full bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/20 animate-pulse"></div>
        </div>

        {/* Streaming Status Telemetry Meta */}
        <div className="space-y-1.5 w-full">
          <div className="text-white font-bold tracking-wide">
            Streaming Server Components...
          </div>
          <div className="text-[10px] text-slate-500 flex items-center justify-center gap-2">
            <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span>FETCH_RSC_BOUNDARIES // HANDSHAKE_SANDBOX</span>
          </div>
        </div>

        {/* Minimal layout skeletal mockup bars to prevent Cumulative Layout Shifts */}
        <div className="w-full space-y-2 mt-4 opacity-40">
          <div className="h-4 bg-[#0c0f17] border border-[#1e2738] rounded-xl w-3/4 mx-auto animate-pulse"></div>
          <div className="h-3 bg-[#0c0f17] border border-[#1e2738] rounded-xl w-1/2 mx-auto animate-pulse"></div>
        </div>

      </div>
    </div>
  );
}