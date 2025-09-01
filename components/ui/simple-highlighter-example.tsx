"use client";

import React from "react";
import { HighlightGroup, HighlighterItem, Particles } from "./highlighter";

export const SimpleHighlighterExample: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <HighlightGroup className="w-full h-full">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section with Highlighter */}
          <HighlighterItem className="rounded-3xl p-8">
            <div className="relative z-20 h-full overflow-hidden rounded-3xl border border-slate-200/20 bg-white/10 backdrop-blur-sm dark:border-slate-800 dark:bg-black/20">
              <Particles
                className="absolute inset-0 -z-10 opacity-20 transition-opacity duration-1000 ease-in-out hover:opacity-100"
                quantity={150}
                color={"#8b5cf6"}
                vy={-0.1}
              />
              <div className="relative z-30 text-center py-16">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                  Interactive
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                    Background
                  </span>
                </h1>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                  Move your mouse around to see the magical highlighter effect in action!
                </p>
              </div>
            </div>
          </HighlighterItem>

          {/* Content Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <HighlighterItem className="rounded-2xl p-6">
              <div className="relative z-20 h-full overflow-hidden rounded-2xl border border-slate-200/20 bg-white/10 backdrop-blur-sm dark:border-slate-800 dark:bg-black/20">
                <Particles
                  className="absolute inset-0 -z-10 opacity-10 transition-opacity duration-1000 ease-in-out hover:opacity-100"
                  quantity={80}
                  color={"#06b6d4"}
                  vy={0.1}
                />
                <div className="relative z-30">
                  <h3 className="text-2xl font-bold text-white mb-4">Card 1</h3>
                  <p className="text-slate-300">
                    This card has its own particle system and highlighter effect.
                  </p>
                </div>
              </div>
            </HighlighterItem>

            <HighlighterItem className="rounded-2xl p-6">
              <div className="relative z-20 h-full overflow-hidden rounded-2xl border border-slate-200/20 bg-white/10 backdrop-blur-sm dark:border-slate-800 dark:bg-black/20">
                <Particles
                  className="absolute inset-0 -z-10 opacity-10 transition-opacity duration-1000 ease-in-out hover:opacity-100"
                  quantity={80}
                  color={"#10b981"}
                  vy={-0.1}
                />
                <div className="relative z-30">
                  <h3 className="text-2xl font-bold text-white mb-4">Card 2</h3>
                  <p className="text-slate-300">
                    Each card can have different particle colors and behaviors.
                  </p>
                </div>
              </div>
            </HighlighterItem>
          </div>

          {/* Interactive Section */}
          <HighlighterItem className="rounded-3xl p-8">
            <div className="relative z-20 h-full overflow-hidden rounded-3xl border border-slate-200/20 bg-white/10 backdrop-blur-sm dark:border-slate-800 dark:bg-black/20">
              <Particles
                className="absolute inset-0 -z-10 opacity-15 transition-opacity duration-1000 ease-in-out hover:opacity-100"
                quantity={200}
                color={"#f59e0b"}
                vy={0.05}
              />
              <div className="relative z-30 text-center py-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Hover & Interact
                </h2>
                <p className="text-lg text-slate-300 mb-8">
                  The particles become more visible on hover, creating an engaging interactive experience.
                </p>
                <div className="flex justify-center space-x-4">
                  <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
                    Button 1
                  </button>
                  <button className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors">
                    Button 2
                  </button>
                </div>
              </div>
            </div>
          </HighlighterItem>
        </div>
      </HighlightGroup>
    </div>
  );
};

