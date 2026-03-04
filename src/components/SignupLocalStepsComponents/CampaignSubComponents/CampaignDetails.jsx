import Image from 'next/image';
import { CalendarIcon } from "@heroicons/react/24/outline";

const CampaignDetails = ({ campaign }) => {
    return (
        <div className="w-full mx-auto border border-borderColor rounded-lg flex items-center sm:px-[34px] px-[12px] sm:py-[36px] py-[13px] justify-center flex-col gap-[32px]" style={{ boxShadow: "0 1px 4px 0 rgb(0 0 0 / 0.05)" }}>
            {/* Campaign Details */}
            <>
                {/* for large screen */}
                <div className="sm:flex hidden items-center w-full justify-center gap-5 rounded-lg ">
                    <div className="flex items-center space-x-4">
                        {/* Campaign Image */}
                        <Image
                            src={campaign.image}
                            alt="Check"
                            width={16}
                            height={16}
                            className="w-[149px] h-[142px]"
                        />
                    </div>
                    <div className="w-full flex items-start justify-between flex-col gap-[23px]">
                        <div className="w-full flex items-center justify-between mb-[-13px]">
                            <div className='flex items-center gap-4'>
                                <h3 className="text-base font-semibold text-headingColor">{campaign.name}</h3>
                                <button className="text-xs font-semibold text-textBlue bg-transparent outline-none border border-bgFocusBlue px-2 py-1 rounded-full">{campaign.status}</button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex space-x-2 mr-[13px]">
                                    <button className=" text-sm font-semibold w-[119px] text-headingColor h-[40px]   rounded-lg outline-none border border-borderColor" style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                        View reports
                                    </button>
                                    <button className="text-sm font-semibold bg-textBlue  py-[10px] px-[16px] text-white rounded-lg " style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                        Continue editing
                                    </button>
                                </div>
                                <button className="">
                                    <Image
                                        src="/img/three_dot.png"
                                        alt="Check"
                                        width={16}
                                        height={16}
                                        className="size-[28px]"
                                    />
                                </button>
                            </div>
                        </div>
                        <div className="flex w-full items-center space-x-2 text-gray-500">
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">{campaign.startDate}</span>
                            <Image
                                src="/img/right_arrow.png"
                                alt="Check"
                                width={16}
                                height={16}
                                className="size-[14px]"
                            />
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">{campaign.endDate}</span>
                        </div>
                        <div className="grid grid-cols-3 w-full sm:grid-cols-6 gap-4 ">
                            {campaign.metrics.map((item, index) => (
                                <div key={index} className="text-start">
                                    <h4 className="text-sm font-medium text-[#64748B]">{item.label}</h4>
                                    <p className="text-2xl font-bold text-headingColor">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* for small screen */}
                <div className="flex sm:hidden items-center w-full flex-col justify-center gap-5 rounded-lg ">
                    <div className="flex items-center space-x-3 w-full">
                        {/* Campaign Image */}
                        <Image
                            src={campaign.image}
                            alt="Check"
                            width={16}
                            height={16}
                            className="w-[98px] h-[90px]"
                        />
                        <div className="w-full flex items-start flex-col justify-start mb-[-13px]">
                            <div className='flex items-center gap-4'>
                                <h3 className="text-[11px] font-semibold text-headingColor">{campaign.name}</h3>
                                <button className="text-[9px] text-textBlue bg-transparent outline-none border border-bgFocusBlue px-[5px] py-[2px] rounded-full">{campaign.status}</button>
                                <button className="">
                                    <Image
                                        src="/img/three_dot.png"
                                        alt="Check"
                                        width={16}
                                        height={16}
                                        className="size-[18px]"
                                    />
                                </button>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                                <div className="flex space-x-2 mr-[13px]">
                                    <button className=" text-[10px] font-medium w-[79px] text-headingColor h-[30px]   rounded-lg outline-none border border-borderColor" style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                        View reports
                                    </button>
                                    <button className="text-[10px] font-medium bg-textBlue  py-[6px] px-[8px] text-white rounded-lg " style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}>
                                        Continue editing
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full flex items-start justify-between flex-col gap-[23px]">

                        <div className="flex w-full items-center space-x-2 text-gray-500">
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">{campaign.startDate}</span>
                            <Image
                                src="/img/right_arrow.png"
                                alt="Check"
                                width={16}
                                height={16}
                                className="size-[14px]"
                            />
                            <CalendarIcon className="size-[20px]" />
                            <span className="text-sm text-[#64748B]">{campaign.endDate}</span>
                        </div>
                        <div className="grid grid-cols-3 w-full sm:grid-cols-6 gap-4 ">
                            {campaign.metrics.map((item, index) => (
                                <div key={index} className="text-start">
                                    <h4 className="text-[10px] font-medium text-[#64748B]">{item.label}</h4>
                                    <p className="text-[18px] font-bold text-headingColor">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </>
        </div>
    );
}

export default CampaignDetails;