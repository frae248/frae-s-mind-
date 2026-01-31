
import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  User
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { View } from './types';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ChatView from './components/ChatView';
import ScreenshotView from './components/ScreenshotView';
import RizzView from './components/RizzView';
import CommunityView from './components/CommunityView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.CHAT);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAuth = async (type: 'login' | 'signup') => {
    setError('');
    try {
      if (type === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSignOut = () => signOut(auth);

  if (loading) return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-500 font-serif italic">Loading Frae's Mind...</div>;

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 p-6">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-serif mb-2 text-zinc-100 italic">Frae’s Mind</h1>
          <p className="text-zinc-500 text-sm uppercase tracking-widest">Master the Conversation</p>
        </div>
        <div className="w-full max-w-sm space-y-4">
          <div className="space-y-2">
            <input 
              type="email" 
              placeholder="Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all"
            />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 transition-all"
            />
          </div>
          {error && <p className="text-red-500 text-xs text-center px-2">{error}</p>}
          <div className="flex flex-col gap-3 pt-2">
            <button 
              onClick={() => handleAuth('login')}
              className="w-full bg-zinc-100 text-zinc-950 font-bold py-4 rounded-2xl active:scale-95 transition-transform"
            >
              Sign In
            </button>
            <button 
              onClick={() => handleAuth('signup')}
              className="w-full bg-transparent text-zinc-400 font-medium py-2 rounded-2xl text-sm"
            >
              Create an account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-zinc-900">
      <Header onViewChange={setActiveView} onSignOut={handleSignOut} />
      
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 pt-4">
        {renderView()}
      </main>

      <BottomNav activeView={activeView} onViewChange={setActiveView} />
    </div>
  );

  function renderView() {
    switch (activeView) {
      case View.CHAT: return <ChatView />;
      case View.SCREENSHOT: return <ScreenshotView />;
      case View.RIZZ: return <RizzView />;
      case View.COMMUNITY: return <CommunityView />;
      default: return <ChatView />;
    }
  }
};

export default App;
