import React from "react";
import { RiLinkedinBoxFill } from "@remixicon/react";
import { RiGithubFill } from "@remixicon/react";
import { RiMailSendLine } from "@remixicon/react";
import { RiPhoneFill } from "@remixicon/react";

const iconStyle = "text-2xl cursor-pointer transition-all duration-300 hover:scale-120 active:scale-95";
const Sidebar = () => {
  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 flex flex-col gap-5 px-4">
      <RiLinkedinBoxFill className={`${iconStyle} hover:text-blue-500`} />

      <RiGithubFill className={`${iconStyle} hover:text-white`} />

      <RiMailSendLine className={`${iconStyle} hover:text-red-400`} />

      <RiPhoneFill className={`${iconStyle} hover:text-green-400`} />
    </div>
  );
};

export default Sidebar;
