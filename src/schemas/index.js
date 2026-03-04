import * as Yup from "yup";

export const signupSchemas = Yup.object().shape({
  firstName: Yup.string()
    .required("Please enter your first name")
    .matches(/[a-zA-Z]/, "First name must contain letters and cannot be just numbers"),
  lastName: Yup.string()
    .required("Please enter your last name")
    .matches(/[a-zA-Z]/, "Last name must contain letters and cannot be just numbers"),
  email: Yup.string().email().required("Please enter your email"),
 password: Yup.string()
  .required("Please enter your password")
  .min(8, "Password must be at least 8 characters")
  .matches(
    /^(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/,
    "Password must contain at least one special character and one number"
  ),

});

export const loginSchemas = Yup.object({
  email: Yup.string().email().required("Please enter your email"),
  password: Yup.string()
    .required("Please enter your password")
    .test("min-length", "Password must be at least 8 characters", (value) =>
      value ? value.length >= 8 : true
    ),
});

export const BasicInformationSchema = Yup.object().shape({
  firstName: Yup.string()
    .required("First name is required")
    .matches(/[a-zA-Z]/, "First name must contain letters and cannot be just numbers"),
  lastName: Yup.string()
    .required("Last name is required")
    .matches(/[a-zA-Z]/, "Last name must contain letters and cannot be just numbers"),
  phoneNumber: Yup.string()
    .required("Phone number is required")
    .min(7, "Phone number must be at least 7 digits long")
    .max(15, "Phone number must not exceed 15 digits"),
});

export const CreativeSchema = Yup.object().shape({
  selectedOption: Yup.string().required("Please select 'Yes' or 'No'."),
  files: Yup.array()
    .min(1, "Please upload at least one file.")
    .required("Please upload at least one file.")
});


export const CampaignGoalSchema = Yup.object().shape({
  selectedCard: Yup.string().required("Please select one option"),
});

export const BusinessDetailSchema = Yup.object().shape({
  platform: Yup.array()
    .min(1, "Please select at least one platform")
    .required("Please select at least one platform"),
  industry: Yup.string().required("Please select the industry"),
});

export const CompanyInformationSchema = Yup.object().shape({
    companyName: Yup.string().required("Company name is required"),
    companyWebsite: Yup.string()
      .required("Company website is required")
      .url("Please enter a valid website URL"),
    numberOfPeople: Yup.string().required("Please select number of employees"),
    youAre: Yup.string().required("Please select your company type"),
  });

