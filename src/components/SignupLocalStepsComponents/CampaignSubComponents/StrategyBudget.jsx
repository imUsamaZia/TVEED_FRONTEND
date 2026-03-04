import { useState } from "react";
import Info from "@/components/CommonComponents/Info";
import TimeInput from "./TimeInput";

const StrategyBudget = ({
  formData,
  handleChange,
  handleBlur,
  values,
  setFieldValue,
  errors,
  touched,
}) => {
  const today = new Date().toISOString().split("T")[0];
  const addOneMonth = (dateStr) => {
    const date = new Date(dateStr);
    date.setMonth(date.getMonth() + 1);

    // Handle month overflow (e.g., Jan 31 → Feb)
    if (date.getDate() !== new Date(dateStr).getDate()) {
      date.setDate(0);
    }

    return date.toISOString().split("T")[0];
  };
  const handleStartDateChange = (e) => {
    const selectedDate = e.target.value;
    handleChange(e);

    if (!selectedDate) return;

    const autoEndDate = addOneMonth(selectedDate);

    setFieldValue("endDate", autoEndDate);
    setFieldValue("startTime", "00:00:00");
    setFieldValue("endTime", "23:59:59");
  };



  return (
    <div
      className="w-full flex gap-[25px] flex-col px-[20px] py-[20px] rounded-[6px]"
      style={{ boxShadow: "0 1px 6px 0 rgb(0 0 0 / 0.05)" }}
    >
      <div className="basic_information_Input_feilds">
        <label
          htmlFor="strategyName"
          className="flex justify-between sm:items-end items-center w-full"
        >
          <Info title="Strategy name" />
        </label>
        <input
          type="text"
          id="strategyName"
          name="strategyName"
          onChange={handleChange}
          onBlur={handleBlur}
          value={values.strategyName}
          placeholder="My first TV campaign"
          className={`w-full py-[10px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue ${errors.strategyName && touched.strategyName
            ? "border-red-600"
            : "border-borderColor"
            }`}
          style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
        />
        {errors.strategyName && touched.strategyName && (
          <p className="error_text">{errors.strategyName}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <div className="flex-1">
          <label
            htmlFor="startDate"
            className="flex justify-between sm:items-end items-center w-full"
          >
            <Info title="Start Date" />
          </label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            min={today}
            onChange={handleStartDateChange}
            onBlur={handleBlur}
            value={values.startDate}
            className={`w-full py-[10px] px-[13px] mt-[8px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue ${errors.startDate && touched.startDate
              ? "border-red-600"
              : "border-borderColor"
              }`}
            style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
          />
          {errors.startDate && touched.startDate && (
            <p className="error_text">{errors.startDate}</p>
          )}
        </div>

        <div className="flex-1">
          <label className="flex justify-between sm:items-end items-center w-full">
            <Info title="Start Time" />
          </label>

          <TimeInput
            name="startTime"
            value={values.startTime}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.startTime}
            touched={touched.startTime}
          />

          {/* {errors.startTime && touched.startTime && (
            <p className="error_text">{errors.startTime}</p>
          )} */}
        </div>
      </div>

      {/* End Date & Time */}
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <div className="flex-1">
          <label
            htmlFor="endDate"
            className="flex justify-between sm:items-end items-center w-full"
          >
            <Info title="End Date" />
          </label>
          <input
            type="date"
            id="endDate"
            name="endDate"
            min={values.startDate || today}
            onChange={handleChange}
            onBlur={handleBlur}
            value={values.endDate}
            className={`w-full py-[10px] px-[13px] mt-[8px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgBlue focus:border-bgBlue ${errors.endDate && touched.endDate
              ? "border-red-600"
              : "border-borderColor"
              }`}
            style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
          />
          {errors.endDate && touched.endDate && (
            <p className="error_text">{errors.endDate}</p>
          )}
        </div>

        <div className="flex-1">
          <label className="flex justify-between sm:items-end items-center w-full">
            <Info title="End Time" />
          </label>

          <TimeInput
            name="endTime"
            value={values.endTime}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.endTime}
            touched={touched.endTime}
          />

          {/* {errors.endTime && touched.endTime && (
            <p className="error_text">{errors.endTime}</p>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default StrategyBudget;
