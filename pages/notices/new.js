import React from 'react';
import { useRouter } from 'next/router';
import NoticeForm from '@/components/NoticeForm';
import Link from 'next/link';

export default function NewNotice() {
  const router = useRouter();

  const handleSubmit = async (noticeData) => {
    const res = await fetch('/api/notices', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noticeData),
    });

    const data = await res.json();
    if (res.ok) {
      router.push('/?success=created');
    } else {
      throw new Error(data.error || 'Failed to create notice.');
    }
  };

  return (
    <div className="min-h-screen bg-board-pattern py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 items-start">


        <div className="w-full lg:w-1/3 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 shrink-0 lg:sticky lg:top-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 rounded-lg bg-teal-50 text-teal-600">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <h2 className="text-xl font-bold text-slate-800 font-display">Guidelines</h2>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Please follow these standards when publishing new notices to ensure maximum readability and organization across the board:
          </p>

          <hr className="border-slate-100" />

          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 font-display">1</div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                <strong>Exam Notices</strong>: Place date schedules and halls clearly. Set priority to <strong className="text-red-650">Urgent</strong> for final schedules.
              </p>
            </li>
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 font-display">2</div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                <strong>Event Notices</strong>: Include event title, registration venue, criteria, and contact handles.
              </p>
            </li>
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 font-display">3</div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                <strong>Correct Date</strong>: Double-check the <strong>Publish Date</strong>. Announcements will be cataloged chronologically by this date.
              </p>
            </li>
          </ul>
        </div>

        <div className="w-full lg:w-2/3">
          <div className="mb-6">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight font-display">
              Create Notice
            </h1>
            <p className="text-sm text-slate-500 mt-1 font-sans">
              Publish a new announcement or important notification to the notice board.
            </p>
          </div>
          <NoticeForm onSubmit={handleSubmit} submitButtonText="Publish Notice" />
        </div>

      </div>
    </div>
  );
}
