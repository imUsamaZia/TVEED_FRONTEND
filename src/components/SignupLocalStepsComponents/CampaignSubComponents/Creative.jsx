"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import {
  uploadVideoCreative,
  getUploadedVideos,
} from "@/api/Strategy/strategy.api";
import Cookies from "js-cookie";
import { X } from "lucide-react";
import { useRouter } from "next/router";

const Creative = ({
  setSeletedVideo,
  videoUrl,
  videoFile,
  setFieldValue,
  setTouched,
  setFieldError,
  errors,
  campaignId,
  isStrategyMode,
  touched,
  uploadingVideoCreative,
  setUploadingVideoCreative,
  strategyId,
}) => {
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadFailed, setUploadFailed] = useState(false);
  const [Remove, setRemove] = useState(false);
  const [uploadProgresss, setUploadProgress] = useState(0);
  const [existingVideos, setExistingVideos] = useState([]);
  const [filesToUpload, setFilesToUpload] = useState([]);
  const token = Cookies.get("token");
  const fileInputRef = useRef(null);
  const router = useRouter();
  const [fromCampaignCreateFlag, setFromCampaignCreateFlag] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { id } = router.query;
  const effectiveCampaignId = campaignId || id;
  console.log("effectiveCampaignId", effectiveCampaignId);
  useEffect(() => {
    if (router.isReady) {
      setFromCampaignCreateFlag(router.query.fromCampaignCreate === "true");
    }
  }, [router.isReady, router.query]);

  useEffect(() => {
    if (strategyId && Array.isArray(videoUrl) && videoUrl.length > 0) {
      setExistingVideos(videoUrl);
      setFieldValue("videoUrl", videoUrl);
      setTouched({ videoUrl: false }, false);
      setFieldError("videoUrl", undefined);
      return;
    }

  if (
  effectiveCampaignId &&
  existingVideos.length === 0 &&
  !Remove
) {
  const fetchUploadedVideos = async () => {
    try {
      const response = await getUploadedVideos(token, effectiveCampaignId);

      const apiVideos =
        response?.data?.data?.results?.creative || [];

      if (apiVideos.length > 0) {
        setExistingVideos(apiVideos);
        setFieldValue("videoUrl", apiVideos);
        setTouched({ videoUrl: false }, false);
        setFieldError("videoUrl", undefined);
      }
    } catch (error) {
      console.error("Error fetching uploaded videos:", error);
    }
  };

  fetchUploadedVideos();
}


  }, [
    strategyId,
    effectiveCampaignId,
    token,
    videoUrl,
    setFieldValue,
    setTouched,
    errors,
    fromCampaignCreateFlag,
  ]);

  const handleRemoveFile = (url) => {
    const updatedVideos = existingVideos.filter((v) => v !== url);
    setExistingVideos(updatedVideos);
    setFieldValue("videoUrl", updatedVideos);

    if (updatedVideos.length === 0) {
      setRemove(true);
      setSeletedVideo(null);
      setFieldValue("videoFile", null);
      setUploadSuccess(false);
      setUploadFailed(false);
      setUploadProgress(0);
      setFilesToUpload([]);
      setTouched({ videoUrl: true }, false);
    } else {
      setTouched({ videoUrl: false }, false);
      setFieldError("videoUrl", undefined);
    }
  };

  const uploadVideo = async (files) => {
    setUploadingVideoCreative(true);
    setUploadSuccess(false);
    setUploadFailed(false);

    let realProgress = 0;
    let targetProgress = 0;
    let visualProgress = 0;

    const smoothInterval = setInterval(() => {
      if (visualProgress < targetProgress) {
        visualProgress += 1;
        setUploadProgress(Math.floor(visualProgress));
      }
    }, 150);

    try {
      const payload = new FormData();
      files.forEach((file) => {
        payload.append("CreativeUploader", file);
      });

      const response = await uploadVideoCreative(
        token,
        payload,
        (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          targetProgress = Math.min(percent * 0.9, 90);
        }
      );

      clearInterval(smoothInterval);
      realProgress = Math.min(targetProgress, 90);

      if (/^4\d{2}$/.test(response?.status)) {
        setUploadFailed(true);
      } else if (/^2\d{2}$/.test(response?.status)) {
        let simulatedProgress = realProgress;

        const interval = setInterval(() => {
          simulatedProgress += 2;
          if (simulatedProgress >= 100) {
            clearInterval(interval);
            setUploadProgress(100);
            setUploadSuccess(true);

            const uploadedUrls = Array.isArray(videoUrl) ? [...videoUrl] : [];
            let newUrls = response?.data?.data?.results?.url;
            if (newUrls) {
              if (Array.isArray(newUrls)) {
                uploadedUrls.push(...newUrls);
              } else if (newUrls) {
                uploadedUrls.push(newUrls);
                console.log("urls", newUrls);
              }
            } else {
            }

            setExistingVideos(uploadedUrls);
            setFieldValue("videoUrl", uploadedUrls);
            setFieldValue("videoFile", files);
            setTouched({ videoUrl: false }, false);
            setFieldError("videoUrl", undefined);
            setFilesToUpload([]);
          } else {
            setUploadProgress(simulatedProgress);
          }
        }, 150);
      }
    } catch (error) {
      setUploadFailed(true);
    } finally {
      setUploadingVideoCreative(false);
    }
  };
  const validateFiles = async (files) => {
    const maxSize = 1 * 1024 * 1024 * 1024;
    const validVideoTypes = ["video/mp4", "video/quicktime"];
    const validVideoExt = ["mp4", "mov"];

    const checkVideoMetadata = (file) => {
      return new Promise((resolve) => {
        const video = document.createElement("video"); 
        video.preload = "metadata";

        video.onloadedmetadata = () => {
          window.URL.revokeObjectURL(video.src);
          resolve({
            duration: video.duration,
            width: video.videoWidth,
            height: video.videoHeight,
          });
        };

        video.onerror = () => resolve(null);
        video.src = URL.createObjectURL(file);
      });
    };

    const validFiles = [];

    for (const file of files) {
      const ext = (file.name.split(".").pop() || "").toLowerCase();

      /* 1️⃣ Size check */
      if (file.size > maxSize) {
        setErrorMessage(
          `${file.name} exceeds 1GB size limit. Please upload a smaller file.`
        );
        continue;
      }

      /* 2️⃣ Format check (FIRST) */
      if (
        file.type.startsWith("video/") &&
        (!validVideoExt.includes(ext) || !validVideoTypes.includes(file.type))
      ) {
        setErrorMessage(
          `${file.name} this format of the file is not allowed`
        );
        continue;
      }

      /* 3️⃣ Video-specific validations */
      if (file.type.startsWith("video/")) {
        const metadata = await checkVideoMetadata(file);

        if (!metadata) {
          setErrorMessage("Unable to read video metadata.");
          continue;
        }

        /* Duration */
        if (Math.round(metadata.duration) > 35) {
          setErrorMessage(
            `${file.name} duration exceeds 35 seconds. Please upload a shorter video.`
          );
          continue;
        }

        /* Dimensions */
        const { width, height } = metadata;
        const validDimensions =
          (width === 1920 && height === 1080) ||
          (width === 1280 && height === 768) ||
          (width === 1280 && height === 800) ||
          (width === 1280 && height === 960) ||
          (width === 1440 && height === 900) ||
          (width === 1080 && height === 1920);

        if (!validDimensions) {
          setErrorMessage(
            "Video dimensions must be (1920x1080 or  1280x768 or 1280x800 or 1280x960 or 1440x900 or 1080x1920)."
          );
          continue;
        }
      }

      validFiles.push(file);
    }

    return validFiles;
  };

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files);
    const validFiles = await validateFiles(files);

    if (validFiles.length > 0) {
      setErrorMessage("");
      setFilesToUpload(validFiles);
      await uploadVideo(validFiles);
    }
  };


  // Remove the alert-based error handling from handleDrop
  const handleDrop = async (event) => {
    event.preventDefault();

    const files = Array.from(event.dataTransfer.files);
    const validFiles = await validateFiles(files);

    if (validFiles.length > 0) {
      setErrorMessage("");
      setFilesToUpload(validFiles);
      await uploadVideo(validFiles);
    }
  };


  const handleDragOver = (event) => event.preventDefault();

  const handleContainerClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAddMoreClick = (e) => {
    e.stopPropagation();
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const hasVideos = Array.isArray(existingVideos) && existingVideos.length > 0;

  return (
    <div
      className={`w-full p-5 rounded-lg flex items-center mt-[16px] justify-center flex-col gap-[9px] border-[2px] border-dashed border-[#1849d654] cursor-pointer ${uploadingVideoCreative && "cursor-not-allowed"
        }`}
      onClick={!hasVideos ? handleContainerClick : undefined}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      disabled={uploadingVideoCreative}
      name="videoFile"
    >
      {/* File input - Always in DOM but hidden */}
      <input
        ref={fileInputRef}
        type="file"
        name="videoFile"
        className="hidden"
        onChange={handleFileChange}
        accept="image/jpeg,image/jpg,image/png,image/gif,video/mp4,video/quicktime"
        multiple
        disabled={uploadingVideoCreative}
      />

      {/* Show uploader UI when no videos exist */}
      {!hasVideos && (
        <>
          <Image
            src="/img/uploaded.png"
            alt="file upload"
            width={23}
            height={23}
            className="w-[35px]"
          />
          <div className="flex items-center gap-[5px]">
            <p className="text-headingColor text-[14px] font-normal">
              Drag your file(s) or{" "}
            </p>
            <div className="text-bgBlue outline-none text-[14px] font-medium cursor-pointer">
              <label htmlFor="fileInput">
                <p>Browse</p>
              </label>
            </div>
          </div>
          <p className="text-textColor text-center text-[14px] font-normal">
            Your videos will remain private until the campaign is published.
          </p>
          {/* {errorMessage && (
            <p className="mt-2 text-center text-red-600 font-medium">
              {errorMessage}
            </p>
          )} */}
        </>
      )}

      {/* Upload Button - Show when no videos exist */}
      {!hasVideos && (
        <div className="w-full flex items-center sm:flex-row flex-col justify-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleContainerClick(e);
            }}
            className={`text-white flex items-center gap-[6px] bg-[#054CCE] py-[10px] px-[16px] outline-none font-sm font-medium rounded-[10px] ${uploadingVideoCreative && "cursor-not-allowed"
              }`}
            disabled={uploadingVideoCreative}
          >
            {!uploadingVideoCreative && (
              <Image
                src="/img/Upload_creative.svg"
                alt="Arrow Down"
                width={16}
                height={16}
                className="size-[20px] mt-[2px] transform transition-transform"
              />
            )}
            {uploadingVideoCreative && <span className="loader"></span>}
            <p>
              {uploadingVideoCreative ? "Uploading Videos" : "Upload creatives"}
            </p>
          </button>
        </div>
      )}

      {/* Error message */}
      {uploadFailed && !uploadingVideoCreative && (
        <p className="mt-1 text-center text-red-600 font-medium">
          Something went wrong while uploading files!
        </p>
      )}

      {/* Show video previews */}
      {/* Show video previews */}
      {hasVideos && (
        <div className="w-full">
          <div
            className="pt-4 w-full max-h-[350px] overflow-y-auto flex flex-wrap gap-5 justify-center px-2"
            style={{ scrollbarWidth: "thin" }}
          >
            {existingVideos.map((media, index) => {
              let mediaUrl;
              if (media?.url) {
                mediaUrl = media.url;
              } else if (media && Array.isArray(media)) {
                mediaUrl = media.map((item) => item?.mediaUploadUrl); // go inside mediaUploadUrl
              } else {
                if (media.mediaUploadUrl) {
                  mediaUrl = media.mediaUploadUrl?.url;
                } else {
                  mediaUrl = media;
                }
              }
              /*mediaUrl = typeof media === "string" ? media : media?.url;
                console.log("mediaUrl1", mediaUrl);
                */

              console.log("mediaUrl", mediaUrl);
              const isVideo = mediaUrl?.match(/\.(mp4|mov)$/i);
              return (
                <div
                  key={index}
                  className="relative flex flex-col items-center justify-center w-full max-w-[300px] mx-auto"
                >
                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(media)}
                    className="absolute top-[-10px] right-[-10px] bg-red-600 hover:bg-red-800 text-white rounded-full p-1 shadow-md z-10"
                  >
                    <X size={18} />
                  </button>

                  {isVideo ? (
                    <video
                      controls
                      src={mediaUrl}
                      className="mt-2 w-full max-w-md rounded-lg"
                    />
                  ) : (
                    <img
                      src={mediaUrl}
                      alt={`uploaded-media-${index}`}
                      className="mt-2 w-full max-w-md rounded-lg object-cover"
                    />
                  )}
                </div>
              );
            })}

            {/* Sticky Add More Button */}
            <div className="w-full sticky bottom-[-11px] z-50 bg-white py-[9px] flex justify-end shadow-md mt-3">
              <button
                type="button"
                className="bg-bgBlue text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                onClick={handleAddMoreClick}
                disabled={uploadingVideoCreative}
              >
                Add More
              </button>
            </div>
          </div>
        </div>
      )}

      {uploadingVideoCreative && (
        <div className="w-full mt-4 sticky bottom-[-11px] z-50">
          <span className="mt-5">{uploadProgresss}% uploaded</span>
          <div className="w-full bg-gray-200 rounded-full dark:bg-gray-700">
            <div
              className="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full"
              style={{
                width: `${uploadProgresss}%`,
                height: "10px",
              }}
            ></div>
          </div>
        </div>
      )}
      {errorMessage && (
        <div className="w-full mt-3">
          <p className="text-center text-red-600 font-medium">
            {errorMessage}
          </p>
        </div>
      )}

      {errors.videoUrl && touched.videoUrl && (
        <p className="error_text">{errors.videoUrl}</p>
      )}
    </div>
  );
};

export default Creative;
