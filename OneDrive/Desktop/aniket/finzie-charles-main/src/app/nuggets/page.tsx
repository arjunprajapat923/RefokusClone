import { sanityFetch } from "@/lib/sanity";
import { groq } from "next-sanity";
import type { Metadata } from "next";
import { Nugget } from "@/lib/definitons";
import NuggetCard from "./NuggetCard";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import BackButton from "@/components/app/back-button";

export const metadata: Metadata = {
  title: "Nuggets",
  description:
    "Stay updated with the advancements in HR research and practices.",
};

async function getNuggets() {
  const query = groq`
    *[_type == "nugget"]{
    title,
    slug,
    author,
    description
  }
  `;
  const nuggets = await sanityFetch({ query, tags: ["nugget"] });
  return nuggets;
}

export default async function NuggetsPage() {
  const nuggets = (await getNuggets()) as unknown as Nugget[];

  return (
    <main className="min-h-screen pt-16">
      <section className="relative overflow-hidden ">
        {/* Background image and overlay */}
        <div className="absolute inset-0 z-0 min-h-[50vh]">
          <Image
            src="https://i.ibb.co/jbyvQPJ/kelly-sikkema-6-Mi2-Ht-F6qu-M-unsplash.jpg"
            alt="Background pattern"
            width={1920}
            height={1080}
            className="object-cover h-[40vh] sm:h-[70vh]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-700/10 via-neutral-300/10 to-neutral-700/40" />

          {/* Decorative shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 -left-10 w-40 h-40 bg-neutral-400/20 rounded-full blur-3xl" />
            <div className="absolute top-1/3 right-0 w-60 h-60 bg-neutral-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-neutral-300/20 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Content */}
        <div className="relative flex flex-col justify-center items-center z-10 p-8 sm:p-12 lg:p-16 h-[40vh] sm:h-[70vh]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-white ${playFair.className}`}
            >
              Knowledge Nuggets
            </h1>
            <p className="text-base sm:text-lg text-neutral-50 max-w-xl mx-auto">
              Discover bite-sized insights and stay updated with the latest
              advancements in HR research and practices.
            </p>
            {/* <div className="w-20 h-1 bg-smalt-blue-300 mx-auto mt-6 rounded-full"></div> */}
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 py-10 sm:p-7 lg:p-10">
        {nuggets.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
            {nuggets.map((nugget, index) => (
              // index as id having isssue with rest might fix this later
              <NuggetCard nugget={nugget} key={index} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-44 space-y-2">
            <div
              className={`text-center sm:text-lg lg:text-3xl ${playFair.className}`}
            >
              No Nuggets added yet !!
            </div>
          </div>
        )}
      </section>
      <section className="p-5 sm:p-7 lg:p-10">
        <div className="flex w-full justify-end">
          <BackButton />
        </div>
      </section>
    </main>
  );
}
