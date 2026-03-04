import React from 'react'
import Image from 'next/image';
import { guidelines } from '../../../data/data';
import { ErrowButton } from '@/components/CommonComponents/ErrowButton';
const CreativeGuidelines = () => {
    return (
        <div className='w-full'>
            <div className="flex sm:justify-between justify-start sm:items-center items-start sm:flex-row flex-col  w-full  sm:mb-[6px] mb-[23px]">
                <div className="sm:my-6 my-3 ">
                    <h3 className="text-base text-headingColor font-semibold mb-1">
                        Editorial guidelines
                    </h3>
                    <p className="forteen_four_hundred leading-[10px]">
                        To ensure creative compliance with publisher content policies, make
                        sure <br />to read our editorial guidelines.
                    </p>
                </div>
                <ErrowButton buttonText="Read guidelines" />
            </div>
            <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-2">
                    Technical guidelines
                </h3>
                <ul className="space-y-2">
                    {guidelines.map((item, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                            <Image
                                src="/img/good.png"
                                alt="Check"
                                width={16}
                                height={16}
                                className="w-[12px]"
                            />
                            <span className='text-[#667085] text-xs font-normal'>{item.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default CreativeGuidelines
