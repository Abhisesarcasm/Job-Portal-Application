import React from "react";
import { X, User, LogOut } from "lucide-react";

export default function MobileMenu({ open, onClose, userName = "User" }) {
    return (
        <>
            <div
                className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                onClick={onClose}
            />
            <div
                className={`fixed top-0 right-0 h-full w-64 bg-white z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between px-5 h-16 border-b border-stone-200">
                    <span className="font-semibold text-stone-900">Menu</span>
                    <button onClick={onClose} aria-label="Close menu" className="text-stone-500">
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-stone-200 flex items-center justify-center">
                            <User className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium">{userName}</span>
                    </div>
                    <button className="flex items-center gap-2 text-sm text-rose-600 font-medium mt-2">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
}
