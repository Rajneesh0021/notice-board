import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { prisma } from '@/lib/prisma';
import NoticeForm from '@/components/NoticeForm';

export async function getServerSideProps(context) {
  const { id } = context.params;
  const parsedId = parseInt(id, 10);

  if (isNaN(parsedId)) {
    return { notFound: true };
  }

  try {
    const notice = await prisma.notice.findUnique({
      where: { id: parsedId },
    });

    if (!notice) {
      return { notFound: true };
    }


    const serializedNotice = {
      ...notice,
      publishDate: notice.publishDate.toISOString(),
      createdAt: notice.createdAt.toISOString(),
      updatedAt: notice.updatedAt.toISOString(),
    };

    return {
      props: {
        notice: serializedNotice,
      },
    };
  } catch (error) {
    console.error('getServerSideProps error for notice edit:', error);
    return {
      props: {
        notice: null,
        error: 'Failed to fetch notice from the database.',
      },
    };
  }
}

export default function EditNotice({ notice, error }) {
  const router = useRouter();

  if (error) {
    return (
      <div className="min-h-screen bg-board-pattern py-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="max-w-md w-full bg-white border border-slate-100 rounded-3xl p-8 text-center shadow-sm">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 mb-4 border border-red-100 mx-auto">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Connection Error</h3>
          <p className="text-sm text-slate-500 mb-6 font-medium">
            {error} Please check your database connection configurations in your <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono font-semibold text-slate-700 text-xs">.env</code> file.
          </p>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all shadow-sm cursor-pointer"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (noticeData) => {
    const res = await fetch(`/api/notices/${notice.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noticeData),
    });

    const data = await res.json();
    if (res.ok) {
      router.push('/?success=updated');
    } else {
      throw new Error(data.error || 'Failed to update notice.');
    }
  };

  return (
    <div className="min-h-screen bg-board-pattern py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8 items-start">

        <div className="w-full lg:w-1/3 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6 shrink-0 lg:sticky lg:top-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-650">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </span>
            <h2 className="text-xl font-bold text-slate-800 font-display">Editing Mode</h2>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            You are editing an existing notice. Modifications will be immediately visible on the notice board dashboard.
          </p>

          <hr className="border-slate-100" />

          <ul className="space-y-4">
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-teal-50 border border-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 font-display">✓</div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                You can change category or priority flags. Demoting or promoting a notice's urgency changes its placement index immediately.
              </p>
            </li>
            <li className="flex gap-3">
              <div className="w-6 h-6 rounded-lg bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 font-display">✓</div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                If replacing the thumbnail image, upload a new file. To keep the current image, leave the file input blank.
              </p>
            </li>
          </ul>
        </div>

        <div className="w-full lg:w-2/3">
          <div className="mb-6">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight font-display">
              Edit Notice
            </h1>
            <p className="text-sm text-slate-500 mt-1 font-sans">
              Make adjustments to the published announcement details.
            </p>
          </div>
          <NoticeForm
            initialValues={notice}
            onSubmit={handleSubmit}
            submitButtonText="Update Notice"
          />
        </div>

      </div>
    </div>
  );
}
