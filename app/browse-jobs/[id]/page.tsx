import { Ijobs } from '@/app/type/JobsType';
import HandleApplyButton from '@/components/HandleApplyButton';
import { GetDetailsJob } from '@/lib/api/jobs';
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  ChartNoAxesColumn,
  DollarSign,
  Globe,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Laptop,
  Heart,
  GraduationCap,
  Users,
  ArrowUpRight,
} from 'lucide-react';
import Image from 'next/image';

const BrowseJObsDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const job: Ijobs = await GetDetailsJob(id);

  const formatSalary = (salary: string) => {
    return Number(salary).toLocaleString('en-US');
  };

  const salaryRange = `$${formatSalary(job.minSalary)} - $${formatSalary(job.maxSalary)}`;

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Job Header */}
        <div className="mb-5 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#151518] p-5 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">
            {/* Company Logo */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202024]">
              <span className="text-xl font-bold text-white">
                {job.companyName?.charAt(0)}
              </span>
            </div>

            {/* Job Info */}
            <div>
              <h1 className="text-lg font-semibold text-white">
                {job.title}
              </h1>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-400">
                <span>{job.companyName}</span>

                <span>•</span>

                <span>{job.location}</span>

                <span className="flex items-center gap-1 text-xs text-green-500">
                  <ShieldCheck size={13} />
                  Verified Employer
                </span>
              </div>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-white/10 bg-[#202024] px-3 py-2 text-sm text-gray-300 transition hover:bg-[#29292e]">
              <BriefcaseBusiness size={16} />
            </button>

            <HandleApplyButton job={job}/>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

          {/* Left Content */}
          <div className="space-y-5 lg:col-span-2">

            {/* Job Information Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

              {/* Salary */}
              <div className="rounded-xl border border-white/10 bg-[#151518] p-4">
                <DollarSign size={15} className="mb-2 text-gray-400" />

                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Salary Range
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  {salaryRange}
                </p>

                <p className="text-xs text-gray-500">
                  / {job.frequency}
                </p>
              </div>

              {/* Location */}
              <div className="rounded-xl border border-white/10 bg-[#151518] p-4">
                <MapPin size={15} className="mb-2 text-gray-400" />

                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Location
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  {job.isRemote ? 'Remote' : job.location}
                </p>

                <p className="text-xs text-gray-500">
                  {job.location}
                </p>
              </div>

              {/* Job Type */}
              <div className="rounded-xl border border-white/10 bg-[#151518] p-4">
                <BriefcaseBusiness size={15} className="mb-2 text-gray-400" />

                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Job Type
                </p>

                <p className="mt-1 text-sm font-medium text-white capitalize">
                  {job.jobType?.replace('-', ' ')}
                </p>
              </div>

              {/* Experience */}
              <div className="rounded-xl border border-white/10 bg-[#151518] p-4">
                <ChartNoAxesColumn size={15} className="mb-2 text-gray-400" />

                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                  Experience
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  Not specified
                </p>
              </div>
            </div>

            {/* Job Description */}
            <div className="rounded-xl border border-white/10 bg-[#151518] p-5">

              {/* Description */}
              <section>
                <h2 className="text-base font-semibold text-white">
                  Job Description
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {job.responsibilities}
                </p>
              </section>

              <div className="my-5 border-t border-white/5" />

              {/* Responsibilities */}
              <section>
                <h2 className="text-base font-semibold text-white">
                  Responsibilities
                </h2>

                <div className="mt-3 flex gap-3 text-sm leading-6 text-gray-400">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-gray-500"
                  />

                  <p>{job.responsibilities}</p>
                </div>
              </section>

              <div className="my-5 border-t border-white/5" />

              {/* Requirements */}
              <section>
                <h2 className="text-base font-semibold text-white">
                  Requirements
                </h2>

                <div className="mt-3 flex flex-wrap gap-2">
                  {job.qualifications
                    ?.split(',')
                    .map((qualification, index) => (
                      <span
                        key={index}
                        className="rounded-md border border-white/10 bg-[#202024] px-3 py-1.5 text-xs text-gray-300"
                      >
                        {qualification.trim()}
                      </span>
                    ))}
                </div>

                <div className="mt-4 flex gap-3 text-sm leading-6 text-gray-400">
                  <CheckCircle2
                    size={16}
                    className="mt-1 shrink-0 text-gray-500"
                  />

                  <p>{job.qualifications}</p>
                </div>
              </section>

              <div className="my-5 border-t border-white/5" />

              {/* Benefits */}
              <section>
                <h2 className="text-base font-semibold text-white">
                  Benefits
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-[#222226] p-2">
                      <Heart size={15} className="text-gray-300" />
                    </div>

                    <span className="text-sm text-gray-400">
                      Benefits information not provided
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-[#222226] p-2">
                      <Laptop size={15} className="text-gray-300" />
                    </div>

                    <span className="text-sm text-gray-400">
                      {job.isRemote ? 'Remote Work' : 'On-site Work'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-[#222226] p-2">
                      <GraduationCap size={15} className="text-gray-300" />
                    </div>

                    <span className="text-sm text-gray-400">
                      Career Development
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-[#222226] p-2">
                      <Users size={15} className="text-gray-300" />
                    </div>

                    <span className="text-sm text-gray-400">
                      Collaborative Team
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-1">

            <div className="rounded-xl border border-white/10 bg-[#151518] p-5">

              <h2 className="text-base font-semibold text-white">
                Company Overview
              </h2>

              {/* Company Image */}
              <div className="mt-4 overflow-hidden rounded-lg border border-white/5 bg-[#202024]">
               <Image
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
                  alt="Company office"
                  width={200}
                  height={200}
                  className="h-40 w-full object-cover"/>
              </div>

              {/* Company Size */}
              <div className="mt-5 flex items-center justify-between border-b border-white/5 pb-4">
                <span className="text-xs text-gray-500">
                  SIZE
                </span>

                <span className="text-sm text-gray-300">
                  Not specified
                </span>
              </div>

              {/* Industry */}
              <div className="mt-4 flex items-center justify-between gap-3 border-b border-white/5 pb-4">
                <span className="text-xs text-gray-500">
                  INDUSTRY
                </span>

                <span className="text-right text-sm text-gray-300">
                  {job.category}
                </span>
              </div>

              {/* Website Button */}
              <button
                disabled
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#202024] py-3 text-xs text-gray-400"
              >
                <Globe size={14} />
                Website Not Provided
              </button>
            </div>

            {/* Deadline Card */}
            <div className="mt-4 rounded-xl border border-white/10 bg-[#151518] p-5">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-gray-400" />

                <h2 className="text-sm font-semibold text-white">
                  Application Deadline
                </h2>
              </div>

              <p className="mt-3 text-sm text-gray-400">
                {job.deadline}
              </p>

              <button className="mt-4 w-full rounded-lg bg-white py-3 text-sm font-medium text-black transition hover:bg-gray-200">
             View Website
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BrowseJObsDetailsPage;