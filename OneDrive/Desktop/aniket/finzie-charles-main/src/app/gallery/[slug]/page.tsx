import { urlFor } from "@/lib/sanity";
import { sanityFetch } from "@/lib/sanity";
import { groq } from "next-sanity";
import { EventGallery } from "@/lib/definitons";
import EventPageAnimatedCarousel, { ImageInfo } from "../event-image-slider";
import { PortableText } from "next-sanity";
import BackButton from "@/components/app/back-button";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

async function getEventData(slug: string) {
  const query = groq`*[_type == "eventGallery" && slug.current == "${slug}"]{
    title,
    slug,
    thumbnailImage,
    eventImages[]{
      asset,
      caption
    },
    description,
    eventDate
  }[0]`;

  const data = (await sanityFetch({
    query,
    tags: ["eventGallery"],
  })) as unknown as EventGallery;
  console.log(data);
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data: EventGallery = await getEventData(params.slug);

  if (!data) {
    // You can either throw an error or return default metadata
    return {
      title: "Event Gallary Not Found",
      description: "The Event Gallary you are looking for does not exist.",
      openGraph: {
        title: "Event Not Found",
        description: "The Event Gallary you are looking for does not exist.",
        url: `https://www.theopraxhr.com/gallery/${params.slug}`,
      },
    };
  }

  return {
    title: data.title,
    openGraph: {
      title: data.title,
      url: `https://www.theopraxhr.com/gallery/${params.slug}`,
    },
  };
}

export default async function EventGalleryPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = (await getEventData(params.slug)) as EventGallery;

  if (!data) {
    return notFound();
  }

  // Extracting suitable image data in format for the carousel
  const extractedImages: ImageInfo[] = data.eventImages?.map((image) => ({
    src: urlFor(image.asset?._ref).url(),
  })) as ImageInfo[];
  return (
    <main className="min-h-screen pt-16">
      <section className="flex justify-center items-center min-h-[50vh] sm:min-h-[60vh] lg:min-h-[70vh] p-5 sm:p-7 lg:p-10">
        <div className="w-full max-w-4xl aspect-video ">
          <EventPageAnimatedCarousel images={extractedImages} />
        </div>
      </section>
      <section className="p-3 sm:p-5">
        <div className="mt-16 px-4 min-w-full lg:px-5 prose-blue prose prose-sm prose-a:text-primary sm:prose-xl prose-heading-underline">
          {data.description && <PortableText value={data.description} />}
        </div>
        <div className="flex justify-end w-full py-4">
          <BackButton />
        </div>
      </section>
    </main>
  );
}
