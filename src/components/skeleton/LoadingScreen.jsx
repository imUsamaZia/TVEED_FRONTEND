import React from "react";

const LoadingScreen = () => {
    return (
        <div className="w-full">
            <div className="flex flex-col items-center justify-center gap-6 py-10 relative">
                <div className="relative m-2 mb-10 flex h-40 w-40 items-center justify-center">
                    <div
                        className="absolute h-3/4 w-3/4 animate-ping-staggered rounded-full border border-black"
                        style={{ animationDelay: "0s" }}
                    />
                    <div
                        className="absolute h-2/4 w-2/4 animate-ping-staggered rounded-full border  border-black"
                        style={{ animationDelay: "0.5s" }}
                    />
                    <div
                        className="absolute h-1/4 w-1/4 animate-ping-staggered rounded-full border border-black"
                        style={{ animationDelay: "1s" }}
                    />
                </div>

            </div>
        </div>
    );
};

export default LoadingScreen;
