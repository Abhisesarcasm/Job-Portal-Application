import React, { useState } from "react";
import { Search, MapPin, Briefcase, User, LogOut, Menu, X, Upload } from "lucide-react";

// ------Common Components------
import Navbar from "../commonComponents/Navbar";
import MobileMenu from "../commonComponents/MobileMenu";


// ------Jobseeker Components------
import ApplyModal from "../jobseekerComponents/ApplyModal";
import JobCard from "../jobseekerComponents/JobCard";
import StatusBadge from "../jobseekerComponents/StatusBadge";
import TabSwitcher from "../jobseekerComponents/TabSwitcher";
import Toast from "../jobseekerComponents/Toast";

// Dummy data 
const INITIAL_JOBS = [
    { id: 1, title: "Frontend Developer", company: "Nimbus Labs", location: "Bhubaneswar, IN", salary: "₹6–9 LPA", type: "Full-time", description: "Build and maintain responsive web interfaces using React. Work closely with designers to translate mockups into pixel-perfect, accessible UI." },
    { id: 2, title: "Backend Engineer", company: "Cedarwave Tech", location: "Bengaluru, IN", salary: "₹10–14 LPA", type: "Full-time", description: "Design REST APIs, own database schema decisions, and optimize service performance for a growing user base." },
    { id: 3, title: "UI/UX Designer", company: "Kite & Co.", location: "Remote", salary: "₹7–10 LPA", type: "Contract", description: "Own the end-to-end design process from wireframes to high-fidelity prototypes for our recruitment products." },
    { id: 4, title: "Data Analyst", company: "Ledger Point", location: "Pune, IN", salary: "₹5–8 LPA", type: "Full-time", description: "Turn raw hiring funnel data into dashboards and insights that help recruiters make faster decisions." },
    { id: 5, title: "Product Manager", company: "Northbound", location: "Hyderabad, IN", salary: "₹14–18 LPA", type: "Full-time", description: "Define roadmap priorities for our applicant tracking suite and work directly with engineering and design." },
    { id: 6, title: "QA Engineer", company: "Nimbus Labs", location: "Bhubaneswar, IN", salary: "₹5–7 LPA", type: "Part-time", description: "Write and maintain automated test suites, and partner with developers to catch issues before release." },
];

const INITIAL_APPLICATIONS = [
    { id: 101, jobTitle: "Marketing Associate", company: "Palm & Rye", dateApplied: "2026-07-10", status: "Shortlisted" },
    { id: 102, jobTitle: "React Native Developer", company: "Fennel Studio", dateApplied: "2026-07-05", status: "Rejected" },
    { id: 103, jobTitle: "Support Specialist", company: "Cedarwave Tech", dateApplied: "2026-07-18", status: "Applied" },
    { id: 104, jobTitle: "Content Writer", company: "Inkwell Media", dateApplied: "2026-06-28", status: "Shortlisted" },
    { id: 105, jobTitle: "DevOps Engineer", company: "Northbound", dateApplied: "2026-07-02", status: "Applied" },
    { id: 106, jobTitle: "Sales Executive", company: "Bramble & Co.", dateApplied: "2026-07-14", status: "Applied" },
    { id: 107, jobTitle: "Graphic Designer", company: "Kite & Co.", dateApplied: "2026-06-20", status: "Rejected" },
    { id: 108, jobTitle: "HR Coordinator", company: "Ledger Point", dateApplied: "2026-07-08", status: "Applied" },
];



export default function JobSeekerPage() {
    const [jobs] = useState(INITIAL_JOBS);
    const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
    const [activeTab, setActiveTab] = useState("browse");
    const [expandedId, setExpandedId] = useState(null);
    const [modalJob, setModalJob] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [toast, setToast] = useState("");

    const filteredJobs = jobs.filter((j) => j.title.toLowerCase().includes(search.toLowerCase()));

    const handleSubmitApplication = (job) => {
        const newApp = {
            id: Date.now(),
            jobTitle: job.title,
            company: job.company,
            dateApplied: new Date().toISOString().split("T")[0],
            status: "Applied",
        };
        setApplications([newApp, ...applications]);
        setModalJob(null);
        setToast("Applied Successfully");
        setTimeout(() => setToast(""), 2500);
    };

    return (
        <div className="min-h-screen bg-stone-50">

            <style>{`
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700&display=swap');
  html { scrollbar-gutter: stable; }
  body { overflow-y: scroll; }
`}</style>

            <Navbar onMenuOpen={() => setMobileMenuOpen(true)} userName="Abhishek Pati" />
            <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                <div className="mb-6">
                    <TabSwitcher active={activeTab} onChange={setActiveTab} />
                </div>

                {activeTab === "browse" && (
                    <div>
                        <div className="relative mb-6 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search jobs by title..."
                                className="w-full pl-9 pr-4 py-2.5 border border-stone-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredJobs.map((job) => (
                                <JobCard
                                    key={job.id}
                                    job={job}
                                    expanded={expandedId === job.id}
                                    onToggle={() => setExpandedId(expandedId === job.id ? null : job.id)}
                                    onApply={setModalJob}
                                />
                            ))}
                        </div>

                        {filteredJobs.length === 0 && (
                            <p className="text-center text-stone-400 text-sm py-12">No jobs match "{search}".</p>
                        )}
                    </div>
                )}

                {activeTab === "applications" && (
                    <div className="bg-white border border-stone-200 rounded-xl overflow-x-auto">
                        <table className="w-full text-sm min-w-125">
                            <thead>
                                <tr className="text-left text-stone-500 border-b border-stone-200">
                                    <th className="px-5 py-3 font-medium">Job Title</th>
                                    <th className="px-5 py-3 font-medium">Company</th>
                                    <th className="px-5 py-3 font-medium">Date Applied</th>
                                    <th className="px-5 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app.id} className="border-b border-stone-100 last:border-0">
                                        <td className="px-5 py-3 font-medium text-stone-800">{app.jobTitle}</td>
                                        <td className="px-5 py-3 text-stone-600">{app.company}</td>
                                        <td className="px-5 py-3 text-stone-600">{app.dateApplied}</td>
                                        <td className="px-5 py-3">
                                            <StatusBadge status={app.status} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {applications.length === 0 && (
                            <p className="text-center text-stone-400 text-sm py-12">You haven't applied to any jobs yet.</p>
                        )}
                    </div>
                )}
            </main>

            <ApplyModal job={modalJob} onClose={() => setModalJob(null)} onSubmit={handleSubmitApplication} />
            <Toast message={toast} />
        </div>
    );
}