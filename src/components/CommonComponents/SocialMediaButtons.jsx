import React from 'react'
import Image from 'next/image';
import dynamic from 'next/dynamic';

let LoginSocialFacebook, LoginSocialGoogle;
if (typeof window !== 'undefined') {
    // This code will only execute in the browser
    ({ LoginSocialFacebook, LoginSocialGoogle } = require('reactjs-social-login'));
}
const SocialMediaButtons = () => {
    return (
        <div className="flex gap-4 mb-4 flex-col">

            <LoginSocialGoogle
                className="google"
                client_id="google_id"
                scope="profile email"
                onResolve={(res) => {
                    console.log(res)
                }}
                onReject={(err) => {
                    console.log(err)
                }}
            >
                <button className="flex-1 w-full border border-[#64748b] rounded-lg py-2 px-4 flex items-center justify-center gap-2 text-gray-700">
                    <span className="flex gap-1">
                        <Image
                            src="/img/google.svg"
                            width={20}
                            height={20}
                            alt="Google"
                            className=""
                        />
                        Google
                    </span>
                </button>
            </LoginSocialGoogle>
            <LoginSocialFacebook
                appId="facebook_id"
                scope="public_profile,email"
                onResolve={(res) => {
                    console.log(res)
                }}
                onReject={(err) => {
                    console.log(err)
                }}
            >


                <button className="flex-1 border w-full border-[#64748b] rounded-lg py-2 px-4 flex items-center justify-center gap-2 text-gray-700">
                    <span className="flex gap-1">
                        <Image
                            src="/img/facebook.svg"
                            width={20}
                            height={20}
                            alt="Microsoft"
                            className=""
                        />
                        Facebook
                    </span>
                </button>
            </LoginSocialFacebook>

        </div>
    )
}


export default dynamic(() => Promise.resolve(SocialMediaButtons), { ssr: false })