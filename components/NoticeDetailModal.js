import React from 'react';

export default function NoticeDetailModal({ notice, onClose }) {
  if (!notice) return null;

  const { title, body, category, priority, publishDate, imageUrl } = notice;

  const formattedDate = new Date(publishDate).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const categoryColors = {
    Exam: 'bg-amber-50 text-amber-800 border-amber-200',
    Event: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    General: 'bg-emerald-50 text-emerald-800 border-emerald-250',
  };

  const badgeColor = categoryColors[category] || 'bg-slate-50 text-slate-800 border-slate-200';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-slate-100 transform transition-all animate-scale-up flex flex-col">
        
        {/* Header Image or Gradient Banner */}
        {imageUrl ? (
          <div className="relative h-64 w-full bg-slate-100 shrink-0">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-slate-900/60 hover:bg-slate-900 text-white rounded-full p-2.5 transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="relative h-28 bg-gradient-to-r from-indigo-700 to-indigo-900 shrink-0 flex items-end p-6">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto flex-grow">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${badgeColor}`}>
              {category}
            </span>
            {priority === 'Urgent' && (
              <span className="bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1 rounded-full">
                Urgent
              </span>
            )}
            <span className="text-xs text-slate-500 font-medium sm:ml-auto">
              Published on {formattedDate}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-display mb-4 leading-tight">
            {title}
          </h2>

          <div className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap font-sans border-t border-slate-100 pt-5">
            {body}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-indigo-650 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] rounded-xl transition-all shadow-md shadow-indigo-100 hover:shadow-lg cursor-pointer"
          >
            Close Detail
          </button>
        </div>

      </div>
    </div>
  );
}
