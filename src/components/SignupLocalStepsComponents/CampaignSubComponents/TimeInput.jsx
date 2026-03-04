const TimeInput = ({
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder = "HH:MM:SS",
}) => {
  const handleTimeChange = (e) => {
    let val = e.target.value.replace(/[^0-9:]/g, "");

    // Auto format HH:MM:SS
    if (val.length === 2 || val.length === 5) {
      if (!val.endsWith(":")) val += ":";
    }

    // Max length HH:MM:SS
    if (val.length > 8) return;

    onChange({
      target: {
        name,
        value: val,
      },
    });
  };

  return (
    <div>
      <input
        type="text"
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={handleTimeChange}
        onBlur={onBlur}
        className={`w-full py-[10px] px-[13px] mt-[8px] text-sm font-medium placeholder:text-black  outline-none border rounded-[9px]
        focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue
        ${error && touched ? "border-red-600" : "border-borderColor"}`}
      />
      {error && touched && <p className="error_text">{error}</p>}
    </div>
  );
};
export default TimeInput;