"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter, usePathname } from "next/navigation";
import Cookies from "js-cookie";
import {
  LayoutDashboard,
  LogOut,
  Settings,
  ClipboardList,
} from "lucide-react";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [userInitials, setUserInitials] = useState("AM");
  const dropdownRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const hideLinks = pathname?.startsWith("/complete-registration");

  console.log("pathname in header:", pathname);
  console

  useEffect(() => {
    const getUserInitials = () => {
      try {
        const userData = Cookies.get("TeevdData");
        if (userData) {
          const parsedData = JSON.parse(userData);

          const firstName = parsedData?.firstName || "";
          const lastName = parsedData?.lastName || "";
          const email = parsedData?.email || "";

          const firstInitial = firstName
            ? firstName.charAt(0).toUpperCase()
            : email.charAt(0)?.toUpperCase() || "A";
          const lastInitial = lastName
            ? lastName.charAt(0).toUpperCase()
            : email.charAt(1)?.toUpperCase() || "M";

          setUserInitials(`${firstInitial}${lastInitial}`);
        }

      } catch (error) {
        console.error("Error parsing user data:", error);
        setUserInitials("AM");
      }
    };

    getUserInitials();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const LogOutHandler = () => {
    Cookies.remove("TeevdData");
    router.push("/login");
    setIsDropdownOpen(false);
  };

  const handleLinkClick = () => {
    setIsDropdownOpen(false);
  };

  const links = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-6 h-6 text-gray-700" />,
    },
    {
      href: "/advertiser",
      label: "Setting",
      icon: <Settings className="w-6 h-6 text-gray-700" />,
    },
    {
      href: "/campaign-list",
      label: "Campaign List",
      icon: <ClipboardList className="w-6 h-6 text-gray-700" />,
    },
  ];

  return (
    <header
      className="w-full justify-between border-b border-borderColor items-center flex sm:px-8 px-3 sm:py-[12px] py-[10px]"
      style={{ boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.05)" }}
    >
      <Link href="/">
        <Image
          src="/img/logo.png"
          alt="goalfer"
          width={83}
          height={44}
          className="w-[75px] h-[49px]"
        />
      </Link>

      <div className="relative" ref={dropdownRef}>
        <button
          className="w-[40px] h-[40px] bg-bgBlue rounded-full flex items-center justify-center"
          onClick={toggleDropdown}
        >
          <h2 className="text-white font-semibold">{userInitials}</h2>
        </button>

        <div
          className={`absolute right-0 mt-2 w-[240px] bg-white overflow-hidden rounded-lg shadow-lg transition-[max-height] duration-300 ease-in-out ${
            isDropdownOpen ? "max-h-80" : "max-h-0"
          }`}
          style={{ zIndex: 1000 }}
        >
          <ul className="flex flex-col text-textColor font-semibold">
            {!hideLinks &&
              links.map((link, index) => (
              <React.Fragment key={link.href}>
                <Link
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex hover:bg-gray-100 transition-all duration-300 ease-in-out w-full justify-between items-center px-[16px] py-[10px]"
                >
                  <li className="text-subheadingColor text-[15px] font-bold rounded-md cursor-pointer">
                    {link.label}
                  </li>
                  {link.icon && <span>{link.icon}</span>}
                </Link>
                {index < links.length - 1 && (
                  <hr className="w-full bg-bgGray" />
                )}
              </React.Fragment>
              ))}

            <hr className="w-full bg-bgGray" />

            <li
              className="flex hover:bg-gray-100 w-full justify-between items-center px-[16px] py-[10px] font-bold text-subheadingColor cursor-pointer"
              onClick={LogOutHandler}
            >
              <p className="text-subheadingColor text-[18px] font-bold rounded-md cursor-pointer">
                Log out
              </p>
              <LogOut className="w-6 h-6 text-gray-700" />
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default dynamic(() => Promise.resolve(Header), { ssr: false });
