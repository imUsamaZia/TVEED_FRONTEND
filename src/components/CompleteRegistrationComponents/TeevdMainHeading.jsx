import React from 'react'
import Image from 'next/image';

const TeevdMainHeading = ({ headeing, text, onCancel }) => {
    return (
        <div className="w-full flex items-center justify-center sm:gap-[17px] gap-[12px] sm:mb-[35px] mb-[25px]">
            <button className="sm:size-[45px] size-[36px] outline-none bg-white border border-borderColor rounded-[7px] flex items-center justify-center" style={{ boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)" }}
                onClick={onCancel}>
                <Image
                    src="/img/left_arrow.png"
                    alt=""
                    width={14}
                    height={14}
                    className="sm:size-[24px] size-[17px]"
                />
            </button>
            <div className="text-start w-full ">
                <h1 className="sm:text-[24px]  text-[21px]  font-semibold text-h1 sm:leading-[30px] leading-[20px]">
                    {headeing}
                </h1>
                <p className=" sm:text-[14px] text-[12px] mt-[6px] sm:mt-0 leading-[14px] sm:leading-[20px] font-normal text-textColor">
                    {text}
                </p>
            </div>
        </div>
    )
}

export default TeevdMainHeading
