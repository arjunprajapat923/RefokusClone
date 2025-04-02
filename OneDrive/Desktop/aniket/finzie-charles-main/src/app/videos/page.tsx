import { playFair } from "@/components/fonts";
import { Book, Clock, Film, Play, Sparkles, TrendingUp } from "lucide-react";
import Image from "next/image";
import { sanityFetch } from "@/lib/sanity";
import { groq } from "next-sanity";
import type { Metadata } from "next";
import VideoCard from "./VideoCard";
import BackButton from "@/components/app/back-button";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Explore our collection of industry insights, research papers, and thought leadership articles.",
};

interface VideoFileAsset {
  _id: string;
  url: string;
}

interface ThumbnailImageAsset {
  _id: string;
  url: string;
}

interface Slug {
  current: string;
  _type: string;
}

export interface Video {
  title: string;
  slug: Slug;
  description: string;
  videoFile: {
    asset: VideoFileAsset;
  };
  thumbnailImage: {
    asset: ThumbnailImageAsset;
  };
}

async function getVideos() {
  const query = groq`*[_type == "video"] {
    _id,
    title,
    slug,
    description,
    videoFile {
      asset-> {
        _id,
        url
      }
    },
    thumbnailImage {
      asset-> {
        _id,
        url
      }
    }
  }`;
  const videos = await sanityFetch({ query, tags: ["video"] });
  return videos;
}

export default async function VideosPage() {
  const videos = (await getVideos()) as unknown as Video[];

  return (
    <main className="min-h-screen pt-16">
      <section className="relative h-[60vh] lg:h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://i.ibb.co/bzTFFSg/pexels-julia-m-cameron-4145190.jpg"
            alt="Video Section Background"
            fill
            priority
            className="object-cover object-center transform scale-105 motion-safe:animate-subtle-zoom brightness-75"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-blue-900/50" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center space-y-8">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <Film className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <h1
                  className={`text-5xl sm:text-6xl lg:text-7xl font-bold text-white ${playFair.className}`}
                >
                  Videos
                </h1>
                <div className="mt-8 flex justify-center">
                  <div className="w-40 h-px bg-white/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {videos.length > 0 ? (
        <section className="px-5 py-10 sm:p-7 lg:p-10 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <VideoCard
              video={video}
              key={video.thumbnailImage.asset._id || index}
            />
          ))}
        </section>
      ) : (
        <section className="px-5 py-10 sm:p-7 lg:p-10 flex items-center justify-center min-h-44 space-y-2">
          <div
            className={`text-center sm:text-lg lg:text-3xl ${playFair.className}`}
          >
            No Videos added yet !!
          </div>
        </section>
      )}
      <section className="p-5 sm:p-7 lg:p-10">
        <div className="flex w-full justify-end">
          <BackButton />
        </div>
      </section>
    </main>
  );
}
