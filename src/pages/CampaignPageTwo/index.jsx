import { useState } from "react";
import Image from 'next/image';
import { CalendarIcon } from "@heroicons/react/24/outline";
import BannerHeading from "@/components/CommonComponents/BannerHeading";
import CampaignDetails from "@/components/SignupLocalStepsComponents/CampaignSubComponents/CampaignDetails";

const Index = ({ onCancel, onSave }) => {
    // Campaign data array
    const campaigns = [
        {
            image: "/img/Container.png",
            name: "My First CTV Campaign",
            status: "Draft",
            startDate: "Dec 18, 2024",
            endDate: "Dec 25, 2024",
            metrics: [
                { label: "Daily Budget", value: "$100" },
                { label: "Spend", value: "1200" },
                { label: "Cost Per View", value: "1200" },
                { label: "Impressions", value: "1200" },
                { label: "Delivered on", value: "1200" },
            ],
        },
        {
            image: "/img/Container.png",
            name: "My Second CTV Campaign",
            status: "Draft",
            startDate: "Dec 18, 2024",
            endDate: "Dec 25, 2024",
            metrics: [
                { label: "Daily Budget", value: "$100" },
                { label: "Spend", value: "-" },
                { label: "Cost Per View", value: "-" },
                { label: "Impressions", value: "-" },
                { label: "Delivered on", value: "-" },
            ],
        },
        {
            image: "/img/Container.png",
            name: "My Third CTV Campaign",
            status: "Draft",
            startDate: "Dec 18, 2024",
            endDate: "Dec 25, 2024",
            metrics: [
                { label: "Daily Budget", value: "$100" },
                { label: "Spend", value: "-" },
                { label: "Cost Per View", value: "-" },
                { label: "Impressions", value: "-" },
                { label: "Delivered on", value: "-" },
            ],
        },
    ];

    // Reusable container style
    const containerStyle = {
        boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)",
    };

    return (
        <>
            <div className="w-full mx-auto flex items-center justify-center flex-col mt-6 max-w-[980px]">
                <BannerHeading
                    onCancel={onCancel}
                    headeing="Campaign"
                    text="Create campaigns and deliver your ads across channels."
                    onClick={onCancel}
                />
                <div className="w-full flex gap-[16px] items-center bg-white rounded-[10px] justify-center flex-col" style={containerStyle}>
                    {/* Map over campaigns array */}
                    {campaigns.map((campaign, index) => (
                        <div key={index} className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col" style={containerStyle}>
                            <CampaignDetails campaign={campaign} />
                        </div>
                    ))}
                </div>
                {/* Create Button */}
                <div className="flex mt-[23px] sm:mb-[34px] mb-[19px] w-full justify-start">
                    <button className="bg-bgBlue text-white text-sm font-semibold px-[20px] py-[10px] rounded-lg flex items-center space-x-3">
                        <Image
                            src="/img/create.png"
                            alt="Check"
                            width={16}
                            height={16}
                            className="w-[17px] h-[17px]"
                        />
                        <span>Create campaign</span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default Index;