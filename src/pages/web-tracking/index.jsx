import { useState } from 'react';
import WebTracking from '@/components/SignupLocalStepsComponents/CampaignSubComponents/WebTracking';
import SideBar from '@/components/Layout/SideBar';
const index = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('Advertisers');
    const [tracking, setTracking] = useState(false)
    const methods = [
        { id: 'google', name: 'Google tag manager', },
        { id: 'shopify', name: 'Shopify', },
        { id: 'js', name: 'Manual (javascript)', },
        { id: 'wordpress', name: 'Wordpress', },
        { id: 'wix', name: 'Wix', },
        { id: 'bigcommerce', name: 'Bigcommerce', }
    ];
    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activeTab={activeTab} />
            {/* Main Content */}
            <div className={`flex-1 flex flex-col h-full bg-white mr-4 mt-4 ${sidebarOpen ? 'ml-4' : 'ml-4'} transition-all duration-300`}>
                <div className="flex-1 overflow-y-auto mt-[12px] mr-4 no-scrollbar">
                    <div className="w-full flex flex-col min-h-full bg-white rounded-lg">
                        <div className="border-b border-gray-200 p-6 flex items-center justify-between">
                            <div className="w-full flex items-start flex-col">
                                <h1 className="text-2xl font-bold mb-2">Web Tracking</h1>
                                <p className="text-gray-600">
                                    Web tracking analytics and configuration will appear here
                                </p>
                            </div>
                        </div>
                        <WebTracking tracking={tracking} setTracking={setTracking} />
                    </div>
                </div>
            </div>
        </div>
    );
}
export default index
