import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    ChevronLeft,
    ChevronRight,
    Users,
    Monitor,
    BarChart2,
    CreditCard,
    FileText,
    Bookmark,
    Gift,
    Share2,
    Settings,
    Megaphone
} from 'lucide-react';

const SideBar = ({ sidebarOpen, activeTab }) => {
    const router = useRouter();
    const currentPath = router.pathname;

    const sections = [
        {
            name: 'Account', icon: <Settings size={18} />, items: [
                { name: 'Advertisers', icon: <Megaphone size={16} />, component: 'Advertisers', src: "/advertiser" }
            ]
        },
        {
            name: 'Audience & Measurement', icon: <BarChart2 size={18} />, items: [
                { name: 'Web tracking', icon: <Monitor size={16} />, component: 'WebTracking', src: "/web-tracking" },
            ]
        },
        {
            name: 'Billing', icon: <CreditCard size={18} />, items: [
                { name: 'Balance & Transactions', icon: <CreditCard size={16} />, component: 'BalanceTransactions', src: "/balance-transactions" },
            ]
        }
    ];

    return (
        <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${sidebarOpen ? 'w-72' : 'w-20'} flex flex-col`}>
            <nav className="p-2 flex-1 overflow-y-auto mt-[44px]">
                {sections.map((section) => (
                    <div key={section.name} className="mb-4">
                        <div className="flex items-center px-2 py-3 text-sm font-medium text-gray-500">
                            {sidebarOpen && <h2 className='text-[18px] font-medium'>{section.name}</h2>}
                        </div>
                        <hr />
                        <ul>
                            {section.items.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.src}
                                        className={`flex items-center w-full px-2 py-2 text-sm rounded-md transition-colors ${currentPath === item.src ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                                    >
                                        <span className="mr-2">{item.icon}</span>
                                        {sidebarOpen && <span>{item.name}</span>}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
        </div>
    )
}

export default SideBar