import { urlFor } from "@/lib/sanity";
import { sanityFetch } from "@/lib/sanity";
import { groq } from "next-sanity";
import EventCards from "@/components/app/cards/EventCards";
import { playFair } from "@/components/fonts";
import { WordPullUp } from "@/components/magicui/word-pull-up";
import EventAnimatedImageCarousel from "@/components/ui/event-animated-landing";
import type { Metadata } from "next";
import { EventGallery } from "@/lib/definitons";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore diffrent events images here",
};

async function getEvents() {
  // might change the thumbnailImage to eventImages[0] later according to the client's need
  const query = groq`*[_type == "eventGallery"]{
    title,
    slug,
    thumbnailImage,
    description
  }`;
  // sanityFetch({ query, tags: ["blog"] })

  const data = await sanityFetch({ query, tags: ["eventGallery"] });
  return data;
}

export default async function GalleryPage() {
  // const images = [
  //   {
  //     src: "https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg",
  //     title: "This is me",
  //     description: "Welcome to the description",
  //   },
  //   {
  //     src: "https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg",
  //     title: "This is me",
  //     description: "Welcome to the description",
  //   },
  //   {
  //     src: "https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg",
  //     title: "This is me",
  //     description: "Welcome to the description",
  //   },
  //   {
  //     src: "https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg",
  //     title: "This is me",
  //     description: "Welcome to the description",
  //   },
  //   {
  //     src: "https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg",
  //     title: "This is me",
  //     description: "Welcome to the description",
  //   },
  // ];

  // fetching events data
  const data = (await getEvents()) as unknown as EventGallery[];
  // console.log(data);

  // extracting suitable image data in format for the carousel
  const extractedImages = data.map((event) => {
    return {
      title: event.title,
      // description: event.description,
      src: urlFor(event.thumbnailImage?.asset?._ref).url(),
    };
  });

  // console.log(extractedImages);
  return (
    <main className="min-h-screen pt-16">
      {/* hero section */}
      <section
        className={` w-full flex justify-center items-center min-h-[10vh]`}
      >
        <div className="p-4 space-y-2">
          <WordPullUp
            words="Moments from TheoPraxHR Leaders' Journey"
            className={`${playFair.className} text-3xl font-bold tracking-[-0.02em] text-neutral-800 md:text-5xl md:leading-[5rem]`}
          />
          {/* <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-800 text-center ${playFair.className}`}
          >
            Moments from TheoPraxHR Events
          </h1> */}
          {/* <p className="text-lg text-neutral-700 text-center font-normal">Explore different events images here</p> */}
        </div>
      </section>
      <section className="p-5 lg:p-10">
        {/* todo: make this dynamic with sanity Moments from TheoPraxHR Leaders */}

        {/* <Marquee className="[--duration:10s]" pauseOnHover>
          <div className="h-48 md:h-96 lg:h-[30rem]">
            <Image
              src="https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg"
              alt="about image 2"
              height={800}
              width={600}
              className="h-full w-full object-cover bg-center"
            />
          </div>
          <div className="h-48 md:h-96 lg:h-[30rem]">
            <Image
              src="https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg"
              alt="about image 2"
              height={800}
              width={600}
              className="h-full w-full object-cover bg-center"
            />
          </div>
        </Marquee> */}
        <div className="relative h-96 sm:h-[30rem] md:h-[40rem]">
          {extractedImages.length > 0 ? (
            <EventAnimatedImageCarousel images={extractedImages} />
          ) : (
            <div
              className={`${playFair.className} text-3xl md:text-4xl h-full w-full flex justify-center items-center`}
            >
              <h2>No Event Images added yet</h2>
            </div>
          )}
        </div>
      </section>
      <section className="p-5 space-y-2 sm:space-y-3 lg:space-y-5 lg:p-10">
        <div>
          <h3 className={`${playFair.className} text-3xl md:text-4xl `}>
            Explore More Events
          </h3>
          <p></p>
        </div>
        <EventCards />
      </section>
    </main>
  );
}
