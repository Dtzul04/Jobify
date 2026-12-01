type FilterPanelProps = {
    employmentType: string;
    onEmploymentTypeChange: (value: string) => void;
    datePosted: string;
    onDatePostedChange: (value: string) => void;
};

// Employment type + date-posted filters; values live on page.tsx and are sent with searchJobs.
export default function FilterPanel({
    employmentType,
    onEmploymentTypeChange,
    datePosted,
    onDatePostedChange,
}: FilterPanelProps) {
    return (
        <div className="flex w-full flex-col gap-2 lg:w-auto">
            <select
                value={employmentType}
                onChange={(e) => onEmploymentTypeChange(e.target.value)}
                aria-label="Employment type"
                className="w-full lg:w-auto rounded-lg bg-white px-3 py-2 shadow-sm"
            >
                <option value="all">All</option>
                <option value="FULLTIME">Full-time</option>
                <option value="PARTTIME">Part-time</option>
                <option value="CONTRACTOR">Contract</option>
                <option value="INTERN">Internship</option>
            </select>
            <select
                value={datePosted}
                onChange={(e) => onDatePostedChange(e.target.value)}
                aria-label="Date posted"
                className="w-full lg:w-auto rounded-lg bg-white px-3 py-2 shadow-sm"
            >
                <option value="all">All time</option>
                <option value="today">Past day</option>
                <option value="week">Past week</option>
                <option value="month">Past month</option>
            </select>
        </div>
    );
}
