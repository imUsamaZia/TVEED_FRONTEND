import Info from '@/components/CommonComponents/Info';
import Image from 'next/image';

const CampaignEstimate = ({ selected, setSelected, setFieldValue, touched, errors }) => {
    return (
        <div className="w-full flex-col items-start p-[12px] justify-start flex gap-3 " style={{boxShadow:"0 5px 25px -3px rgb(0 0 0 / 0.1)"}}>
            <div>
                <Info title="Campaign Estimate" />
                <p className="text-sm text-[#667085] mt-[3px]">
                    Based on your daily budget of $500, your campaign <br /> estimated results are
                </p>
            </div>
            <div className="w-full justify-start flex-col gap-5 flex items-start">
                <div className="flex items-center space-x-4">
                    <button type='button'
                        className={`flex items-center text-sm font-medium transition-colors ${selected === "Weekly" ? " text-headingColor " : "text-headingColor"}`}
                        onClick={() => {
                            setSelected("Weekly");
                            setFieldValue("selectedEstimate", "Weekly");
                        }}
                    >
                        <div className={`sm:size-[22px] size-[16px] mr-2 flex items-center justify-center rounded-full border transition-all ${selected === "Weekly" ? "bg-[#235DBF] border-[#235DBF]" : "bg-white border-[#235DBF]"}`}>
                            {selected === "Weekly" && (
                                <Image src="/img/check.png" alt="Check" width={12} height={12} />
                            )}
                        </div>
                        Weekly
                    </button>
                    <button type='button'
                        className={`flex items-center text-sm font-medium transition-colors ${selected === "Daily" ? "text-headingColor" : "text-headingColor"}`}
                        onClick={() => {
                            setSelected("Daily");
                            setFieldValue("selectedEstimate", "Daily");
                        }}
                    >
                        <div className={`sm:size-[22px] size-[16px] mr-2 flex items-center justify-center rounded-full border transition-all ${selected === "Daily" ? "bg-[#235DBF] border-[#235DBF]" : "bg-white border-[#235DBF]"}`}>
                            {selected === "Daily" && (
                                <Image src="/img/check.png" alt="Check" width={12} height={12} />
                            )}
                        </div>
                        Daily
                    </button>
                </div>
                {touched.selectedEstimate && errors.selectedEstimate && (
                    <p className="error_text">{errors.selectedEstimate}</p>
                )}
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center border border-borderColor p-[11px] justify-center gap-[9px] bg-transparent text-white rounded-lg">
                        <div className="size-[32px] rounded-full bg-[#EDEFFF] flex justify-center items-center">
                            <Image src="/img/Impressions.png" alt="Check" width={12} height={12} className='w-[19px]' />
                        </div>
                        <div className="flex flex-col items-start justify-start text-white">
                            <p className="text-sm text-headingColor font-normal">Impressions</p>
                            <p className="text-[17px] text-headingColor font-medium">117K-244K</p>
                        </div>
                    </div>
                    <div className="flex items-center border border-borderColor px-[11px] justify-center gap-[9px] bg-transparent text-white rounded-lg">
                        <div className="size-[32px] rounded-full bg-[#EDEFFF] flex justify-center items-center">
                            <Image src="/img/Households.png" alt="Check" width={12} height={12} className='w-[19px]' />
                        </div>
                        <div className="flex flex-col items-start justify-start text-white">
                            <p className="text-sm text-headingColor font-normal">Households</p>
                            <p className="text-[17px] text-headingColor font-medium">117K-244K</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CampaignEstimate;
