import { useRef, useState } from "react";

// Wraps async work with loading, failed, and error (used by page.tsx and JobCard).
// Generation ref ignores stale completions when a newer run() has started.
export function useAsync() {

    const [failed, setFailed] = useState(false);
    // Message to show the user, null when nothing went wrong
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false);
    // useRef (not useState): bump on each run without re-rendering; survives awaits so we can
    // compare "this run's id" to "latest run's id" when a slow request finishes late.
    const generationRef = useRef(0);

    async function run(q:() => Promise<void>) {
        // Capture this run's id; a newer run() increments generationRef.current again.
        const myGeneration = ++generationRef.current;
        // Clear the last error so a retry starts fresh
        setFailed(false);
        setError(null);
        setLoading(true);

        try {
            await q();
        } catch (e) {
            // Stale run: a newer run() already owns loading/failed/error — do not overwrite.
            if (myGeneration !== generationRef.current) {
                return;
            }
            console.error(e);
            setFailed(true);
            // Only real Error objects have .message
            setError(e instanceof Error ? e.message: 'Something went wrong')
        } finally {
            // Only the latest run may clear loading; an older finally must not hide a newer spinner.
            if (myGeneration === generationRef.current) {
                setLoading(false);
            }
        }
    } 
    
    return { loading, failed, error, run };
}
