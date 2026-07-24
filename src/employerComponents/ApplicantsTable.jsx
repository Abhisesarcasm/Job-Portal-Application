import StatusDropdown from "./StatusDropdown";

const DOT_STYLES = {
    Pending: "bg-amber-500",
    Shortlisted: "bg-teal-500",
    Rejected: "bg-rose-500",
};

export default function ApplicantsTable({ applications, onStatusChange }) {
    return (
        <div className="bg-white border border-stone-200 rounded-xl overflow-x-auto">
            <table className="w-full text-sm min-w-162.5">
                <thead>
                    <tr className="text-left text-stone-500 border-b border-stone-200">
                        <th className="px-5 py-3 font-medium">Applicant Name</th>
                        <th className="px-5 py-3 font-medium">Job Applied For</th>
                        <th className="px-5 py-3 font-medium">Email</th>
                        <th className="px-5 py-3 font-medium">Resume</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {applications.map((app) => (
                        <tr key={app.id} className="border-b border-stone-100 last:border-0">
                            <td className="px-5 py-3 font-medium text-stone-800">
                                <span className="flex items-center gap-2">
                                    <span className={`h-2.5 w-2.5 rounded-full ${DOT_STYLES[app.status]}`} />
                                    {app.name}
                                </span>
                            </td>
                            <td className="px-5 py-3 text-stone-600">{app.jobTitle}</td>
                            <td className="px-5 py-3 text-stone-600">{app.email}</td>
                            <td className="px-5 py-3">
                                {app.resume ? (
                                    <span className="text-indigo-800 underline cursor-pointer">{app.resume}</span>
                                ) : (
                                    <span className="text-stone-400">—</span>
                                )}
                            </td>
                            <td className="px-5 py-3">
                                <StatusDropdown status={app.status} onChange={(status) => onStatusChange(app.id, status)} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {applications.length === 0 && (
                <p className="text-center text-stone-400 text-sm py-12">No applicants yet.</p>
            )}
        </div>
    );
}