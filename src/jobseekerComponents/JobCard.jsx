import React from "react";
import { MapPin } from "lucide-react";

export default function JobCard({ job, expanded, onToggle, onApply }) {
    return (
        <div className="bg-white border border-stone-200 rounded-xl p-5 hover:border-indigo-300 hover:shadow-sm transition-all duration-200">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="font-semibold text-stone-900">{job.title}</h3>
                    <p className="text-sm text-stone-500">{job.company}</p>
                </div>
                <span className="text-xs font-medium bg-stone-100 text-stone-600 px-2 py-1 rounded-full whitespace-nowrap">
                    {job.type}
                </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-3 text-sm text-stone-500">
                <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {job.location}
                </span>
                <span className="font-medium text-stone-700">{job.salary}</span>
            </div>

            <button
                onClick={onToggle}
                className="mt-3 bg-blue-50 border border-blue-300 text-blue-800 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-colors duration-200"
            >
                Job Description
            </button>

            <div
                className={`overflow-hidden transition-all duration-300 delay-100 ease-in-out ${expanded ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
                    }`}
            >
                <p className="text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                    {job.description}
                </p>
            </div>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onApply(job);
                }}
                className="mt-4 w-full sm:w-auto bg-indigo-900 hover:bg-indigo-950 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200 cursor-pointer"
            >
                Apply Now
            </button>
        </div>
    );
}
