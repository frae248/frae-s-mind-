
import React, { useState, useEffect } from 'react';
import { gemini } from '../services/geminiService';

const RizzView: React.FC = () => {
  const [dailyRizz, setDailyRizz] = useState<string>('');
  const [randomRizz, setRandomRizz] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchDaily = async () => {
      const res = await gemini.getDailyRizz();
      setDailyRizz(res);
    };
    fetchDaily();
  }, []);

  const generateRandom = async () => {
    setIsLoading(true);
    try {
      // Fixed: Property 'getChatReply' does not exist on type 'GeminiService'.
      // Corrected to 'getAIReply' with the correct argument order: (message, history).
      const res = await gemini.getAIReply("Give me a random punchy rizz line for my inbox. One line only.", []);
      setRandomRizz(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <section className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 p-8 rounded-[2rem] text-center space-y-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">Rizz of the Day</span>
        <h2 className="text-3xl font-serif italic leading-tight text-zinc-100">
          {dailyRizz || "Loading today's vibe..."}
        </h2>
        <div className="pt-4 flex justify-center gap-4">
           <button onClick={() => navigator.clipboard.writeText(dailyRizz)} className="text-xs font-bold text-zinc-600 hover:text-zinc-100 transition-colors uppercase tracking-widest">Share</button>
        </div>
      </section>

      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-serif">Inbox Injection</h3>
          <p className="text-zinc-500 text-xs">Need a spark? Get a random line for the DMs.</p>
        </div>

        {randomRizz && (
          <div className="bg-zinc-100 text-zinc-950 p-6 rounded-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
             <p className="text-xl font-bold italic leading-tight">"{randomRizz}"</p>
             <button 
              onClick={() => navigator.clipboard.writeText(randomRizz)}
              className="mt-4 text-[10px] font-bold uppercase tracking-widest underline"
             >
               Copy Injection
             </button>
          </div>
        )}

        <button 
          onClick={generateRandom}
          disabled={isLoading}
          className="w-full border-2 border-zinc-800 bg-zinc-900/50 py-5 rounded-3xl text-zinc-100 font-bold active:bg-zinc-800 active:scale-[0.98] transition-all disabled:opacity-50"
        >
          {isLoading ? 'Injecting...' : 'Roll Random Rizz'}
        </button>
      </div>

      <div className="pt-4 border-t border-zinc-900">
        <h4 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-4">Frae's Principles</h4>
        <div className="grid grid-cols-2 gap-3">
          {["Stay Detached", "Lead with Value", "Quiet Confidence", "Never Chase"].map(rule => (
            <div key={rule} className="bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/50 text-[10px] font-medium text-zinc-500 uppercase tracking-tight">
              {rule}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RizzView;
