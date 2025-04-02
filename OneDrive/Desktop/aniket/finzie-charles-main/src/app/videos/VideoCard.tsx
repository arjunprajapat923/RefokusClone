import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Video } from "./page";

export default function VideoCard({ video }: { video: Video }) {
  return (
    <Link
      href={video.videoFile.asset.url}
      className="group relative block bg-neutral-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
    >
      {/* Thumbnail Container */}
      <div className="aspect-video relative overflow-hidden">
        <Image
          src={video.thumbnailImage?.asset?.url || "/placeholder.jpg"}
          alt={video.title || ""}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-75 transition-opacity duration-300" />

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/90 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <Play className="w-8 h-8 text-neutral-900 translate-x-0.5" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-lg font-semibold text-white line-clamp-2 mb-2 group-hover:text-blue-200 transition-colors duration-300">
          {video.title}
        </h3>

        {/* Duration Badge */}
        <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2" />
          <span className="text-xs font-medium text-white">Watch Now</span>
        </div>
      </div>
    </Link>
  );
}
