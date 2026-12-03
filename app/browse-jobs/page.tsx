import React from 'react';

import JobSearchbar from '@/components/browsejobs/JobSearchbar';
import { GetJob } from '@/lib/api/jobs';
import { Ijobs } from '../type/JobsType';
import JobFilter from '@/components/browsejobs/JobFilter';
import Link from 'next/link';

const BrowseJObPage =async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {

    const search = await searchParams
    const urlSearchParms = new URLSearchParams(search as Record<string, string>)
    const query = urlSearchParms.toString()
    console.log('search query:',query);
    const jobs:Ijobs[] = await GetJob(query)

    


   

    return (
        <div className="min-h-screen bg-[#08080A] px-4 py-6 text-[#EDEDF0] sm:px-6 lg:px-8">
            <JobSearchbar/>

            <div className="mx-auto mt-6 flex w-full max-w-[960px] flex-col gap-6 sm:flex-row sm:items-start">
               <JobFilter jobs ={jobs}/>
                <section className="min-w-0 flex-1">
                    <h1 className="mb-4 text-lg font-semibold text-white">
                        Found {jobs.length.toLocaleString()} Professional Jobs
                    </h1>

                   <div className="space-y-3">
  {jobs.map((job, ind) => {
    return (
      <div
        key={ind}
        className="rounded-xl border border-white/10 bg-[#131316] p-5 transition-colors hover:border-white/20"
      >
        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1c1c20]">
          {job.title.charAt(0)}
          </div>

          {/* Job Info */}
          <Link href= {`/browse-jobs/${job._id}`}><div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-white">
              {job.title}
            </h2>

            <p className="mt-1 text-sm text-gray-400">
              {job.companyName} • {job.location}
            </p>

            {/* Badges */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-md border border-white/10 bg-[#1b1b1f] px-2.5 py-1 text-xs text-gray-200">
                💰 ${job.minSalary} - ${job.maxSalary}
              </span>

              <span className="rounded-md border border-white/10 bg-[#1b1b1f] px-2.5 py-1 text-xs text-gray-200">
                ◈ {job.isRemote ? "Remote" : job.location}
              </span>
            </div>
          </div></Link>
        </div>
      </div>
    );
  })}
</div>
                </section>
            </div>
        </div>
    );
};

export default BrowseJObPage;
