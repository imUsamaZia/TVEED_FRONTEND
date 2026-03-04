import React from 'react';
import Image from 'next/image';

const Info = ({ title }) => {
    return (
        <div className="flex items-center gap-[4px] ">
            <h3 className="campaign_label">{title} </h3>
            <Image
                src="/img/info_symbol.png"
                alt="Check"
                width={16}
                height={16}
                className="w-4 h-4 mt-[1px]"
            />
        </div>
    );
}

export default Info;
