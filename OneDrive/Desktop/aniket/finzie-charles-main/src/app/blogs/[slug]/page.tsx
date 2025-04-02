import { PortableText } from "next-sanity";
import { client, urlFor } from "../../../lib/sanity";
import Image from "next/image";
import BackButton from "@/components/app/back-button";
import { groq } from "next-sanity";
import { sanityFetch } from "../../../lib/sanity";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Separator } from "@/components/ui/separator";

interface BlogData {
  currentSlug: string;
  title: string;
  content: any;
  titleImage: any;
}
async function getData(slug: string) {
  const query = groq`
  *[_type == "blog" && slug.current == "${slug}"] {
  "currentSlug": slug.current,
    title,
    content,
    titleImage
  }[0]
`;

  const data = (await sanityFetch({
    query,
    tags: ["blog"],
    qParams: { slug },
    revalidate: 10,
  })) as unknown as BlogData;
  // console.log(data)
  return data || null;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const data: BlogData = await getData(params.slug);

  if (!data) {
    // You can either throw an error or return default metadata
    return {
      title: "Blog Not Found",
      description: "The blog post you are looking for does not exist.",
      openGraph: {
        title: "Blog Not Found",
        description: "The blog post you are looking for does not exist.",
        url: `https://www.theopraxhr.com/blogs/${params.slug}`,
      },
    };
  }

  return {
    title: data.title,
    description: data.content.slice(0, 155), // Truncate description to 155 characters
    openGraph: {
      title: data.title,
      description: data.content.slice(0, 155),
      images: [
        {
          url: urlFor(data.titleImage).url(),
          width: 800,
          height: 600,
          alt: data.title,
        },
      ],
      url: `https://www.theopraxhr.com/blogs/${params.slug}`,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const data: BlogData | null = await getData(slug);

  if (!data) {
    notFound();
  }

  // console.log(data);
  return (
    <main className="min-h-screen pt-20">
      <section className="p-3 sm:p-5">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold text-center">
            <span className="mt-2 block text-3xl sm:text-4xl font-bold text-start leading-8">
              {data.title}
            </span>
          </h1>
        </div>
        <Separator className="my-3 bg-neutral-300" />
        <div className="w-full flex justify-center">
          <Image
            src={urlFor(data.titleImage).url()}
            alt={data.title}
            width={800}
            height={600}
            priority
            className="rounded-lg mt-8 w-full max-w-3xl"
          />
        </div>
        <div className="mt-16 px-4 min-w-full lg:px-5 prose-blue prose prose-sm prose-a:text-primary sm:prose-xl prose-heading-underline">
          <PortableText value={data.content} />
        </div>
        <div className="flex justify-end w-full py-4">
          <BackButton />
        </div>
      </section>
    </main>
  );
}
