import { jsearch } from '@/lib/jsearch';
import type { DatePosted, EmploymentType } from '@/types';

// JSearch wants these exact strings. Anything else becomes "all".
const TYPES: EmploymentType[] = ['all', 'FULLTIME', 'PARTTIME', 'CONTRACTOR', 'INTERN'];

function toEmploymentType(value: string): EmploymentType {
    return TYPES.includes(value as EmploymentType) ? (value as EmploymentType) : 'all';
}

// JSearch date_posted allowlist. Unknown / empty → all (safe default).
const DATE_POSTED: DatePosted[] = ['all', 'today', 'week', 'month'];

function toDatePosted(value: string): DatePosted {
    return DATE_POSTED.includes(value as DatePosted) ? (value as DatePosted) : 'all';
}

// GET /api/jobs?query=&employmentType=&datePosted= — validates params, calls jsearch.ts.
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const query = searchParams.get('query');
    if (!query) {
        return Response.json({ error: 'Query is required' }, { status: 400 });
    }

    const employmentType = toEmploymentType(searchParams.get('employmentType') ?? 'all');
    const datePosted = toDatePosted(searchParams.get('datePosted') ?? 'all');

    try {
        return Response.json(await jsearch(query, employmentType, datePosted));
    } catch (error) {
        console.error('Error searching for jobs:', error);
        return Response.json({ error: 'Internal server error' }, { status: 500 });
    }
}
