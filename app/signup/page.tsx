import Image from "next/image";

import Input from "@/components/Input";
import { SIGN_UP_PAGE } from "@/constants/forms";

export default function SignUp() {
  return (
    <>
      <div className="flex h-screen w-full">
        <div className="w-1/2 bg-blue-500 flex justify-center items-center   ">
          <Image
            src="/images/sign-up.png"
            alt="Healthcare doctors"
            width={800}
            height={800}
            priority
            className="w-250 h-full"
          />
        </div>
        <div className="w-1/2 bg-white flex flex-col justify-center items-center">
          <h1 className="text-[#075374] font-medium text-[36px]">
            {SIGN_UP_PAGE.title}
          </h1>
          <p className="text-[#88a2b2] text-[18px]">
            {SIGN_UP_PAGE.description}
          </p>
          <div className="flex w-150 flex-col gap-5 mt-5 justify-center items-center">
            {SIGN_UP_PAGE.inputFields.map((inputField) => (
              <div key={inputField.id} className="h-14 w-full">
                <Input
                  type={inputField.type}
                  name={inputField.name}
                  placeholder={inputField.placeholder}
                  primaryIcon={inputField.primaryIcon}
                  secondaryIcon={inputField.secondaryIcon}
                />
              </div>
            ))}
            <button className="bg-[#075374] border-2 w-full border-[#075374] text-white h-14 py-3 text-[22px] rounded-xl cursor-pointer">
              {SIGN_UP_PAGE.buttonLabelName}
            </button>
            <p className="text-[#88a2b2] text-[18px]">
              {SIGN_UP_PAGE.helperText}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}