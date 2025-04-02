"use client";
import React from "react";
import { playFair } from "@/components/fonts";
import { Publication } from "@/lib/definitons";
import {
  File,
  Download,
  ExternalLink,
  Calendar,
  Users,
  BookOpen,
} from "lucide-react";

export default function PublicationCard({
  publication,
}: {
  publication: Publication;
}) {
  const handleClick = () => {
    if (publication?.pdfDocument?.asset?.url) {
      window.open(publication.pdfDocument.asset.url, "_blank");
    }
  };

  return (
    <div
      className="group relative bg-white hover:shadow-xl rounded-2xl transition-all duration-500 cursor-pointer border border-neutral-200  overflow-hidden max-w-sm w-full hover:-translate-y-1"
      onClick={handleClick}
    >
      {/* PDF Preview Container */}
      <div className="relative h-44 sm:h-56 w-full bg-gradient-to-br from-smalt-blue-50 via-white to-neutral-50">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-smalt-blue-100/30 rounded-full blur-3xl transform group-hover:scale-125 transition-transform duration-500" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-smalt-blue-200/20 rounded-full blur-2xl transform group-hover:scale-150 transition-transform duration-700" />
        </div>

        {/* PDF Icon and Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="relative transform group-hover:scale-105 transition-all duration-500">
            <BookOpen className="w-24 h-24 text-smalt-blue-400/80 drop-shadow-lg" />
          </div>

          {/* <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <div className="px-6 py-2.5 bg-white/95 shadow-lg rounded-full 
                          opacity-0 group-hover:opacity-100 transition-all duration-500
                          flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 hover:bg-smalt-blue-50">
              <ExternalLink className="w-4 h-4 text-smalt-blue-500" />
              <span className="text-sm font-medium text-gray-800">Open PDF</span>
            </div>
          </div> */}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        <div className="space-y-3">
          <h3
            className={`${playFair.className} text-xl font-bold leading-tight line-clamp-2 group-hover:text-smalt-blue-900 transition-colors duration-300`}
          >
            {publication.title}
          </h3>

          <div className="flex items-center gap-2.5 text-neutral-600">
            <Users className="w-4 h-4" />
            <p className="text-sm line-clamp-1 font-medium">
              {publication.authors?.join(", ")}
            </p>
          </div>
        </div>
      </div>

      {/* Quick actions footer */}
      <div className="px-6 py-4 border-t border-neutral-100 bg-gradient-to-b from-white to-neutral-50">
        <div className="flex items-center justify-between w-full">
          <span className="text-sm text-neutral-500 font-medium">
            PDF Document
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.open(publication.pdfDocument?.asset?.url, "_blank");
              }}
              className="p-2 hover:bg-smalt-blue-50 rounded-full transition-colors duration-300 group/view"
              title="View PDF"
            >
              <ExternalLink className="w-4 h-4 text-neutral-400 group-hover/view:text-smalt-blue-500 transition-colors duration-300" />
            </button>
            {/* <a
              href={publication.pdfDocument?.asset?.url}
              download
              onClick={(e) => e.stopPropagation()}
              className="p-2 hover:bg-smalt-blue-50 rounded-full transition-colors duration-300 group/download"
              title="Download PDF"
            >
              <Download className="w-4 h-4 text-neutral-400 group-hover/download:text-smalt-blue-500 transition-colors duration-300" />
            </a> */}
          </div>
        </div>
      </div>

      {/* Hover border effect
      <div className="absolute inset-0 border-2 border-smalt-blue-400/0 group-hover:border-smalt-blue-400/100 rounded-2xl transition-all duration-500" /> */}
    </div>
  );
}
