'use client';

import React, { useState } from 'react';
import { NEWS_STORIES, NewsItem } from '@/lib/data';

interface NewsViewProps {
  onSelectNews: (news: NewsItem) => void;
  onNavigate: (path: string) => void;
}

export default function NewsView({ onSelectNews, onNavigate }: NewsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', 'Policy Dossier', 'Field Milestone', 'Solidarity Action'];

  const filteredNews = NEWS_STORIES.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* Editorial Header */}
      <section className="w-full bg-surface-crisp py-12 px-6 lg:px-12 border-b border-muted-border">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-2 font-label-sm text-label-sm text-secondary uppercase tracking-widest font-semibold">
            <button
              onClick={() => onNavigate('home')}
              className="hover:underline text-on-surface-variant cursor-pointer"
              type="button"
            >
              Home
            </button>
            <span className="text-outline-variant">/</span>
            <span className="text-primary font-bold">News & Dispatches</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                News & Human Rights Briefs
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-1">
                Verified ground dispatches, official international submissions, and updates from our
                34 provincial networks.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-72">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  placeholder="Search briefings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 border border-muted-border"
                />
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 pt-4 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full font-label-sm text-label-sm whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-on-primary font-bold'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container border border-muted-border'
                }`}
              >
                {cat === 'all' ? 'All Dispatches' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dispatches List */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredNews.map((story) => (
            <article
              key={story.id}
              className="bg-surface-crisp rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-muted-border group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-[11px] font-bold">
                    {story.category}
                  </span>
                  <span className="font-body-sm text-[12px] text-outline">{story.readTime}</span>
                </div>
                <time className="block font-label-sm text-[12px] text-secondary font-semibold">
                  {story.date}
                </time>
                <h2
                  onClick={() => onSelectNews(story)}
                  className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors cursor-pointer font-bold leading-snug"
                >
                  {story.title}
                </h2>
                <p className="font-body-sm text-on-surface-variant text-[13px] leading-relaxed">
                  {story.summary}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-muted-border/60">
                <button
                  onClick={() => onSelectNews(story)}
                  className="text-secondary hover:text-primary font-label-sm text-label-sm font-bold flex items-center gap-1.5 cursor-pointer"
                  type="button"
                >
                  <span>Read Complete Dossier</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
