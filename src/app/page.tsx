"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/utils/supabase-client"; 
import { 
  Laptop, RefreshCw, Flame, CheckCircle, Clock, Code, 
  Sparkles, Layers, Zap, BookOpen, Terminal, Plus, 
  Trash2, Folder, ChevronRight, Search
} from "lucide-react";

export default function Page() {
  const [view, setView] = useState("preview");
  const [search, setSearch] = useState("");
  const [latency, setLatency] = useState(0.8);
  const [titleInput, setTitleInput] = useState("");
  const [progressInput, setProgressInput] = useState(50);
  const [activeIcon, setActiveIcon] = useState("Code");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data: courses, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (!error && courses) setData(courses);
    setLoading(false);
  };

  const runRefresh = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, latency * 1000));
    await fetchData();
  };

  const addNewCourse = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // This log will appear in the Browser Console (F12 -> Console)
  console.log("Button clicked! Form submission started.");

  if (!titleInput.trim()) {
    console.log("Title is empty.");
    return;
  }

  const { data: inserted, error } = await supabase
    .from("courses")
    .insert([{ title: titleInput, progress: progressInput, icon_name: activeIcon }])
    .select();

  if (error) {
    console.error("Supabase Error:", error); // Check this if it fails!
  } else {
    console.log("Success:", inserted);
    setData([inserted[0], ...data]);
    setTitleInput("");
    runRefresh();
  }
};

  const removeCourse = async (id: string) => {
    const { error } = await supabase.from("courses").delete().eq("id", id);
    if (!error) {
      setData(data.filter((x) => x.id !== id));
    }
  };

  const matches = data.filter((x) => 
    x.title.toLowerCase().includes(search.toLowerCase())
  );

  const renderItemIcon = (name: string) => {
    const icons: Record<string, React.ReactNode> = {
      Code: <Code className="w-4 h-4" />,
      Sparkles: <Sparkles className="w-4 h-4" />,
      Layers: <Layers className="w-4 h-4" />,
      Zap: <Zap className="w-4 h-4" />,
      BookOpen: <BookOpen className="w-4 h-4" />,
      Terminal: <Terminal className="w-4 h-4" />
    };
    return icons[name] || <Terminal className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-[#070b11] text-[#94a3b8] p-4 md:p-8 antialiased">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#1e2738] pb-6 mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-cyan-400 to-indigo-600 p-2 rounded-xl">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <h1 className="text-md font-bold text-white">Next.js & Supabase Sandbox</h1>
            <span className="bg-[#0c1524] text-cyan-400 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/20">v2.0</span>
          </div>
        </div>
        
        <div className="flex items-center bg-[#0c101a] border border-[#1e2738] rounded-xl p-1 w-full sm:w-auto text-xs font-mono">
          <button onClick={() => setView("preview")} type="button" className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${view === "preview" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-slate-500 hover:text-slate-300"}`}>
            <Code className="w-3.5 h-3.5" /> Live Preview
          </button>
          <button onClick={() => setView("explorer")} type="button" className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg transition-all cursor-pointer font-bold ${view === "explorer" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-slate-500 hover:text-slate-300"}`}>
            <Terminal className="w-3.5 h-3.5" /> File Explorer
          </button>
        </div>
      </header>

      {view === "preview" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 space-y-6 lg:border-r lg:border-[#1e2738] lg:pr-8">
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Simulator Engines</h2>
              <p className="text-[11px] text-slate-500 mt-1">Configure artificial network conditions to test streaming Server Components and local database insertions.</p>

              <div className="space-y-2 mt-5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300">RSC Latency</span>
                  <span className="text-cyan-400 font-bold">{latency.toFixed(1)}s</span>
                </div>
                <input type="range" min="0.1" max="4.0" step="0.1" value={latency} onChange={(e) => setLatency(parseFloat(e.target.value))} className="w-full h-1 bg-[#161f30] rounded-lg appearance-none cursor-pointer accent-cyan-400" />
              </div>

              <div className="flex justify-between items-center bg-[#0c0f17] border border-[#1e2738] p-3 rounded-xl mt-5">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Database Handshake</span>
                <span className="bg-indigo-950/40 text-indigo-400 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border border-indigo-500/20">SUPABASE</span>
              </div>
            </div>

            <hr className="border-[#1e2738]/60" />

            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Mock Row Insertion</h2>
              <form onSubmit={addNewCourse} className="space-y-4 mt-5">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-slate-400 uppercase">Course Title</label>
                  <input type="text" required placeholder="e.g. Docker Container Orchestration" value={titleInput} onChange={(e) => setTitleInput(e.target.value)} className="w-full bg-[#0c0f17] border border-[#1e2738] text-slate-200 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-cyan-500/40" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-[10px] text-slate-400 uppercase">Progress Rating</span>
                    <span className="text-cyan-400 font-bold">{progressInput}%</span>
                  </div>
                  <input type="range" min="0" max="100" value={progressInput} onChange={(e) => setProgressInput(parseInt(e.target.value))} className="w-full h-1 bg-[#161f30] rounded-lg appearance-none cursor-pointer accent-cyan-400" />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-mono text-slate-400 uppercase">Icon Element</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Code", "Sparkles", "Layers", "Zap", "BookOpen", "Terminal"].map((iconName) => (
                      <button key={iconName} type="button" onClick={() => setActiveIcon(iconName)} className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs gap-1.5 transition-all cursor-pointer ${activeIcon === iconName ? "bg-cyan-500/10 border-cyan-400/50 text-cyan-400" : "bg-[#07090e] border-[#1e2738] text-slate-500"}`}>
                        {renderItemIcon(iconName)}
                        <span className="text-[9px] font-mono">{iconName}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="relative z-50 w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white text-[11px] font-bold uppercase shadow-lg flex items-center justify-center gap-1.5 cursor-pointer hover:brightness-110 transition-all">
                    <Plus className="w-3.5 h-3.5" /> Insert SQL Course Row
                </button>
              </form>
            </div>
          </aside>

          <main className="lg:col-span-8 space-y-6">
            {/* Welcome Section */}
            <div className="bg-[#0c0f17] border border-[#1e2738] rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white">Welcome back, Aadesh</h2>
              <p className="text-xs text-slate-500 mt-1">Manage your active database entries below.</p>
            </div>

            <div className="flex items-center justify-between bg-[#0c0f17] border border-[#1e2738] rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="bg-[#07090e] border border-[#1e2738] p-2 rounded-xl text-cyan-400">
                  <Laptop className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">Supabase Connection Active</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">Database sync established.</p>
                </div>
              </div>
              
                <button onClick={runRefresh} disabled={loading} type="button" className="flex items-center gap-1.5 bg-[#07090e] hover:bg-[#121622] ... z-10 relative cursor-pointer">                <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
                REFETCH DB
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {matches.map((item) => (
                <div key={item.id} className="bg-[#0c0f17] border border-[#1e2738] rounded-2xl p-4 flex flex-col justify-between min-h-[150px] group relative">
                  <div className="flex justify-between items-start">
                    <div className="bg-[#07090e] border border-[#1e2738] p-2 rounded-xl text-cyan-400">
                      {renderItemIcon(item.icon_name)}
                    </div>
                    <button onClick={() => removeCourse(item.id)} type="button" className="text-slate-600 hover:text-rose-400 relative z-10 cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 truncate">{item.title}</h4>
                    <span className="text-[9px] font-mono text-slate-500 uppercase mt-0.5">ID: {item.id.slice(0, 8)}</span>
                    <div className="w-full h-1 bg-[#07090e] mt-2 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
     ) : (
  <div className="space-y-2 p-6">
    {data.map((item) => (
      <div key={item.id} className="flex items-center gap-3 p-3 border border-[#1e2738] rounded-lg text-slate-300 font-mono text-xs">
        <Folder className="w-4 h-4 text-cyan-500" />
        <span>{item.title}</span>
        <span className="ml-auto text-slate-600">{item.id.slice(0, 8)}</span>
      </div>
    ))}
  </div>
    )}
    </div>
  );
}
