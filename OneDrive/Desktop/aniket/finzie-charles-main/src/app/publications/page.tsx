import { sanityFetch } from "@/lib/sanity";
import { groq } from "next-sanity";
import type { Metadata } from "next";
import { Publication } from "@/lib/definitons";
import PublicationCard from "./PublicationCard";
import clsx from "clsx";
import { playFair } from "@/components/fonts";
import BlurFade from "@/components/magicui/blur-fade";
import { WordPullUp } from "@/components/magicui/word-pull-up";
import { Book, ChevronDown, Sparkles } from "lucide-react";
import Image from "next/image";
import BackButton from "@/components/app/back-button";

export const metadata: Metadata = {
  title: "Publications - Research & Insights",
  description:
    "Explore our collection of industry insights, research papers, and thought leadership articles.",
};

async function getPublication() {
  const query = groq`*[_type == "publication"]{
    title,
    slug,
    pdfDocument {
          asset -> {
            url
          }
        },
    authors,
  }`;
  const data = await sanityFetch({ query, tags: ["publication"] });
  return data;
}

export default async function Publications() {
  const data = (await getPublication()) as unknown as Publication[];

  return (
    <main className="min-h-screen pt-16">
      <section className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div className="absolute inset-0 scale-110">
          <Image
            src="https://i.ibb.co/GWDycvy/nmg-network-cn1-Uoowwx-Rs-unsplash.jpg"
            alt="Publications Background"
            fill
            priority
            className="object-cover object-center transform scale-105 motion-safe:animate-subtle-zoom"
            sizes="100vw"
          />
        </div>

        {/* Complex Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-smalt-blue-950/50 via-smalt-blue-900/45 to-purple-900/60" />

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.2)_0.5px,transparent_0.5px),linear-gradient(90deg,rgba(255,255,255,0.2)_0.5px,transparent_0.5px)] bg-[size:24px_24px] motion-safe:animate-grid-flow" />
        </div>
        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col items-center space-y-12">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl transform rotate-6 scale-105" />
                <div className="relative w-24 h-24 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/10 transform hover:scale-105 transition-all duration-300 group">
                  <Book className="w-12 h-12 text-white group-hover:scale-110 transition-transform duration-300" />
                  <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-smalt-blue-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="space-y-8 text-center">
                <div className="space-y-4">
                  <h3
                    className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/80 ${playFair.className}`}
                  >
                    Our Research Publications
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-50 max-w-xl mx-auto">
                    Explore our collection of industry insights, research
                    papers, and thought leadership articles that showcase our
                    commitment to advancing knowledge and expertise.
                  </p>
                </div>
                <div className="flex justify-center">
                  <div className="w-32 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-smalt-blue-500/20 rounded-full blur-3xl motion-safe:animate-float" />
          <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl motion-safe:animate-float-delayed" />
          <div className="absolute top-20 left-20 w-32 h-32 border border-white/10 rounded-full" />
          <div className="absolute bottom-20 right-20 w-32 h-32 border border-white/10 rounded-full" />
        </div>
      </section>

      {/* Publications Grid Section */}
      {data.length > 0 ? (
        <section className="relative bg-white">
          <div className="absolute inset-0 bg-gradient-to-b from-smalt-blue-950/10 to-transparent h-32" />
          <div className="container mx-auto px-4 py-16 lg:py-24">
            <div className="grid grid-cols-1 gap-8 justify-items-center sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {data.map((publication, index) => (
                <BlurFade key={index}>
                  <div className="w-full h-full">
                    <PublicationCard publication={publication} />
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="flex items-center justify-center min-h-44 space-y-2">
          <div
            className={`text-center sm:text-lg lg:text-3xl ${playFair.className}`}
          >
            No Publication added yet !!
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
