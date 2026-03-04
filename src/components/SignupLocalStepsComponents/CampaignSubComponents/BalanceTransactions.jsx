import { useState } from "react";
import Image from 'next/image';
import { Calendar } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import Dropdown from "@/components/CommonComponents/DropdownComp";
import { states, countries } from '../../../data/data';
import InputField from "@/components/CommonComponents/InputField";
import "react-phone-input-2/lib/style.css";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { CreditCard, Banknote, Square, CheckSquare } from 'lucide-react';

// Validation schema using Yup
const validationSchema = Yup.object({
    // email: Yup.string().email('Invalid email address').required('Email is required'),
    // phoneNumber: Yup.string().required('Phone number is required'),
    // firstName: Yup.string().required('First name is required'),
    // lastName: Yup.string().required('Last name is required'),
    // city: Yup.string().required('City is required'),
    // address1: Yup.string().required('Address line 1 is required'),
    // address2: Yup.string().optional(),
    // zipCode: Yup.string().required('Zip code is required'),
    // cardNumber: Yup.string().required('Card number is required').matches(/^\d{16}$/, 'Card number must be 16 digits'),
    // expirationDate: Yup.string().required('Expiration date is required').matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Invalid expiration date (MM/YY)'),
    // securityCode: Yup.string().required('Security code is required').matches(/^\d{3}$/, 'Security code must be 3 digits'),
    // country: Yup.string().required('Country is required'),
    // state: Yup.string().required('State is required'),
});

const BalanceTransactions = ({ onCancel }) => {
    const [selectedCountry, setSelectedCountry] = useState("us");

    // Formik setup
    const formik = useFormik({
        initialValues: {
            email: "",
            phoneNumber: "",
            firstName: "",
            lastName: "",
            city: "",
            address1: "",
            address2: "",
            zipCode: "",
            cardNumber: "",
            expirationDate: "",
            securityCode: "",
            country: "",
            state: "",
        },
        validationSchema,
        onSubmit: (values) => {
            // console.log("Form submitted:", values);
        },
    });

    const [customAmount, setCustomAmount] = useState('');
    const [useCustomAmount, setUseCustomAmount] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [selectedAmount, setSelectedAmount] = useState(null);

    const presetAmounts = [500, 5000, 25000, 50000, 100000];

    const handleAmountSelect = (amount) => {
        setSelectedAmount(amount);
        setUseCustomAmount(false);
        setCustomAmount(''); // Clear custom amount when selecting preset
    };

    const handleCustomAmountChange = (e) => {
        let value = e.target.value;

        // Remove dollar sign for processing (if present)
        const numericValue = value.replace(/\$/g, '');

        // Only allow numbers and empty string
        if (numericValue === '' || /^[0-9\b]+$/.test(numericValue)) {
            setCustomAmount(numericValue);
            setUseCustomAmount(true);
            setSelectedAmount(null); // Clear preset selection
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const amount = useCustomAmount ? customAmount : selectedAmount;

        if (!amount || isNaN(amount)) {
            alert('Please select or enter a valid amount');
            return;
        }

        if (!paymentMethod) {
            alert('Please select a payment method');
            return;
        }

        // Process payment here


        // Reset form after submission (optional)
        setSelectedAmount(null);
        setCustomAmount('');
        setUseCustomAmount(false);
        setPaymentMethod('card');
    };

    const getDisplayAmount = () => {
        if (useCustomAmount && customAmount) {
            return Number(customAmount).toLocaleString();
        } else if (selectedAmount) {
            return selectedAmount.toLocaleString();
        }
        return '0.00';
    };
    return (
        <>
            <div className="w-full mx-auto relative   flex flex-row gap-3">
                <div className="w-full ">
                    <div className="w-full">
                        <div className="bg-white rounded-tl-[10px] rounded-tr-[10px] p-4">
                            <div className="w-full">
                                <h1 className="text-2xl font-bold mb-6">Credit payment</h1>

                                <div className="w-full">
                                    {/* Step 1: Select amount */}
                                    <div className="mb-8">
                                        <div className="flex items-center gap-[6px] mb-[19px]">
                                            <span className="text-blue-600 font-bold flex items-center justify-center size-[22px] rounded-full bg-[#EDEFFF]">1</span>
                                            <h3 className="campaign_label">Select amount to credit your account</h3>
                                        </div>
                                        <div className="flex flex-wrap gap-3 mb-4">
                                            {presetAmounts.map((amount) => (
                                                <button
                                                    type="button"
                                                    key={amount}
                                                    onClick={() => handleAmountSelect(amount)}
                                                    className={`px-[8px] py-[4px] border rounded-[20px] transition-colors ${selectedAmount === amount && !useCustomAmount
                                                        ? 'bg-[#D1E7FF] border-blue-500 text-blue-600'
                                                        : ' bg-[#EEF2FF]'
                                                        }`}
                                                >
                                                    ${amount.toLocaleString()}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="flex items-center mb-2">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setUseCustomAmount(!useCustomAmount);
                                                    if (useCustomAmount) {
                                                        setCustomAmount('');
                                                    } else {
                                                        setSelectedAmount(null);
                                                    }
                                                }}
                                                className="flex items-center focus:outline-none"
                                            >
                                                {useCustomAmount ? (
                                                    <CheckSquare className="h-5 w-5 mr-2 text-blue-500" />
                                                ) : (
                                                    <Square className="h-5 w-5 mr-2 text-gray-400" />
                                                )}
                                                <span className="text-gray-700">Enter a custom amount</span>
                                            </button>
                                        </div>

                                        {useCustomAmount && (
                                            <div className="mt-2 relative">
                                                <input
                                                    type="text"
                                                    value={customAmount ? `$${customAmount}` : ''}
                                                    onChange={handleCustomAmountChange}
                                                    placeholder="Enter amount"
                                                    className="w-full pl-[11px] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-bgBlue focus:border-transparent"
                                                    inputMode="numeric"
                                                    onFocus={(e) => {
                                                        if (!customAmount) {
                                                            e.target.value = '$';
                                                        }
                                                    }}
                                                    onBlur={(e) => {
                                                        if (!customAmount) {
                                                            e.target.value = '';
                                                        }
                                                    }}
                                                />
                                                {/* <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none">
                                                    $
                                                </span> */}
                                            </div>
                                        )}
                                    </div>

                                    {/* Step 2: Payment method */}
                                    <div className="mb-6">

                                        <div className="flex items-center gap-[6px] mb-[19px]">
                                            <span className="text-blue-600 font-bold flex items-center justify-center size-[22px] rounded-full bg-[#EDEFFF]">2</span>
                                            <h3 className="campaign_label">Credit payment</h3>
                                        </div>
                                        <div className="space-y-3">
                                            <button
                                                type="button"
                                                onClick={() => setPaymentMethod('card')}
                                                className={`w-full flex items-center p-4 border rounded-lg transition-colors ${paymentMethod === 'card'
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-200 hover:bg-gray-50'
                                                    }`}
                                            >
                                                <CreditCard className="mr-3 h-5 w-5" />
                                                <span>Card</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setPaymentMethod('bank')}
                                                className={`w-full flex items-center p-4 border rounded-lg transition-colors ${paymentMethod === 'bank'
                                                    ? 'border-blue-500 bg-blue-50'
                                                    : 'border-gray-200 hover:bg-gray-50'
                                                    }`}
                                            >
                                                <Banknote className="mr-3 h-5 w-5" />
                                                <span>US bank account</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card details */}
                            <div className="mt-[16px] w-full">

                                <div className="flex items-center flex-wrap justify-center w-full gap-4 mt-4">
                                    <div className="flex items-center flex-wrap justify-start w-full gap-4 mt-4">
                                        {/* Card Number */}
                                        <div className="w-full sm:max-w-[466px]">
                                            <label className="label">Card number</label>
                                            <div
                                                className={`relative w-full flex items-center justify-between py-[10px] sm:mt-[10px] mt-[7px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${formik.touched.cardNumber && formik.errors.cardNumber
                                                    ? "border-red-600"
                                                    : "border-borderColor"
                                                    }`}
                                                style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                                            >
                                                <input
                                                    type="text"
                                                    className="bg-transparent w-full focus:outline-none"
                                                    placeholder="1234 1234 1234 1234"
                                                    name="cardNumber"
                                                    value={formik.values.cardNumber}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                />
                                                <div className="flex gap-1 ml-2 w-full items-end justify-end">
                                                    <Image src="/img/paypal.svg" alt="Check" width={16} height={16} className="w-[35px] h-[22px]" />
                                                    <Image src="/img/Mastercard.png" alt="Check" width={16} height={16} className="w-[35px] h-[22px]" />
                                                    <Image src="/img/Visa (1).png" alt="Check" width={16} height={16} className="w-[35px] h-[22px]" />
                                                    <Image src="/img/American_express@3x.svg" alt="Check" width={16} height={16} className="w-[35px] h-[22px]" />
                                                </div>
                                            </div>
                                            {formik.touched.cardNumber && formik.errors.cardNumber ? (
                                                <div className="text-red-500 text-sm">{formik.errors.cardNumber}</div>
                                            ) : null}
                                        </div>

                                        <div className="w-full sm:max-w-[264px]">
                                            <label className="label">Expiration date</label>
                                            <div
                                                className={`relative w-full flex items-center justify-between py-[10px] sm:mt-[10px] mt-[7px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${formik.touched.expirationDate && formik.errors.expirationDate
                                                    ? "border-red-600"
                                                    : "border-borderColor"
                                                    }`}
                                                style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                                            >
                                                <input
                                                    type="text"
                                                    className="bg-transparent w-full focus:outline-none"
                                                    placeholder="MM / YY"
                                                    name="expirationDate"
                                                    value={formik.values.expirationDate}
                                                    onChange={(e) => {

                                                        let value = e.target.value.replace(/\D/g, "");
                                                        if (value.length > 2) {
                                                            value = value.slice(0, 2) + " / " + value.slice(2, 4);
                                                        }
                                                        formik.setFieldValue("expirationDate", value);
                                                    }}
                                                    onBlur={formik.handleBlur}
                                                    maxLength={7}
                                                />
                                                <Calendar size={16} className="text-gray-400" />
                                            </div>
                                            {formik.touched.expirationDate && formik.errors.expirationDate ? (
                                                <div className="text-red-500 text-sm">{formik.errors.expirationDate}</div>
                                            ) : null}
                                        </div>
                                        <div className="w-full sm:max-w-[185px]">
                                            <label className="label">Security code</label>
                                            <div
                                                className={`relative w-full flex items-center justify-between py-[10px] sm:mt-[10px] mt-[7px] px-[13px] text-sm font-medium outline-none border rounded-[9px] focus:border-[2px] focus:ring-bgFocusBlue focus:border-bgFocusBlue ${formik.touched.securityCode && formik.errors.securityCode
                                                    ? "border-red-600"
                                                    : "border-borderColor"
                                                    }`}
                                                style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                                            >
                                                <input
                                                    type="text"
                                                    className="bg-transparent w-full focus:outline-none"
                                                    placeholder="CVC"
                                                    name="securityCode"
                                                    value={formik.values.securityCode}
                                                    onChange={formik.handleChange}
                                                    onBlur={formik.handleBlur}
                                                />
                                                <Image src="/img/Security_code.png" alt="Check" width={16} height={16} className="w-[20px] h-[16px]" />
                                            </div>
                                            {formik.touched.securityCode && formik.errors.securityCode ? (
                                                <div className="text-red-500 text-sm">{formik.errors.securityCode}</div>
                                            ) : null}
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <p className="text-[#7C7C7C] text-sm max-w-[760px] mt-[9px]">
                                By providing your card information, you allow Teevd Advertising, Inc. to charge your card for future payments in accordance with their terms.
                            </p>

                            {/* Billing info */}
                            <div className="w-full flex items-st justify-center gap-[15px] flex-col mt-[33px]">
                                <div className="flex items-center gap-[6px]">
                                    <span className="text-blue-600 font-bold flex items-center justify-center size-[22px] rounded-full bg-[#EDEFFF]">3</span>
                                    <h3 className="campaign_label">Billing info</h3>
                                </div>

                                {/* Row 1 */}
                                <div className="w-full flex flex-col md:flex-row gap-[15px]">
                                    <InputField
                                        label="First Name"
                                        id="firstName"
                                        name="firstName"
                                        placeholder="First name"
                                        value={formik.values.firstName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.errors.firstName}
                                        touched={formik.touched.firstName}
                                    />
                                    <InputField
                                        label="Last Name"
                                        id="lastName"
                                        name="lastName"
                                        placeholder="Last name"
                                        value={formik.values.lastName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.errors.lastName}
                                        touched={formik.touched.lastName}
                                    />
                                </div>

                                {/* Row 2 */}
                                <div className="w-full flex flex-col md:flex-row gap-[15px]">
                                    <InputField
                                        label="Email"
                                        id="email"
                                        name="email"
                                        placeholder="Email"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.errors.email}
                                        touched={formik.touched.email}
                                    />
                                    <div className="items-start justify-start flex basic_information_Input_feilds w-full flex-col gap-[6px] mt-[4px]">
                                        <PhoneInput
                                            country={selectedCountry}
                                            onlyCountries={["us"]}
                                            onChange={(phone, { countryCode }) => {
                                                formik.setFieldValue("phoneNumber", phone);
                                                setSelectedCountry(countryCode);
                                            }}
                                            inputClass={`!h-[40px] !w-full !text-sm !font-medium !border !rounded-[9px] focus:!border-[2px] ${formik.touched.phoneNumber && formik.errors.phoneNumber
                                                ? "!border-red-600"
                                                : "!border-borderColor"
                                                }`}
                                            containerClass="w-full rounded-[9px] mt-[26px]"
                                            flagClass="!w-[26px] !h-[16px]"
                                            style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
                                        />
                                        {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
                                            <div className="text-red-500 text-sm">{formik.errors.phoneNumber}</div>
                                        ) : null}
                                    </div>
                                </div>

                                {/* Row 3 */}
                                <div className="w-full flex flex-col md:flex-row gap-[15px]">
                                    <div className="w-full">
                                        <Dropdown
                                            label="Country or region"
                                            placeholder="Select country"
                                            options={countries}
                                            selectedValue={formik.values.country}
                                            onSelect={(value) => formik.setFieldValue("country", value)}
                                            className={`w-full ${formik.touched.country && formik.errors.country
                                                ? "border-red-600"
                                                : "border-borderColor"
                                                }`}
                                        />
                                        {formik.touched.country && formik.errors.country ? (
                                            <div className="text-red-500 text-sm">{formik.errors.country}</div>
                                        ) : null}
                                    </div>
                                    <InputField
                                        label="City"
                                        id="city"
                                        name="city"
                                        placeholder="Enter your city"
                                        value={formik.values.city}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.city && formik.errors.city}
                                        touched={formik.touched.city}
                                    />
                                </div>

                                {/* Row 4 */}
                                <div className="w-full flex flex-col gap-[15px]">
                                    <InputField
                                        label="Address line 1"
                                        id="address1"
                                        name="address1"
                                        placeholder="Enter address"
                                        value={formik.values.address1}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.address1 && formik.errors.address1}
                                        touched={formik.touched.address1}
                                    />
                                    <InputField
                                        label="Address line 2"
                                        id="address2"
                                        name="address2"
                                        placeholder="Apt., suite, unit number, etc."
                                        value={formik.values.address2}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.address2 && formik.errors.address2}
                                        touched={formik.touched.address2}
                                    />
                                </div>

                                {/* Row 5 */}
                                <div className="w-full flex flex-col md:flex-row gap-[15px]">
                                    <div className="w-full">
                                        <Dropdown
                                            label="State"
                                            placeholder="Select state"
                                            options={states}
                                            selectedValue={formik.values.state}
                                            onSelect={(value) => formik.setFieldValue("state", value)}
                                            className={`w-full ${formik.touched.state && formik.errors.state
                                                ? "border-red-600"
                                                : "border-borderColor"
                                                }`}
                                        />
                                        {formik.touched.state && formik.errors.state ? (
                                            <div className="text-red-500 text-sm">{formik.errors.state}</div>
                                        ) : null}
                                    </div>
                                    <InputField
                                        label="Zip Code"
                                        id="zipCode"
                                        name="zipCode"
                                        placeholder="Enter zip code"
                                        value={formik.values.zipCode}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        error={formik.touched.zipCode && formik.errors.zipCode}
                                        touched={formik.touched.zipCode}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full border-t flex flex-wrap items-end justify-between gap-4 px-[24px] py-[20px] bg-[#FCFCFD]" style={{ borderRadius: "0 0 10px 10px" }}>
                        <div className="flex items-start flex-col gap-[3px] invisible">
                            <h3 className="text-[16px] font-semibold text-bgBlue">Total Payment</h3>
                            <h3 className="text-[16px] font-semibold">$50</h3>
                        </div>
                        <div className="flex gap-[11px]">
                            <button
                                onClick={onCancel}
                                type="button"
                                className="w-[81px] h-[42px] outline-none font-sm font-medium bg-white text-[#10213C] border border-[#D0D5DD] rounded-[10px]"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-[#054CCE] w-[231px] h-[42px] outline-none font-sm font-medium text-white rounded-[10px]"
                                onClick={formik.handleSubmit}
                            >
                                Confirm & Publish campaign
                            </button>
                        </div>
                    </div>
                </div>

                <div className="w-full bg-gray-50 lg:order-2  h-fit  order-1 shadow-lg py-[19px] px-[20px] rounded-[11px] lg:max-w-[377px] sticky top-0 right-0">
                    <div className=" rounded-lg  p-6">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Payment method</span>
                                <span className="font-medium">
                                    {paymentMethod === 'card' ? 'Credit card' : 'US bank account'}
                                </span>
                            </div>

                            {/* <div className="flex justify-between">
                                <span className="text-gray-600">Total number</span>
                                <span className="font-medium">1</span>
                            </div> */}

                            <div className="border-t border-gray-200 pt-4 mt-4">
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>${getDisplayAmount()}</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleSubmit}
                                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors mt-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                disabled={!(useCustomAmount ? customAmount : selectedAmount)}
                            >
                                Complete Payment
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BalanceTransactions;