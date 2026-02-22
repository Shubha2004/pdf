import React from 'react';

export default function ConversionOverlay({ progress, compression }: { progress: { current: number, total: number }, compression: string }) {
    const percent = progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;

    return (
        <div className="fixed inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full">
                <div className="relative w-24 h-24 mb-6">
                    <svg className="animate-spin w-full h-full text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                        <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-bold text-lg">{percent}%</span>
                    </div>
                </div>

                <h3 className="text-xl font-bold mb-2">Generating PDF</h3>
                <p className="text-slate-500 dark:text-slate-400 text-center text-sm">
                    Processing page {progress.current} of {progress.total}...<br />
                    Compressing images... (quality: {compression.charAt(0).toUpperCase() + compression.slice(1)})
                </p>
            </div>
        </div>
    );
}
