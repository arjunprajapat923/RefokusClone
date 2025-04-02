import { client } from "@/lib/sanity";
import { urlFor } from "../../lib/sanity";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import BackButton from "@/components/app/back-button";
import { groq } from "next-sanity";
import { sanityFetch } from "@/lib/sanity";
import type { Metadata } from "next";
import { playFair } from "@/components/fonts";
import { BookOpen, ChevronDown, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Stay updated with the latest insights, tips, and news from Theopraxhr's blog.",
};

async function getBlogs() {
  const query = groq`
  *[_type == 'blog'] | order(_createdAt desc) {
  title,
    smallDescription,
    "currentSlug": slug.current,
    titleImage
  }`;
  const data = await sanityFetch({ query, tags: ["blog"] });
  return data;
}

interface BlogCard {
  title: string;
  smallDescription: string;
  currentSlug: string;
  titleImage: any;
}

export default async function BlogsPage() {
  const data = (await getBlogs()) as unknown as BlogCard[];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[40vh] sm:min-h-[50vh] md:min-[60vh] lg:min-h[70vh] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://i.ibb.co/mNyB4rH/thought-catalog-505eect-W54k-unsplash.jpg"
            alt="Blog Background"
            width={1920}
            height={1080}
            quality={100}
            priority
            className="object-cover w-full h-full"
          />
          {/* Dark overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/70 via-neutral-800/50 to-transparent" />
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-full h-full bg-grid-neutral-100/10 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              {/* Floating Badge */}
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
                <span className="text-sm font-medium text-white">
                  Explore Our Latest Insights
                </span>
                {/* <ChevronDown className="w-4 h-4 text-white group-hover:translate-y-1 transition-transform duration-300" /> */}
              </div>

              {/* Main Title */}
              <h1
                className={`text-5xl md:text-6xl lg:text-7xl font-bold text-white ${playFair.className} tracking-tight`}
              >
                TheoPraxHR Blogs
              </h1>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-smalt-blue-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
        </div>
      </section>

      {data.length > 0 ? (
        <section className="container mx-auto px-4 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.map((blog) => (
              <div
                key={blog.currentSlug}
                className="group relative bg-neutral-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col border"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={urlFor(blog.titleImage).url()}
                    alt={blog.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow space-y-2">
                  <h3 className="text-lg font-semibold text-neutral-900 line-clamp-2 mb-3 group-hover:text-smalt-smalt-blue-900 transition-colors duration-300">
                    {blog.title}
                  </h3>
                  <p className="text-xs  sm:text-sm text-neutral-500 line-clamp-2">
                    {blog.smallDescription}
                  </p>
                  <div className="mt-auto">
                    <Link
                      href={`/blogs/${blog.currentSlug}`}
                      className="inline-flex items-center text-sm font-medium text-smalt-smalt-blue-600 hover:text-smalt-smalt-blue-700 transition-colors duration-300"
                    >
                      Read More
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="flex items-center justify-center min-h-44 space-y-2">
          <div
            className={`text-center sm:text-lg lg:text-3xl ${playFair.className}`}
          >
            No Blogs added yet !!
          </div>
        </section>
      )}

      {/* Back Button Section */}
      <section className="container mx-auto px-4 pb-16 flex justify-end">
        <BackButton />
      </section>
    </main>
  );
}
