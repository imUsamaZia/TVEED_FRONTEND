import React from 'react'
import { motion, AnimatePresence } from "framer-motion";
import Image from 'next/image';

const WebTracking = ({ tracking, setTracking }) => {
  const closeModal = (e) => {
    if (e.target === e.currentTarget) {
      setTracking(false);
    }
  };

  const platforms = [
    { id: 'manual', name: 'Manual (javascript)', icon: 'JS', isText: true },
    { id: 'shopify', name: 'Shopify', icon: '/img/pngwing.com (2).png' },
    { id: 'woocommerce', name: 'Woocommerce', icon: '/img/pngwing.com (3).png' },
    { id: 'gtm', name: 'Google Tag Manager', icon: '/img/pngwing.com (4).png' },
    { id: 'wordpress', name: 'Wordpress', icon: '/img/pngwing.com (5).png' }
  ];

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center flex items-center justify-center flex-col gap-2">
        <h3 className="text-lg font-medium text-gray-900">No transactions</h3>
        <p className="text-gray-500">You don't have any transactions yet.</p>
        <button
          onClick={() => setTracking(true)}
          className="bg-bgBlue w-full text-white text-sm font-semibold px-[10px] py-[10px] rounded-lg flex items-center justify-center"
        >
          Subscribe
        </button>

        <AnimatePresence>
          {tracking && (
            <div
              onClick={closeModal}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            >
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="bg-white w-[600px] flex flex-col gap-3 items-start justify-start rounded-lg shadow-lg"
              >
                <div className="flex items-center justify-between py-[10px] bg-gray-100 w-full px-6">
                  <h2 className="text-[17px] text-start font-medium text-black">Set up a web tracker</h2>
                  <span
                    className='text-[16px] font-medium cursor-pointer'
                    onClick={() => setTracking(false)}
                  >
                    X
                  </span>
                </div>
                <p className="text-[14px] px-6">Choose an installation method</p>
                <div className="flex-wrap gap-3 flex w-full px-6 pb-[24px] pt-[5px]">
                  {platforms.map((platform) => (
                    <div key={platform.id} className="max-w-[260px] w-full rounded-xl shadow-lg overflow-hidden bg-white">
                      <div className="h-16 bg-gradient-to-r from-[#2f3745] via-[#5e3d7e] to-[#877d91]"></div>
                      <div className="p-4 flex items-center gap-3 relative">
                        <div className="w-10 h-10 bg-white absolute top-[-23px] rounded-lg flex items-center justify-center shadow-md">
                          {platform.isText ? (
                            <span className="text-black font-bold bg-yellow-400 p-[3px] rounded-md text-sm">
                              {platform.icon}
                            </span>
                          ) : (
                            <Image src={platform.icon} alt={platform.name} width={24} height={24} />
                          )}
                        </div>
                        <label className="flex gap-2 mt-[9px] cursor-pointer">
                          <input type="radio" name="platform" id={platform.id} />
                          <span className="text-gray-900 font-medium">{platform.name}</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default WebTracking