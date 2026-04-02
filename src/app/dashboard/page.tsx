'use client';

import { useState, useEffect } from 'react';
import { MODELS } from '@/lib/models';
import { getPostsByStatus } from '@/lib/storage';
import type { Post } from '@/types';
import Link from 'next/link';

export default function DashboardPage() {
  const [pending, setPending] = useState<Post[]>([]);
  const [scheduled, setScheduled] = useState<Post[]>([]);
  const [publishedCount, setPublishedCount] = useState(0);

  useEffect(() => {
    setPending(getPostsByStatus('pending_approval'));
    setScheduled(getPostsByStatus('scheduled'));
    setPublishedCount(getPostsByStatus('published').length);
  }, []);

  return (
    <div className="min-h-screen bg-[#050508] text-white">
      <header className="border-b border-[#1A1A2E] px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-[0.15em]">LUMINA SNS Manager</h1>
          <p className="text-gray-500 text-xs">@lumina.model.agency</p>
        </div>
        <nav className="flex gap-4 text-sm">
          <Link href="/dashboard" className="text-[#00D4FF]">Dashboard</Link>
          <Link href="/calendar" className="text-gray-400 hover:text-white">Calendar</Link>
          <Link href="/approval" className="text-gray-400 hover:text-white">
            Approval
            {pending.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 bg-[#FF3366] text-white text-xs rounded-full">{pending.length}</span>
            )}
          </Link>
          <Link href="/analytics" className="text-gray-400 hover:text-white">Analytics</Link>
          <Link href="/reels" className="text-gray-400 hover:text-white">Reels</Link>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Models', value: MODELS.length, color: 'text-white' },
            { label: 'Pending Approval', value: pending.length, color: 'text-[#FFB800]' },
            { label: 'Scheduled', value: scheduled.length, color: 'text-[#00D4FF]' },
            { label: 'Published', value: publishedCount, color: 'text-[#00FF88]' },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#0A0A0F] border border-[#1A1A2E] rounded-lg p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wider">{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">Quick Actions</h2>
          <div className="flex gap-3">
            <Link href="/calendar" className="px-4 py-2 bg-[#0A0A0F] border border-[#1A1A2E] rounded-lg text-sm hover:border-[#00D4FF] transition-colors">
              + New Post
            </Link>
            <Link href="/reels" className="px-4 py-2 bg-[#0A0A0F] border border-[#1A1A2E] rounded-lg text-sm hover:border-[#00D4FF] transition-colors">
              + Create Reel
            </Link>
            <Link href="/approval" className="px-4 py-2 bg-[#0A0A0F] border border-[#1A1A2E] rounded-lg text-sm hover:border-[#00D4FF] transition-colors">
              Review Queue
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">Model Roster</h2>
          <div className="grid grid-cols-5 gap-3">
            {MODELS.map((model) => (
              <div key={model.id} className="bg-[#0A0A0F] border border-[#1A1A2E] rounded-lg p-3 hover:border-[#00D4FF] transition-colors cursor-pointer">
                <p className="font-bold text-sm">{model.name}</p>
                <p className="text-gray-500 text-xs mt-1">{model.category}</p>
                <p className="text-gray-600 text-xs mt-1 truncate">{model.vibe}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
