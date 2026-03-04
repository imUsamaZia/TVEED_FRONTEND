import { useState } from 'react';
import BalanceTransactions from '@/components/SignupLocalStepsComponents/CampaignSubComponents/BalanceTransactions';
import SideBar from '@/components/Layout/SideBar';
const index = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('Advertisers');
    return (
        <div className="flex h-screen bg-gray-50">
            <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activeTab={activeTab} />
            {/* Main Content */}
            <div className={`flex-1 flex flex-col h-full bg-white mr-4 mt-4 ${sidebarOpen ? 'ml-4' : 'ml-4'} transition-all duration-300`}>
                <div className="flex-1 overflow-y-auto mt-[12px] mr-4 no-scrollbar">
                    <div className="w-full flex flex-col min-h-full bg-white rounded-lg">
                        <div className="p-6 flex-1">
                            <BalanceTransactions />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default index
