import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-pageBackground flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-2xl w-full text-center space-y-8 relative z-10 p-10 md:p-14 bg-white/40 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60">
        <div className="relative inline-block">
          <h1 className="text-[9rem] md:text-[12rem] leading-none font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary opacity-10 select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl md:text-5xl font-extrabold text-base-content drop-shadow-sm">
              Page Not Found
            </span>
          </div>
        </div>
        
        <div className="space-y-4">
          <p className="text-textPrimary text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
            Oops! The page you are looking for has vanished into the digital void. It might have been moved, deleted, or perhaps never existed.
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/" 
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-content hover:bg-primary/90 w-full sm:w-auto shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-full px-8 py-3 text-lg font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
