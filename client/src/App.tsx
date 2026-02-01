import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Sparkles, Video, Wand2, Link2, CheckCircle2, XCircle } from 'lucide-react';

// Social Platform Icons as SVG components
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

interface SocialPlatform {
  id: string;
  name: string;
  icon: React.ReactNode;
  color: string;
  connected: boolean;
  username?: string;
}

function App() {
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'generate' | 'connect'>('generate');

  const [platforms, setPlatforms] = useState<SocialPlatform[]>([
    { id: 'tiktok', name: 'TikTok', icon: <TikTokIcon />, color: '#000000', connected: false },
    { id: 'instagram', name: 'Instagram', icon: <InstagramIcon />, color: '#E4405F', connected: false },
    { id: 'facebook', name: 'Facebook', icon: <FacebookIcon />, color: '#1877F2', connected: false },
  ]);

  const handleConnect = (platformId: string) => {
    setPlatforms(prev => prev.map(p =>
      p.id === platformId
        ? { ...p, connected: !p.connected, username: !p.connected ? '@viral_creator' : undefined }
        : p
    ));
  };

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, description }),
      });
      const data = await response.json();
      // Try to parse as JSON, fallback to raw text
      try {
        setResult(JSON.parse(data.analysis));
      } catch {
        setResult({ analysis: data.analysis });
      }
    } catch (error) {
      console.error("Error analyzing:", error);
      // Fallback mock
      setResult({
        score: 95,
        viralFactors: ["High Energy", "Unexpected Twist", "Relatable Content"],
        reactionStrategy: "Film yourself nodding in agreement, then suddenly looking shocked at the twist. Use text overlay: 'Wait for it...'",
        remixStrategy: "Use the audio but change the context to 'When your code finally works' vs 'When it breaks immediately after'."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30 font-sans">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[40%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
          <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-gradient">ViralAgent</span>
        </div>
        <div className="hidden md:flex gap-8 text-gray-400 font-medium">
          <button onClick={() => setActiveTab('generate')} className={`hover:text-white transition-colors ${activeTab === 'generate' ? 'text-white' : ''}`}>Generate</button>
          <button onClick={() => setActiveTab('connect')} className={`hover:text-white transition-colors ${activeTab === 'connect' ? 'text-white' : ''}`}>Connect</button>
        </div>
        <button className="px-4 py-2 rounded-xl border border-white/10 bg-transparent hover:bg-white/5 text-white font-medium transition-all">
          Login
        </button>
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-8 pb-24">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6">
              ✨ AI-Powered Viral Content Machine
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
              Cloning Viral Success <br />
              <span className="text-gradient">With Zero Effort</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Connect your socials. Our agent watches trends, finds viral hits, and generates
              pixel-perfect remixes and reaction scripts for you automatically.
            </p>
          </motion.div>
        </div>

        {/* Tab Content */}
        {activeTab === 'connect' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 justify-center">
              <Link2 className="text-accent" />
              Connect Your Platforms
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {platforms.map((platform) => (
                <motion.div
                  key={platform.id}
                  whileHover={{ scale: 1.02 }}
                  className={`glass-panel p-6 cursor-pointer transition-all duration-300 ${platform.connected ? 'border-green-500/50' : 'border-glass-border'}`}
                  onClick={() => handleConnect(platform.id)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl" style={{ background: `${platform.color}20` }}>
                      <div style={{ color: platform.color }}>{platform.icon}</div>
                    </div>
                    {platform.connected ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <XCircle className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{platform.name}</h3>
                  {platform.connected ? (
                    <p className="text-green-400 text-sm">{platform.username}</p>
                  ) : (
                    <p className="text-gray-500 text-sm">Click to connect</p>
                  )}
                </motion.div>
              ))}
            </div>
            <p className="text-center text-gray-500 text-sm mt-6">
              * This is a demo. Real OAuth integration requires API keys from each platform.
            </p>
          </motion.div>
        )}

        {activeTab === 'generate' && (
          <>
            {/* Input Section */}
            <div className="glass-panel p-8 md:p-10 max-w-3xl mx-auto relative overflow-hidden mb-12">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Wand2 className="text-secondary" />
                Generate Content
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Social Media Link (TikTok, Reels, Shorts)</label>
                  <div className="relative">
                    <Video className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Paste a viral video link here..."
                      className="input-field pl-12"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Context / Description (Optional but Recommended)</label>
                  <input
                    type="text"
                    placeholder="E.g., 'Funny cat video where it falls off the couch'"
                    className="input-field"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="w-full glass-button flex items-center justify-center gap-2 mt-4"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing w/ Gemini...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate Remix Strategy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Results Section */}
            {result && (
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 gap-6">
                <div className="glass-panel p-8">
                  <h3 className="text-xl font-bold mb-4 text-primary flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_#8B5CF6]" />
                    Remix Concept
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {result.remixStrategy || result.analysis || "No remix strategy generated."}
                  </p>
                </div>
                <div className="glass-panel p-8">
                  <h3 className="text-xl font-bold mb-4 text-secondary flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_#EC4899]" />
                    Reaction Plan
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {result.reactionStrategy || "See left panel for details."}
                  </p>
                  <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/5">
                    <div className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Viral Score</div>
                    <div className="text-4xl font-black text-white">{result.score || "85"}/100</div>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
