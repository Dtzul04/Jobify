import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";

type HeaderProps = {
    onSearch: (query: string, typeOverride?: string) => void;
    employmentType: string;
    onEmploymentTypeChange: (value: string) => void;
    datePosted: string;
    onDatePostedChange: (value: string) => void;
};

// Home header layout: branding, SearchBar, and FilterPanel (props from page.tsx).
export default function Header({
    onSearch,
    employmentType,
    onEmploymentTypeChange,
    datePosted,
    onDatePostedChange,
}: HeaderProps) {
    return (
        <header className="flex flex-col gap-5 px-4 py-6 text-text md:px-8 md:py-10 lg:flex-row lg:items-center lg:gap-8">
            <div className="shrink-0 min-w-0 lg:max-w-xs">
                <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-600 to-emerald-600 md:text-6xl">Jobify</h1>
                <p className="mt-2 text-lg text-text-muted md:text-2xl">
                    Searching jobs with a simple search
                </p>
            </div>
            <div className="w-full min-w-0 lg:flex-1">
                <SearchBar
                    onSearch={onSearch}
                    employmentType={employmentType}
                    onEmploymentTypeChange={onEmploymentTypeChange}
                />
            </div>
            <div className="w-full lg:w-auto lg:shrink-0">
                <FilterPanel
                    employmentType={employmentType}
                    onEmploymentTypeChange={onEmploymentTypeChange}
                    datePosted={datePosted}
                    onDatePostedChange={onDatePostedChange}
                />
            </div>
        </header>
    );
}
