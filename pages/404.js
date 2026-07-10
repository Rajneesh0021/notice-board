import Link from 'next/link';

export default function Custom404() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-slate-100 rounded-3xl p-8 text-center shadow-sm">
        <h1 className="text-6xl font-black text-indigo-650 mb-4 animate-bounce">404</h1>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Page Not Found</h3>
        <p className="text-sm text-slate-500 mb-6 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-5 py-2.5 bg-indigo-650 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl transition-all shadow-sm cursor-pointer"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
