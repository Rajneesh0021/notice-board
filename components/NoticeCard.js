import React from 'react';
import Link from 'next/link';

export default function NoticeCard({ notice, onDeleteClick, onCardClick }) {
  const { id, title, body, category, priority, publishDate, imageUrl } = notice;

  const formattedDate = new Date(publishDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const categoryColors = {
    Exam: 'bg-amber-50 text-amber-800 border-amber-200',
    Event: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    General: 'bg-emerald-50 text-emerald-850 border-emerald-200',
  };

  const badgeColor = categoryColors[category] || 'bg-slate-50 text-slate-800 border-slate-200';

  return (
    <div
      onClick={() => onCardClick(notice)}
      className={`relative flex flex-col h-full bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group ${priority === 'Urgent' ? 'ring-2 ring-rose-500/10 border-rose-100' : ''
        }`}
    >
      {priority === 'Urgent' && (
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-rose-500 to-red-600 z-20" />
      )}

      {imageUrl ? (
        <div className="h-48 w-full overflow-hidden bg-slate-50 relative border-b border-slate-100 shrink-0">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div className="h-48 w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 text-slate-350 relative border-b border-slate-100 shrink-0">
          <svg className="w-12 h-12 stroke-current" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}


      {priority === 'Urgent' && (
        <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm z-10">
          Urgent
        </span>
      )}


      <div className="flex flex-col flex-grow p-5 pl-7">
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${badgeColor}`}>
            {category}
          </span>
          <span className="text-xs text-slate-400 font-semibold">
            {formattedDate}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-800 line-clamp-1 mb-2 group-hover:text-indigo-650 transition-colors font-display">
          {title}
        </h3>

        <p className="text-sm text-slate-500 line-clamp-3 mb-5 flex-grow leading-relaxed font-sans">
          {body}
        </p>


        <div
          className="flex items-center gap-3 pt-4 border-t border-slate-100 mt-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <Link
            href={`/notices/${id}/edit`}
            className="flex-1 text-center py-2.5 px-3 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-650 hover:text-white rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] border border-indigo-100/50 hover:shadow-sm hover:shadow-indigo-100 cursor-pointer"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDeleteClick(id)}
            className="flex-1 py-2.5 px-3 text-xs font-bold text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-100 hover:border-rose-600 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] hover:shadow-sm hover:shadow-rose-100 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
