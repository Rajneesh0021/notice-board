import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { prisma } from '@/lib/prisma';
import NoticeCard from '@/components/NoticeCard';
import ConfirmDialog from '@/components/ConfirmDialog';
import NoticeDetailModal from '@/components/NoticeDetailModal';

export async function getServerSideProps() {
  try {
    const notices = await prisma.notice.findMany({
      orderBy: [
        { priority: 'desc' },
        { publishDate: 'desc' },
      ],
    });

    // Serialize Date objects for JSON transfer
    const serializedNotices = notices.map((n) => ({
      ...n,
      publishDate: n.publishDate.toISOString(),
      createdAt: n.createdAt.toISOString(),
      updatedAt: n.updatedAt.toISOString(),
    }));

    return {
      props: {
        notices: serializedNotices,
      },
    };
  } catch (error) {
    console.error('Failed to fetch notices in getServerSideProps:', error);
    return {
      props: {
        notices: [],
        error: 'Failed to connect to database.',
      },
    };
  }
}

export default function Home({ notices, error }) {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [toast, setToast] = useState(
    error
      ? { show: true, message: error, type: 'error' }
      : { show: false, message: '', type: 'success' }
  );

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  const { success } = router.query;

  useEffect(() => {
    if (success === 'created') {
      showToast('Notice published successfully!', 'success');
      router.replace('/', undefined, { shallow: true });
    } else if (success === 'updated') {
      showToast('Notice updated successfully!', 'success');
      router.replace('/', undefined, { shallow: true });
    }
  }, [success]);

  const handleCardClick = (notice) => {
    setSelectedNotice(notice);
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/notices/${deleteId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Notice deleted successfully.');
        router.replace(router.asPath);
      } else {
        const data = await res.json();
        showToast(data.error || 'Failed to delete notice.', 'error');
      }
    } catch (err) {
      console.error('Delete notice error:', err);
      showToast('Network error deleting notice.', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="min-h-screen bg-board-pattern">

      {toast.show && (
        <div className={`fixed bottom-5 right-5 z-50 flex items-center p-4 rounded-2xl shadow-lg border transition-all duration-300 transform translate-y-0 ${toast.type === 'success'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
            : toast.type === 'warning'
              ? 'bg-amber-50 text-amber-800 border-amber-100'
              : 'bg-red-50 text-red-800 border-red-100'
          }`}>
          <div className="text-sm font-semibold">{toast.message}</div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 pb-6 border-b border-slate-200/60">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Notice Board
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Stay updated with the latest events, exam notices, and general announcements.
            </p>
          </div>
          <div>
            <Link
              href="/notices/new"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-650 hover:from-teal-600 hover:to-purple-750 text-white font-bold text-sm rounded-2xl shadow-lg shadow-indigo-100 hover:shadow-xl hover:shadow-indigo-200/50 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer"
            >
              <svg className="w-4 h-4 mr-2 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Notice
            </Link>
          </div>
        </header>

        {error && (
          <div className="mb-8 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl text-sm">
            <p className="font-semibold mb-1">Configuration Required</p>
            <p className="text-amber-700">{error} Please check that your <code className="bg-amber-100/80 px-1 py-0.5 rounded font-mono">DATABASE_URL</code> in <code className="bg-amber-100/80 px-1 py-0.5 rounded font-mono">.env</code> is configured correctly, and migrations have been run.</p>
          </div>
        )}

        {error ? (
          <div className="flex flex-col items-center justify-center bg-white border border-red-100 rounded-3xl p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mb-4 border border-red-100">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Database Connection Failed</h3>
            <p className="text-sm text-slate-500 max-w-md mb-6">
              Could not establish a connection to TiDB Cloud (MySQL). Please make sure your database credentials and SSL settings in <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs font-semibold text-slate-700">.env</code> are correct.
            </p>
          </div>
        ) : notices.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white border border-slate-100/80 rounded-3xl p-12 text-center shadow-lg shadow-slate-100/50 max-w-2xl mx-auto transform transition-all duration-300 hover:shadow-xl">
            <div className="relative mb-6">

              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-indigo-400 rounded-full blur-xl opacity-20 animate-pulse" />

              <div className="relative w-24 h-24 bg-gradient-to-br from-teal-50 to-indigo-50 border border-indigo-100/50 rounded-3xl flex items-center justify-center text-indigo-500 shadow-inner">
                <svg className="w-12 h-12 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-800 mb-2 font-display">No notices pinned yet</h3>
            <p className="text-sm text-slate-500 max-w-md mb-8 leading-relaxed font-sans">
              The digital board is clean and waiting for your updates. Create a notice to share exams, events, or student announcements with the community.
            </p>
            <Link
              href="/notices/new"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-teal-500 to-indigo-650 hover:from-teal-600 hover:to-indigo-700 text-white font-bold text-sm rounded-2xl shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200/50 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 cursor-pointer"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Publish First Notice
            </Link>
          </div>
        ) : (
          <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                onDeleteClick={handleDeleteClick}
                onCardClick={handleCardClick}
              />
            ))}
          </main>
        )}

      </div>

      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Notice"
        message="Are you sure you want to delete this notice? This action is permanent and cannot be undone."
      />

      <NoticeDetailModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />

    </div>
  );
}
