"use client";

import Header from "@/components/Header";
import JobList from "@/components/JobList";
import CompareView from "@/components/CompareView";
import type { Job } from "@/types";
import { useRef, useState } from "react";
import { searchJobs } from "@/lib/fetchJobs";
import { useAsync } from "@/hooks/useAsync";

const MAX_COMPARE = 3;

// Home page: owns search state, calls /api/jobs via fetchJobs and passes data to Header + JobList.
export default function Home() {
    const [employmentType, setEmploymentType] = useState('all');
    // Date window for JSearch date_posted; applied on Search with employment type.
    const [datePosted, setDatePosted] = useState('all');
    const [jobs, setJobs] = useState<Job[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    // Selected jobs for side-by-side compare (bounded list).
    const [selectedJobs, setSelectedJobs] = useState<Job[]>([]);
    const { loading, failed, run } = useAsync();
    const [compareMessage, setCompareMessage] = useState("");
    // useRef (not useState): tracks the latest search id without re-rendering. After await,
    // compare mySearch to .current so a slow older search cannot call setJobs over a newer one.
    const searchGenerationRef = useRef(0);

    // Header/SearchBar call this with a query like "Nurse in Dallas".
    // Optional typeOverride: used when restoring a recent search in the same click
    // (React state would otherwise still hold the old filter).
    async function onSearch(query: string, typeOverride?: string) {
        const type = typeOverride ?? employmentType;
        if (typeOverride !== undefined) {
            setEmploymentType(typeOverride);
        }
        // This search's id; next onSearch bumps searchGenerationRef.current again.
        const mySearch = ++searchGenerationRef.current;
        // false until first search — JobList uses this for the empty prompt.
        setHasSearched(true);
        setJobs([]);
        setSelectedJobs([]);
        setCompareMessage("");
        run(async () => {
            const nextJobs = await searchJobs(query, type, datePosted);
            // Skip setJobs if the user already started a newer search while this one was in flight.
            if (mySearch === searchGenerationRef.current) {
                setJobs(nextJobs);
            }
        });
    }

    // Add or remove a job from the compare list. Cap at MAX_COMPARE.
    function onToggleCompare(job: Job) {
        const alreadySelected = selectedJobs.some((j) => j.id === job.id);

        if (alreadySelected) {
            setSelectedJobs(selectedJobs.filter((j) => j.id !== job.id));
            setCompareMessage("");
            return;
        }

        if (selectedJobs.length >= MAX_COMPARE) {
            setCompareMessage(`You can compare up to ${MAX_COMPARE} jobs.`);
            return;
        }

        setSelectedJobs([...selectedJobs, job]);
        setCompareMessage("");
    }

    return (
        <main className="flex flex-1 flex-col bg-surface-muted">
            <Header
                onSearch={onSearch}
                employmentType={employmentType}
                onEmploymentTypeChange={setEmploymentType}
                datePosted={datePosted}
                onDatePostedChange={setDatePosted}
            />

            {compareMessage && (
                <p className="mx-6 mb-2 text-sm text-text-muted">{compareMessage}</p>
            )}

            {selectedJobs.length > 0 && (
                <CompareView jobs={selectedJobs} onRemove={onToggleCompare} />
            )}

            <JobList
                jobs={jobs}
                loading={loading}
                hasSearched={hasSearched}
                failed={failed}
                selectedJobs={selectedJobs}
                onToggleCompare={onToggleCompare}
            />
        </main>
    );
}
