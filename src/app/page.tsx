"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

const API_KEY = "sk-48987c1a1dc246ecb1b52a01647e8b16";
const API_URL = "https://api.deepseek.com/v1";

const model = createDeepSeek({ apiKey: API_KEY, baseURL: API_URL })("deepseek-chat");

export default function NFTCollectionPage() {
  const [formData, setFormData] = useState({
    collectionName: "",
    theme: "",
    totalSupply: "",
    blockchain: "",
    rarityTiers: "",
    utility: "",
    audience: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");

    try {
      const { text } = await generateText({
        model,
        prompt: `You are an expert NFT strategist and copywriter. Generate a comprehensive NFT collection description for:

- Collection Name: ${formData.collectionName || "Not specified"}
- Theme/Vision: ${formData.theme || "Not specified"}
- Total Supply: ${formData.totalSupply || "Not specified"}
- Blockchain: ${formData.blockchain || "Ethereum"}
- Rarity Tiers: ${formData.rarityTiers || "Common, Rare, Epic, Legendary"}
- Utility Features: ${formData.utility || "Not specified"}
- Target Audience: ${formData.audience || "Crypto enthusiasts, collectors"}

Generate a detailed output with:
1. **Collection Overview** - A compelling 2-3 sentence intro
2. **Vision & Mission** - The story behind the collection
3. **Key Features** - Utility, rarity breakdown, and special attributes
4. **Rarity Tiers Description** - What makes each tier unique
5. **Roadmap** - Community milestones and future plans
6. **Marketing Copy** - A short "elevator pitch" for the collection
7. **Hashtag Suggestions** - 5-8 relevant hashtags

Format everything in clean Markdown. Be creative and detailed.`,
      });
      setOutput(text);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 text-white">
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
            🎨 NFT Collection Generator
          </h1>
          <p className="text-slate-400">Craft compelling descriptions for your NFT collection</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-purple-300">Collection Details</h2>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Collection Name</label>
              <input
                name="collectionName"
                value={formData.collectionName}
                onChange={handleChange}
                placeholder="e.g. Cosmic Punks"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Theme / Vision</label>
              <input
                name="theme"
                value={formData.theme}
                onChange={handleChange}
                placeholder="e.g. Intergalactic explorers with unique traits"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Total Supply</label>
                <input
                  name="totalSupply"
                  value={formData.totalSupply}
                  onChange={handleChange}
                  placeholder="e.g. 10,000"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Blockchain</label>
                <select
                  name="blockchain"
                  value={formData.blockchain}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Ethereum">Ethereum</option>
                  <option value="Solana">Solana</option>
                  <option value="Polygon">Polygon</option>
                  <option value="Base">Base</option>
                  <option value="Avalanche">Avalanche</option>
                  <option value="Arbitrum">Arbitrum</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Rarity Tiers</label>
              <input
                name="rarityTiers"
                value={formData.rarityTiers}
                onChange={handleChange}
                placeholder="e.g. Common, Rare, Epic, Legendary"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Utility Features</label>
              <textarea
                name="utility"
                value={formData.utility}
                onChange={handleChange}
                rows={2}
                placeholder="e.g. Staking rewards, governance voting, exclusive merch"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">Target Audience</label>
              <input
                name="audience"
                value={formData.audience}
                onChange={handleChange}
                placeholder="e.g. DeFi users, gamers, art collectors"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating... ✨" : "Generate Collection Description 🚀"}
            </button>

            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</p>
            )}
          </form>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">Generated Output</h2>
              {output && (
                <button
                  onClick={handleCopy}
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  📋 Copy
                </button>
              )}
            </div>

            {output ? (
              <div className="flex-1 overflow-auto">
                <div className="prose prose-invert prose-sm max-w-none text-slate-200 whitespace-pre-wrap">
                  {output}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-slate-500">
                <p className="text-center">Your generated NFT collection description will appear here...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
