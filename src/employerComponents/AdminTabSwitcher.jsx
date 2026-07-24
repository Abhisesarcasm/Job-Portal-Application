const TABS = [
    { id: "dashboard", label: "Dashboard" },
    { id: "jobs", label: "Manage Jobs" },
    { id: "applicants", label: "Applicants" },
];

export default function AdminTabSwitcher({ active, onChange }) {
    const activeIndex = TABS.findIndex((t) => t.id === active);

    return (
        <div className="relative inline-flex bg-stone-200/70 rounded-full p-1 w-full sm:w-auto">
            <div
                className="absolute top-1 bottom-1 left-1 w-[calc(33%-4px)] sm:w-36 rounded-full bg-indigo-900 shadow-sm transition-transform duration-500 ease-out"
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />
            {TABS.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className={`relative z-10 flex-1 sm:w-36 whitespace-nowrap px-4 py-2 text-sm cursor-pointer font-semibold rounded-full transition-colors duration-500 ${active === tab.id ? "text-white" : "text-stone-500"
                        }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}