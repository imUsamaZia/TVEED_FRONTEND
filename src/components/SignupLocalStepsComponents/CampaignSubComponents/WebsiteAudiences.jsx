import React from 'react'
import { visitors } from '../../../data/data';

const WebsiteAudiences = () => {
    return (
        <div className='w-full'>
            <div className=" border-t border-r border-l border-borderColor mt-[20px] rounded-lg">
                {visitors.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between p-2 border-b border-borderColor  cursor-pointer hover:bg-gray-100"

                    >
                        <div className="flex items-center gap-3 ">
                            <span
                                className={`text-lg border border-borderColor bg-transparent size-[20px] rounded-full  `}>
                            </span>
                            <div className="flex items-start flex-col">
                                <h3 className="forteen_six_hundred leading-[15px] opacity-10">{item.name}</h3>
                                <p className="forteen_four_hundred leading-[11px]">{item.value}</p>
                            </div>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}

export default WebsiteAudiences
