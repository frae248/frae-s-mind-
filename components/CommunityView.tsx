
import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  limit,
  Timestamp,
  updateDoc,
  doc,
  increment
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { RizzPost } from '../types';

const CommunityView: React.FC = () => {
  const [posts, setPosts] = useState<RizzPost[]>([]);
  const [newPost, setNewPost] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "rizz_posts"), orderBy("timestamp", "desc"), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any;
      setPosts(postsData);
    });

    return () => unsubscribe();
  }, []);

  const handlePost = async () => {
    if (!newPost.trim() || isPosting) return;
    setIsPosting(true);
    try {
      await addDoc(collection(db, "rizz_posts"), {
        author: auth.currentUser?.email?.split('@')[0] || 'Unknown',
        content: newPost,
        likes: 0,
        timestamp: Date.now()
      });
      setNewPost('');
    } catch (err) {
      console.error("Post failed", err);
    } finally {
      setIsPosting(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const postRef = doc(db, "rizz_posts", postId);
      await updateDoc(postRef, {
        likes: increment(1)
      });
    } catch (err) {
      console.error("Like failed", err);
    }
  };

  return (
    <div className="space-y-8 pb-24">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-serif">Community Vibe</h2>
        <p className="text-zinc-600 text-xs uppercase tracking-widest font-bold">The Collective Mind</p>
      </div>

      <div className="bg-zinc-900/50 rounded-3xl p-5 border border-zinc-800 shadow-xl">
        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="What's the move today?"
          className="w-full bg-transparent border-none text-zinc-100 placeholder-zinc-700 resize-none focus:outline-none text-sm h-24 font-medium"
        />
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-zinc-800">
          <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Keep it elite</span>
          <button 
            onClick={handlePost}
            disabled={!newPost.trim() || isPosting}
            className="bg-zinc-100 text-zinc-950 px-6 py-2 rounded-xl text-xs font-bold active:scale-95 transition-all disabled:opacity-50"
          >
            {isPosting ? 'Sending...' : 'Post'}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {posts.length === 0 && <p className="text-center text-zinc-700 py-10 font-serif italic">Silence in the mind...</p>}
        {posts.map(post => (
          <div key={post.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-[2rem] space-y-4 animate-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-black text-zinc-500 shadow-inner">
                {post.author[0].toUpperCase()}
              </div>
              <div>
                <span className="block text-xs font-bold text-zinc-100 tracking-tight">{post.author}</span>
                <span className="block text-[8px] text-zinc-600 uppercase font-black tracking-tighter">
                  {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Verified Member
                </span>
              </div>
            </div>
            <p className="text-base text-zinc-300 leading-relaxed italic font-serif">"{post.content}"</p>
            <div className="flex items-center gap-6 pt-2">
              <button 
                onClick={() => handleLike(post.id)}
                className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-zinc-100 transition-colors group"
              >
                <span className="text-base group-active:scale-150 transition-transform">⚡</span> {post.likes}
              </button>
              <button className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest hover:text-zinc-100 transition-colors">Insights</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityView;
