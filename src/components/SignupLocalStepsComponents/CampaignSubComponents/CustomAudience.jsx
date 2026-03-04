import React from 'react'
import Image from 'next/image';
const CustomAudience = () => {
    return (
        <div className='w-full'>
            <div className=" flex flex-col items-center mt-[16px] text-center px-[34px] rounded-[10px] py-[34px] border border-borderColor" style={{ boxShadow: "0 1px 4px 0 rgb(0 0 0 / 0.05)" }}>
                {/* Icon */}
                <Image
                    src="/img/Custom_audience.png"
                    alt="Check"
                    width={16}
                    height={16}
                    className={`size-[35px]`}
                />

                {/* Heading */}
                <h3 className="forteen_six_hundred mt-[6px]"> Custom audience</h3>
                <p className="text-sm font-medium text-[#667085]">
                    Go to custom audience settings to get <br /> started
                </p>
                <button type='button' className="bg-transparent text-[#00508D] mt-[12px] text-xs font-medium border-[2px] border-[#00508D] px-[15px] py-[7px] rounded-lg flex items-center ">
                    Start now


                </button>
            </div>
        </div>
    )
}

export default CustomAudience
