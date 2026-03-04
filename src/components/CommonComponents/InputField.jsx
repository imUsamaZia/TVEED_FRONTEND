import React from 'react';

const InputField = ({ label, id, type = "text", placeholder, name, value, onChange, onBlur, error, touched }) => {
    return (
        <div className="basic_information_Input_feilds w-full">
            <div className="w-full items-start justify-start flex flex-col gap-[6px]">
                <label htmlFor={id} className="label">
                    {label}
                </label>
                <input
                    id={id}
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    className={`w-full py-[10px] px-[13px] sm:mt-[4px] mt-0 text-sm font-medium outline-none border border-borderColor rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${touched && error ? "border-red-600" : "border-[#64748b]"
                        }`}
                    style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                />
                {touched && error && <div className="text-red-500 text-sm">{error}</div>}
            </div>
        </div>
    );
};

export default InputField;