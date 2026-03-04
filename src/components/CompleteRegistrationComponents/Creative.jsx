import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import TeevdMainHeading from "@/components/CompleteRegistrationComponents/TeevdMainHeading";
import CommonButton from "./CommonButton";
import { useFormik } from "formik";
import { CreativeSchema } from "@/schemas";
import { successMessagesEnums } from "@/enums/successMessages.enum";
import { X } from "lucide-react";

const Creative = ({
  onSave,
  onCancel,
  formData,
  hadleSubmitData,
  uploadSuccess,
  setUploadSuccess,
  uploadFailed,
  setUploadFailed,
  uploadProgresss,
  setUploadProgress,
  uploadingVideoCreative,
  uploadVideo,
  isLoading,
  setFormData,
}) => {
 const uploadedFiles = (formData.Creative?.url || []).map((item) => {
  const url =
    typeof item === "string"
      ? item
      : item.url || item.externalCreativeUrl;

  const name = url?.split("/").pop() || "unknown";
  const isVideo = url?.endsWith(".mp4") || url?.endsWith(".mov");

  return {
    name,
    type: isVideo ? "video/mp4" : "image/jpeg",
    preview: url,
    url,
  };
});

  const [fileErrors, setFileErrors] = useState({});
  const [hideImgUploadSection, setHideImgUploadSection] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const options = [
    {
      id: "yes",
      label: "Yes",
      icon: "/img/file_upload.svg",
    },
    {
      id: "no",
      label: "No",
      icon: "/img/no_uplaod.png",
    },
  ];

  const formik = useFormik({
    initialValues: {
      selectedOption: "yes",
      files: uploadedFiles,
    },
    validationSchema: CreativeSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      hadleSubmitData(
        onSave,
        values,
        successMessagesEnums.Auth.REGISTER.infoAdded,
        successMessagesEnums.Auth.REGISTER.creative,
        uploadedFiles
      );
    },
  });

  const { values, errors, touched, handleSubmit, setFieldValue } = formik;

  const handleOptionChange = (option) => {
    if (uploadingVideoCreative) return;
    setFieldValue("selectedOption", option);

    if (option === "no") {
      // setUploadedFiles([]);    
      setFileErrors({});
      setHideImgUploadSection(true);
    } else {
      setHideImgUploadSection(false);
    }
  };

  const validateFile = (selectedFile) => {
    if (selectedFile.size > 1024 * 1024 * 1024) {
      return "❌ File size should not exceed 1 GB.";
    }

    const imageFormats = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
    // const imageFormats = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
    // const videoFormats = ["video/mp4", "video/quicktime"];

    if (selectedFile.type.startsWith("image/")) {
      if (!imageFormats.includes(selectedFile.type)) {
        return "❌ Image must be in JPG, JPEG, PNG, or GIF format.";
      }
      return null;
    }

    if (selectedFile.type.startsWith("video/")) {
      return new Promise((resolve) => {
        const extension = selectedFile.name.split(".").pop().toLowerCase();
        const allowedExtensions = ["mp4", "mov"];

        // ✅ FORMAT CHECK FIRST (USING EXTENSION)
        if (!allowedExtensions.includes(extension)) {
          resolve("❌ This file format is not allowed. Only MP4 and MOV are accepted.");
          return;
        }

        const video = document.createElement("video");
        video.preload = "metadata";

        video.onloadedmetadata = () => {
          URL.revokeObjectURL(video.src);

          const duration = Math.round(video.duration);
          if (duration > 35) {
            resolve("⏳ Video length must not exceed 35 seconds.");
            return;
          }

          const { videoWidth, videoHeight } = video;

          const validDimensions =
            (videoWidth === 1920 && videoHeight === 1080) ||
            (videoWidth === 1280 && videoHeight === 768) ||
            (videoWidth === 1280 && videoHeight === 800) ||
            (videoWidth === 1280 && videoHeight === 960) ||
            (videoWidth === 1440 && videoHeight === 900) ||
            (videoWidth === 1080 && videoHeight === 1920);

          if (!validDimensions) {
            resolve(
              "📐 Video dimensions must be (1920x1080 or  1280x768 or 1280x800 or 1280x960 or 1440x900 or 1080x1920)."
            );
            return;
          }

         
          resolve(null);
        };

        // video.onerror = () => {
        //   resolve("❌ Unable to read video metadata.");
        // };

        video.src = URL.createObjectURL(selectedFile);
      });
    }


    return "❌ Only images (JPG, JPEG, PNG, GIF) and videos (MP4, MOV) are allowed.";
  };

  const handleFileChange = async (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (!selectedFiles.length) return;

    let validFiles = [];
    let newErrors = {};

    for (const file of selectedFiles) {
      const error = await validateFile(file);
      if (error) {
        newErrors[file.name] = error;
      } else {
        validFiles.push({
          file, // raw File object
          name: file.name,
          type: file.type,
          preview: URL.createObjectURL(file), // local preview
          isFromServer: false,
        });
      }
    }

    if (validFiles.length > 0) {
      setFileErrors({}); // 🔥 IMPORTANT FIX

      await uploadVideo(validFiles.map((f) => f.file)); 
      setUploadSuccess(true);
    }

    // Append new valid files to existing list
    // setUploadedFiles((prev) => [...prev, ...validFiles]);
    setFileErrors(newErrors);
  };

  const handleDrop = useCallback(
    async (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const droppedFiles = Array.from(e.dataTransfer.files);
      if (!droppedFiles.length) return;

      let validFiles = [];
      let newFileErrors = {};

      for (const file of droppedFiles) {
        const error = await validateFile(file);
        if (error) {
          newFileErrors[file.name] = error;
        } else {
          validFiles.push({
            file,
            name: file.name,
            type: file.type,
            preview: URL.createObjectURL(file),
            isFromServer: false,
          });
        }
      }

      if (validFiles.length > 0) {
        setFileErrors({}); // 🔥 IMPORTANT FIX

        try {
          await uploadVideo(validFiles.map((f) => f.file));
          setUploadSuccess(true);
        } catch {
          validFiles.forEach((f) => {
            newFileErrors[f.name] = "Failed to upload file";
          });
          setUploadFailed(true);
        }
      }

      // setUploadedFiles((prev) => [...prev, ...validFiles]);
      setFileErrors((prev) => ({ ...prev, ...newFileErrors }));
    },
    [uploadVideo, setUploadSuccess, setUploadFailed]
  );;

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

const handleRemoveFile = (index) => {
  setFormData((prev) => {
    const current = prev.Creative?.url || [];
    const updated = current.filter((_, i) => i !== index);

    return {
      ...prev,
      Creative: {
        ...prev.Creative,
        url: updated,
      },
    };
  });
};



  return (
    <div className="sm:p-6 p-2 bg-gray-50 min-h-screen">
      <div className="max-w-[980px] w-full mx-auto flex items-center justify-center flex-col mt-6">
        <TeevdMainHeading
          onCancel={onCancel}
          headeing="Do you have a creative ready for TV?"
          text="Any video file that you used to promote your business is fine! And if you don't already, we will help!"
        />
        <form
          onSubmit={handleSubmit}
          className="w-full flex items-center bg-white rounded-[10px] justify-center flex-col"
          style={{ boxShadow: "0 1px 20px 0 rgb(0 0 0 / 0.05)" }}
        >
          <div className="w-full mx-auto flex flex-col items-start px-[14px] sm:px-[34px] sm:py-[36px] py-[20px] justify-start gap-[25px]">
            <div className="w-full mx-auto">
              <div className="space-y-2">
                {/* ✅ Yes / No Options */}
                {/* ✅ Show Guidelines when NO is selected */}

                <div className="w-full flex items-center justify-start gap-2">
                  {options.map((option) => (
                    <div
                      key={option.id}
                      className={`flex w-full items-center max-w-[250px] border-[2px] rounded-lg p-3 cursor-pointer ${values.selectedOption === option.id
                        ? "border-bgFocusBlue text-bgFocusBlue"
                        : "border-gray-300 text-[#667085]"
                        } ${uploadingVideoCreative && "cursor-not-allowed"}`}
                      onClick={() => handleOptionChange(option.id)}
                    >
                      <Image
                        src={option.icon}
                        alt={option.label}
                        width={23}
                        height={23}
                        className={`transition-all ${values.selectedOption === option.id
                          ? "filter-blue-tint"
                          : ""
                          }`}
                      />
                      <label
                        htmlFor={option.id}
                        className="ml-3 cursor-pointer"
                      >
                        {option.label}
                      </label>
                    </div>
                  ))}
                </div>
                {values.selectedOption === "no" && (
                  <div className="mt-4 p-4 rounded-lg bg-blue-50 border border-blue-200 text-blue-900">
                    <h4 className="font-semibold mb-2">
                      Before you proceed, please note:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>
                        TEEVD ad dimensions: <b>(1080x1920
                          1280x768
                          1280x800
                          1280x960
                          1440x900
                          1920x1080) px</b> 
                      </li>

                      <li>
                        Video length must be <b>15 seconds</b> or{" "}
                        <b>35 seconds</b>
                      </li>
                      <li>
                        Accepted formats: <b>MP4</b> or <b>MOV</b>
                      </li>
                    </ul>
                    <p className="mt-3 text-red-600 font-medium">
                      You must upload a creative to continue.
                    </p>
                  </div>
                )}
                {/* ✅ Validation Error */}
                {errors.selectedOption && touched.selectedOption && (
                  <p className="text-red-600 text-sm">
                    {errors.selectedOption}
                  </p>
                )}

                {/* ✅ Media Upload Section */}
                {!hideImgUploadSection && (
                  <div
                    className={`w-full transition-all duration-500 ease-in-out ${uploadingVideoCreative && "cursor-not-allowed"
                      }`}
                  >
                    <div className="w-full flex mt-[23px] items-center justify-between">
                      <h3 className="text-[15px] font-medium text-subheadingColor">
                        Media Upload
                      </h3>
                    </div>

                    <div
                      className={`w-full p-5 rounded-lg flex items-center mt-[16px] justify-center flex-col gap-[3px] border-[2px] border-dashed ${isDragging
                        ? "border-blue-500 bg-blue-50"
                        : "border-[#1849d654]"
                        } cursor-pointer ${uploadingVideoCreative && "cursor-not-allowed"
                        }`}
                      onClick={handleBrowseClick}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDrop}
                    >
                      <div className="w-full  flex flex-col items-center justify-center gap-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          className="hidden"
                          multiple
                          accept="image/jpeg,image/jpg,image/png,image/gif,video/mp4,video/quicktime"
                          onChange={handleFileChange}
                          disabled={uploadingVideoCreative}
                        />

                        <Image
                          src="/img/uploaded.png"
                          alt="file upload"
                          width={23}
                          height={23}
                          className="w-[35px]"
                        />

                        <p className="text-headingColor text-[14px] font-normal">
                          Drag your file(s) or{" "}
                          <span className="text-bgBlue">Browse</span>
                        </p>
                        <p className="text-textColor text-[14px] font-normal">
                          Max 1 GB per file. Multiple files supported.
                        </p>
                      </div>

                      {uploadedFiles.length > 0 && (
                        <div className="mt-4 w-full flex flex-wrap gap-4 items-center justify-center">
                          {uploadedFiles.map((file, idx) => (
                            <div key={idx} className="relative">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRemoveFile(idx);
                                }}
                                className="absolute top-[-10px] right-[-10px] bg-red-600 hover:bg-red-800 text-white rounded-full p-1 shadow-md z-10"
                              >
                                <X size={18} />
                              </button>

                              {file.type.startsWith("image/") ? (
                                <Image
                                  src={file.preview}
                                  alt={file.name}
                                  width={250}
                                  height={150}
                                  className="rounded-lg object-contain w-[250px] h-[150px]"
                                />
                              ) : (
                                <video
                                  src={file.preview}
                                  controls
                                  className="rounded-lg object-contain w-[250px] h-[150px]"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {errors.files && touched.files && (
                        <p className="text-red-600 text-sm mt-2">
                          {errors.files}
                        </p>
                      )}

                      {/* ✅ Show file errors */}
                      {Object.keys(fileErrors).length > 0 && (
                        <div className="mt-3">
                          {Object.entries(fileErrors).map(([name, error]) => (
                            <p key={name} className="text-red-600 text-sm">
                              {name}: {error}
                            </p>
                          ))}
                        </div>
                      )}

                      {/* ✅ Progress bar */}
                      {uploadingVideoCreative && (
                        <>
                          <span className="mt-5">
                            {uploadProgresss}% uploaded
                          </span>
                          <div className="w-full bg-gray-200 rounded-full dark:bg-gray-700 ">
                            <div
                              className="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full"
                              style={{
                                width: `${uploadProgresss}%`,
                                height: "10px",
                              }}
                            ></div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <CommonButton
            onCancel={onCancel}
            disabled={
              uploadingVideoCreative ||
              isLoading ||
              (values.selectedOption === "no")
            }
            isLoading={uploadingVideoCreative || isLoading}
          />
        </form>
      </div>
    </div>
  );
};

export default Creative;
