import { useState } from "react";
import { Briefcase, Users, Plus } from "lucide-react";

// ------Common Components------
import Navbar from "../commonComponents/Navbar";
import MobileMenu from "../commonComponents/MobileMenu";


// ------Employer Components------
import AdminTabSwitcher from "../EmployerComponents/AdminTabSwitcher";
import StatCard from "../EmployerComponents/StatCard";
import JobTable from "../EmployerComponents/JobTable";
import JobForm from "../EmployerComponents/JobForm";
import ApplicantsTable from "../EmployerComponents/ApplicantsTable";

// ---------- Dummy data---------
const INITIAL_JOBS = [
    { id: 1, title: "Product Manager", company: "Northbound", location: "Hyderabad, IN", salary: "₹14–18 LPA", type: "Full-time", description: "Define roadmap priorities for our applicant tracking suite and work directly with engineering and design." },
    { id: 2, title: "UI/UX Designer", company: "Kite & Co.", location: "Remote", salary: "₹7–10 LPA", type: "Contract", description: "Own the end-to-end design process from wireframes to high-fidelity prototypes for our recruitment products." },
    { id: 3, title: "Data Analyst", company: "Ledger Point", location: "Pune, IN", salary: "₹5–8 LPA", type: "Full-time", description: "Turn raw hiring funnel data into dashboards and insights that help recruiters make faster decisions." },
    { id: 4, title: "Backend Engineer", company: "Cedarwave Tech", location: "Bengaluru, IN", salary: "₹10–14 LPA", type: "Full-time", description: "Design REST APIs, own database schema decisions, and optimize service performance for a growing user base." },
    { id: 5, title: "QA Engineer", company: "Nimbus Labs", location: "Bhubaneswar, IN", salary: "₹5–7 LPA", type: "Part-time", description: "Write and maintain automated test suites, and partner with developers to catch issues before release." },
    { id: 6, title: "Frontend Developer", company: "Nimbus Labs", location: "Bhubaneswar, IN", salary: "₹6–9 LPA", type: "Full-time", description: "Build and maintain responsive web interfaces using React. Work closely with designers to translate mockups into pixel-perfect, accessible UI." },
];

const INITIAL_APPLICATIONS = [
    { id: 101, name: "Pronay Biswas", jobTitle: "UI/UX Designer", email: "pronay.biswas@example.com", resume: "pronay_resume.pdf", status: "Pending" },
    { id: 102, name: "Arjun Nair", jobTitle: "Product Manager", email: "arjun.nair@example.com", resume: "arjun_resume.pdf", status: "Pending" },
    { id: 103, name: "Sneha Patil", jobTitle: "Backend Engineer", email: "sneha.patil@example.com", resume: "sneha_resume.pdf", status: "Rejected" },
    { id: 104, name: "Kavya Reddy", jobTitle: "QA Engineer", email: "kavya.reddy@example.com", resume: "kavya_resume.pdf", status: "Rejected" },
    { id: 105, name: "Rahul Verma", jobTitle: "Frontend Developer", email: "rahul.verma@example.com", resume: "rahul_resume.pdf", status: "Shortlisted" },
    { id: 106, name: "Vikram Singh", jobTitle: "Frontend Developer", email: "vikram.singh@example.com", resume: "vikram_resume.pdf", status: "Pending" },
    { id: 107, name: "Ananya Das", jobTitle: "Backend Engineer", email: "ananya.das@example.com", resume: "ananya_resume.pdf", status: "Shortlisted" },
    { id: 108, name: "Meera Iyer", jobTitle: "Data Analyst", email: "meera.iyer@example.com", resume: "meera_resume.pdf", status: "Shortlisted" },
];
export default function EmployerAdminPage() {
    const [jobs, setJobs] = useState(INITIAL_JOBS);
    const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
    const [activeTab, setActiveTab] = useState("dashboard");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [formJob, setFormJob] = useState(undefined); // undefined = closed, null/obj = open

    const handleSubmitJob = (formData) => {
        if (formData.id) {
            setJobs(jobs.map((j) => (j.id === formData.id ? formData : j)));
        } else {
            setJobs([{ ...formData, id: Date.now() }, ...jobs]);
        }
        setFormJob(undefined);
    };

    const handleDeleteJob = (id) => setJobs(jobs.filter((j) => j.id !== id));

    const handleStatusChange = (id, status) =>
        setApplications(applications.map((a) => (a.id === id ? { ...a, status } : a)));

    return (
        <div className="min-h-screen bg-stone-50">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700&display=swap');
        html { scrollbar-gutter: stable; }
        body { overflow-y: scroll; }
      `}</style>

            <Navbar onMenuOpen={() => setMobileMenuOpen(true)} userName="Admin" />
            <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
                <div className="mb-6">
                    <AdminTabSwitcher active={activeTab} onChange={setActiveTab} />
                </div>

                {activeTab === "dashboard" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
                        <StatCard label="Total Jobs" value={jobs.length} icon={Briefcase} />
                        <StatCard label="Total Applicants" value={applications.length} icon={Users} />
                    </div>
                )}

                {activeTab === "jobs" && (
                    <div>
                        <button
                            onClick={() => setFormJob(null)}
                            className="mb-4 flex items-center gap-2 bg-indigo-900 hover:bg-indigo-950 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
                        >
                            <Plus className="h-4 w-4" />
                            Add Job
                        </button>
                        <JobTable jobs={jobs} onEdit={setFormJob} onDelete={handleDeleteJob} />
                    </div>
                )}

                {activeTab === "applicants" && (
                    <ApplicantsTable applications={applications} onStatusChange={handleStatusChange} />
                )}
            </main>

            <JobForm job={formJob} onClose={() => setFormJob(undefined)} onSubmit={handleSubmitJob} />
        </div>
    );
}