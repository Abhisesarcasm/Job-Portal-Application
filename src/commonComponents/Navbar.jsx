import { Briefcase, User, LogOut, Menu } from "lucide-react";

export default function Navbar({ onMenuOpen, userName = "User" }) {
    return (
        <header className="sticky top-0 z-30 bg-white border-b border-stone-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-indigo-900 flex items-center justify-center">
                        <Briefcase className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg font-bold text-stone-900 tracking-tight" style={{ fontFamily: "'Sora', sans-serif" }}>
                        Bridgewell
                    </span>
                </div>

                {/* Desktop right side */}
                <div className="hidden sm:flex items-center gap-4">
                    <div className="flex items-center gap-2 text-stone-700">
                        <div className="h-8 w-8 rounded-full bg-stone-200 flex items-center justify-center">
                            <User className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-medium">{userName}</span>
                    </div>
                    <button className="flex items-center gap-1 text-sm text-stone-500 hover:text-rose-600 transition-colors cursor-pointer">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>

                {/* Mobile right side */}
                <div className="flex sm:hidden items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-stone-200 flex items-center justify-center">
                        <User className="h-4 w-4" />
                    </div>
                    <button onClick={onMenuOpen} aria-label="Open menu" className="text-stone-700">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </header>
    );
}