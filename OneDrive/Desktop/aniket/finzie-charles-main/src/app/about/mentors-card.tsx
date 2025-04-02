"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { playFair } from "@/components/fonts";

interface MentorsCardsProps {
  id: number;
  name: string;
  image: string;
  role: string;
  link: string;
  shortDescription: string;
}

export default function MentorsCards({
  props,
}: {
  props: MentorsCardsProps[];
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-8 lg:gap-10">
      {props.map((mentor) => (
        <MentorCard key={mentor.id} mentor={mentor} />
      ))}
    </div>
  );
}

function MentorCard({ mentor }: { mentor: MentorsCardsProps }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center mb-8 sm:mb-0">
      <div
        className="bg-smalt-blue-600 rounded-md w-full max-w-[22rem] group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="w-full aspect-square overflow-hidden">
          <Image
            src={mentor.image}
            alt={mentor.name}
            width={600}
            height={600}
            priority
            className="w-full h-full object-cover rounded-t-md transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="space-y-3 p-4 md:p-6">
          <p className={`font-bold text-xl text-white truncate`}>
            {mentor.name}
          </p>
          <p className="text-neutral-100 line-clamp-3">
            {mentor.shortDescription}
          </p>
          <div className="flex justify-end">
            <Link
              href={mentor.link}
              className="flex items-center text-white group-hover:underline group-hover:underline-offset-4 transition-all duration-300"
            >
              <span className="mr-1">Know more</span>
              <ArrowRight
                className={`w-4 h-4 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
