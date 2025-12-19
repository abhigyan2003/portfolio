"use client";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-4">
                    <h2 className="text-2xl font-bold text-action-red mb-4">Critical Error</h2>
                    <p className="text-gray-400 mb-8">{error.message}</p>
                    <button
                        onClick={() => reset()}
                        className="px-6 py-2 bg-sheen-gold text-black font-bold uppercase tracking-widest rounded-sm hover:bg-white transition-colors"
                    >
                        Recover
                    </button>
                </div>
            </body>
        </html>
    );
}
