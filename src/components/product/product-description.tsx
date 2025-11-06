"use client";
import { useState } from "react";
import Image from "next/image";

type Props = {
  text: string;
};
export const ProductDescription = ({ text }: Props) => {
  const [opened, setOpened] = useState(true);
  return (
    <div className="bg-white border border-gray-200 px-7 mt-20">
      <div
        className={`flex justify-between items-center py-7 ${
          opened ? "border-b border-gray-200" : "border-0"
        }`}
      >
        <div className="font-medium text-2xl ">Informações do produto</div>
        <div
          onClick={() => setOpened(!opened)}
          className={`size-14  border border-gray-200 cursor-pointer flex justify-center items-center rounded-sm transition-all ${
            opened ? "rotate-0" : "rotate-180"
          }`}
        >
          <Image
            src={"/assets/ui/arrow-left-s-line.png"}
            alt="arrow"
            width={24}
            height={24}
          />
        </div>
      </div>
      {opened && (
        <div className="text-gray-500 my-12">
          <p>{text}</p>
        </div>
      )}
    </div>
  );
};
