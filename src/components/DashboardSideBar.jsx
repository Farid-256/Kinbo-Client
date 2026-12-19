'use client'
import { useSession } from "@/lib/auth-client";
import {
    Bars,
    House,
    Box,
    CirclePlus,
    ChartColumn,
    CurlyBracketsLock,
    CopyPicture,
    TagDollar,
    DatabaseMagnifier,
    Factory,
    Receipt,
    Xmark
} from "@gravity-ui/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const adminManu = [
    { icon: ChartColumn, href: '/dashboard/admin', label: "Orders" },
    { icon: Receipt, href: '/dashboard/admin/complaint', label: "Complaint" },
    { icon: Factory, href: '/dashboard/admin/seller-requests', label: "Seller Requests" },
    { icon: CurlyBracketsLock, href: '/dashboard/admin/companies', label: "All Companies" },
    { icon: CopyPicture, href: '/dashboard/admin/set-Bannar', label: "Set Bannar" },
]

const sellerManu = [
    { icon: ChartColumn, href: '/dashboard/seller', label: "Company Profile" },
    { icon: Box, href: '/dashboard/seller/products', label: "Products" },
    { icon: CirclePlus, href: '/dashboard/seller/products/addProducts', label: "Add Products" },
    { icon: TagDollar, href: '/dashboard/seller/orders', label: "Orders" },
    { icon: Box, href: '/dashboard/customer/orders', label: "My Orders" },
]

const customerManu = [
    { icon: House, href: '/dashboard/customer', label: "Profile" },
    { icon: Receipt, href: '/dashboard/customer/complaint', label: "Complaint" },
    { icon: DatabaseMagnifier, href: '/dashboard/customer/becomeASeller', label: "Become a Seller" }
]

export function DashBoardSideBar() {
    const { data: session } = useSession()
    const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)

    const role = session?.user?.role

    let navItems = customerManu
    if (role === 'admin') {
        navItems = adminManu
    } else if (role === 'business') {
        navItems = sellerManu
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsOpen(false)
    }, [pathname])

    useEffect(() => {
        if (!isOpen) return
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = prevOverflow
        }
    }, [isOpen])

    const navContent = (
        <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                    <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${isActive
                                ? "bg-blue-50 text-blue-700 font-semibold"
                                : "text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        <Icon className={`size-5 ${isActive ? "text-blue-700" : "text-gray-500"}`} />
                        {item.label}
                    </Link>
                )
            })}
        </nav>
    )

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-56 shrink-0 border-r border-gray-200 bg-white p-3">
                {navContent}
            </aside>

            {/* Mobile Top Bar (No left-side space taken) */}
            <div className="lg:hidden w-full px-4 pt-3">
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    aria-label="Open dashboard menu"
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow-xs hover:bg-gray-50 cursor-pointer"
                >
                    <Bars className="size-5" />
                    <span>Menu</span>
                </button>
            </div>

            {/* Mobile Menu (Only mounts on click) */}
            {isOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/40"
                    />
                    <div className="fixed inset-y-0 left-0 w-72 max-w-[82vw] bg-white shadow-xl border-r border-gray-200 flex flex-col">
                        <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
                            <span className="font-semibold text-gray-800">Dashboard Menu</span>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Close dashboard menu"
                                className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 cursor-pointer"
                            >
                                <Xmark className="size-5" />
                            </button>
                        </div>
                        <div className="p-3 overflow-y-auto flex-1">
                            {navContent}
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
