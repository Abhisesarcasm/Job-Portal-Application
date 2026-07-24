import { Pencil, Trash2 } from "lucide-react";

export default function JobTable({ jobs, onEdit, onDelete }) {
    return (
        <div className="bg-white border border-stone-200 rounded-xl overflow-x-auto">
            <table className="w-full text-sm min-w-150">
                <thead>
                    <tr className="text-left text-stone-500 border-b border-stone-200">
                        <th className="px-5 py-3 font-medium">Title</th>
                        <th className="px-5 py-3 font-medium">Company</th>
                        <th className="px-5 py-3 font-medium">Location</th>
                        <th className="px-5 py-3 font-medium">Salary</th>
                        <th className="px-5 py-3 font-medium text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {jobs.map((job) => (
                        <tr key={job.id} className="border-b border-stone-100 last:border-0">
                            <td className="px-5 py-3 font-medium text-stone-800">{job.title}</td>
                            <td className="px-5 py-3 text-stone-600">{job.company}</td>
                            <td className="px-5 py-3 text-stone-600">{job.location}</td>
                            <td className="px-5 py-3 text-stone-600">{job.salary}</td>
                            <td className="px-5 py-3">
                                <div className="flex items-center justify-end gap-3">
                                    <button
                                        onClick={() => onEdit(job)}
                                        className="text-stone-400 hover:text-indigo-800 cursor-pointer"
                                        aria-label="Edit job"
                                    >
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button
                                        onClick={() => onDelete(job.id)}
                                        className="text-stone-400 hover:text-rose-600 cursor-pointer"
                                        aria-label="Delete job"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {jobs.length === 0 && (
                <p className="text-center text-stone-400 text-sm py-12">No jobs posted yet.</p>
            )}
        </div>
    );
}