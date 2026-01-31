import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const ScreenshotView: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // The service expects the raw base64 string without the data:image/png;base64, prefix
        resolve(result.split(",")[1]);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleScreenshot = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Show preview immediately
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);

    setLoading(true);
    setReply("");
    setError("");

    try {
      const base64 = await fileToBase64(file);
      const aiReply = await gemini.getReplyFromScreenshot(base64);
      setReply(aiReply);
    } catch (err) {
      console.error(err);
      setError("Couldn’t read screenshot. Try another one.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 view-transition">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-serif italic">Screenshot Lens</h2>
        <p className="text-zinc-500 text-sm">Upload a chat. Let Frae read her mind.</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        {!preview ? (
          <label className="flex flex-col items-center justify-center w-full aspect-[4/5] border-2 border-dashed border-zinc-800 rounded-[2.5rem] bg-zinc-900/30 cursor-pointer hover:bg-zinc-900 transition-colors group relative overflow-hidden">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">📸</span>
              <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">Capture Chat</p>
              <p className="text-[10px] text-zinc-600 mt-2">Tap to select or snap</p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              accept="image/*" 
              capture="environment"
              onChange={handleScreenshot}
            />
          </label>
        ) : (
          <div className="w-full space-y-6 animate-in fade-in duration-500">
            <div className="relative aspect-[9/16] max-h-[40vh] mx-auto overflow-hidden rounded-[2rem] border-4 border-zinc-900 shadow-2xl">
              <img src={preview} className="w-full h-full object-cover" alt="Chat Preview" />
              <button 
                onClick={() => { setPreview(null); setReply(""); setError(""); }}
                className="absolute top-4 right-4 bg-zinc-950/80 backdrop-blur-md w-10 h-10 flex items-center justify-center rounded-full text-white border border-zinc-800"
              >
                ✕
              </button>
            </div>

            <div className="min-h-[100px] flex flex-col items-center justify-center">
              {loading && (
                <div className="text-center space-y-3">
                  <div className="w-8 h-8 border-2 border-zinc-100 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-zinc-500 text-sm font-serif italic animate-pulse">Analyzing screenshot…</p>
                </div>
              )}

              {reply && (
                <div className="w-full bg-zinc-900 border border-zinc-800 p-8 rounded-3xl space-y-4 animate-in slide-in-from-bottom-4 duration-500 shadow-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">The Frae Response</span>
                    <button 
                       onClick={() => {
                         navigator.clipboard.writeText(reply);
                         const btn = document.getElementById('copy-status');
                         if (btn) btn.innerText = 'Copied';
                         setTimeout(() => { if (btn) btn.innerText = 'Copy'; }, 2000);
                       }}
                       className="text-[10px] text-zinc-400 font-bold uppercase underline"
                       id="copy-status"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-2xl font-medium text-zinc-100 italic leading-snug text-center">"{reply}"</p>
                </div>
              )}

              {error && (
                <div className="bg-red-950/20 border border-red-900/50 p-4 rounded-2xl w-full text-center">
                  <p className="text-red-500 text-xs font-bold uppercase tracking-widest">{error}</p>
                </div>
              )}
            </div>

            {!loading && (
              <label className="block w-full text-center">
                <span className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-zinc-400 transition-colors">Try another screenshot</span>
                <input 
                  type="file" 
                  className="hidden" 
                  accept="image/*" 
                  capture="environment"
                  onChange={handleScreenshot}
                />
              </label>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScreenshotView;