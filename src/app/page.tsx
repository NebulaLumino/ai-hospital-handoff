"use client";
import { useState } from "react";

export default function HospitalHandoffPage() {
  const [form, setForm] = useState({
    patientName: "", mrn: "", room: "", nurseName: "", doctorName: "",
    situation: "", background: "", assessment: "", recommendation: "",
    criticalValues: "", activeIssues: "", handoffType: "Standard SBAR",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.situation.trim() && !form.patientName.trim()) return;
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-pink-600 flex items-center justify-center text-xl">📡</div>
            <h1 className="text-3xl font-bold text-white">AI Hospital Handoff & SBAR Generator</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Generate structured SBAR handoffs, I-PASS reports, critical value communications, and nurse-to-physician call templates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Patient Name</label>
                <input name="patientName" value={form.patientName} onChange={handleChange} placeholder="[Name]" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">MRN</label>
                <input name="mrn" value={form.mrn} onChange={handleChange} placeholder="[MRN]" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Room/Bed</label>
                <input name="room" value={form.room} onChange={handleChange} placeholder="e.g., 412B" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Primary Nurse</label>
                <input name="nurseName" value={form.nurseName} onChange={handleChange} placeholder="[Nurse Name]" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Attending/Provider</label>
                <input name="doctorName" value={form.doctorName} onChange={handleChange} placeholder="[MD/DO/NP]" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Handoff Type</label>
              <select name="handoffType" value={form.handoffType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500">
                {["Standard SBAR", "I-PASS", "Nurse-to-Nurse", "Physician-to-Physician", "ED to Floor", "OR to ICU", "ICU Transfer"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">SITUATION *</label>
              <textarea name="situation" value={form.situation} onChange={handleChange} placeholder="Why are you calling? What is happening RIGHT NOW?" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">BACKGROUND</label>
              <textarea name="background" value={form.background} onChange={handleChange} placeholder="What is the relevant clinical context?" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">ASSESSMENT</label>
              <textarea name="assessment" value={form.assessment} onChange={handleChange} placeholder="What do you think is happening / the clinical impression?" rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">RECOMMENDATION</label>
              <textarea name="recommendation" value={form.recommendation} onChange={handleChange} placeholder="What do you need / what action is needed?" rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Critical Values / Acute Issues</label>
              <textarea name="criticalValues" value={form.criticalValues} onChange={handleChange} placeholder="e.g., K+ 6.2, BP 78/45, SpO2 84%..." rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-pink-300 uppercase tracking-wider mb-1.5">Active Problems / Ongoing Issues</label>
              <textarea name="activeIssues" value={form.activeIssues} onChange={handleChange} placeholder="e.g., DKA protocol, Pressors, Respiratory failure, pending cultures..." rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none" />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-500 hover:to-pink-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-pink-900/40 text-sm">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Generating Handoff...
                </span>
              ) : "Generate SBAR Handoff"}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
          </form>

          <div>
            {result ? (
              <div className="bg-gray-900 border border-pink-700/50 rounded-2xl overflow-hidden shadow-xl shadow-pink-900/10">
                <div className="bg-pink-900/40 px-5 py-3 border-b border-pink-700/30 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                  <span className="text-pink-200 text-xs font-semibold uppercase tracking-wider">Handoff Report</span>
                </div>
                <div className="p-5 text-sm text-gray-200 whitespace-pre-wrap leading-relaxed font-mono overflow-y-auto max-h-[600px]">
                  {result}
                </div>
              </div>
            ) : (
              <div className="bg-gray-900/60 border-2 border-dashed border-gray-700 rounded-2xl h-96 flex flex-col items-center justify-center gap-3 text-gray-500">
                <div className="text-4xl">📡</div>
                <p className="text-sm">Your handoff report will appear here</p>
                <p className="text-xs">Enter patient info and SBAR details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
