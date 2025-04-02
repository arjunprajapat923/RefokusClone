import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import Image from "next/image";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
// import BackButton from "@/components/app/back-button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Co-creating business driven HR Vision",
  description:
    "How we create the business aligned HR Vision, Mission and Strategies for You",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="How we create the business aligned HR Vision, Mission and Strategies for You"
        alt="Co-creating business driven HR Vision landing image"
        subService="Co-creating business driven HR Vision"
        imagesrc="https://i.ibb.co/7VQjgBT/HR-Vision-3.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="co-creating-business-driven-hr-vision"
        >
          <div className={` space-y-2`}>
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4">
                Our Approach to HR Excellence
              </h2>
              <p className="text-neutral-700 mb-4 font-medium">
                Our team is experienced at creating HR vision, mission, and
                strategies that drive your business towards excellence and
                sustainability. Our approach accounts for:
              </p>
            </div>
            <div>
              <h3 className=" md:text-2xl font-bold mt-6 mb-2">
                Know the Business
              </h3>
              <p className="text-base md:text-xl text-neutral-600 mb-4 font-medium">
                We take adequate time and effort to know your business and its
                imperatives from multiple dimensions - the Current, Future,
                Stakeholders, Competitors, Market, Customers, Context, etc.
              </p>
            </div>
            <div>
              <h3 className=" md:text-2xl font-bold mt-6 mb-2">
                Competency Analysis
              </h3>
              <p className="text-neutral-600 font-medium mb-4">
                A comprehensive competency review gives us enough understanding
                about the skill sets available and required for achieving
                excellence for the current and future operations.
              </p>
            </div>
            <div className="flex justify-center items-center">
              {/* https://i.ibb.co/bKZfHny/Competency-2.jpg */}
              <BlurFade>
                <div className=" h-48 sm:h-64 lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/5Msyb6b/competency-analysis.jpg"
                    alt="co creating business driven hr Image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              <h3 className=" md:text-2xl font-bold mt-6 mb-2">System Audit</h3>
              <p className="text-neutral-600 font-medium mb-4">
                An audit of the HR frameworks in your organization generates
                insights on the organizational capabilities to attract, engage,
                and retain talent. We also identify the root causes of why
                people remain with or leave the organization.
              </p>
            </div>
            <div>
              <h3 className=" md:text-2xl font-bold mt-6 mb-2">
                Capability Mapping
              </h3>
              <p className="text-neutral-600 font-medium mb-4">
                Mapping of the HR frameworks against different levels of
                maturity under the People Capability Maturity Model forms the
                base for deriving the roadmap for visualizing the future.
              </p>
            </div>
            <div>
              <h3 className=" md:text-2xl font-bold mt-6 mb-2"> HR Vision</h3>
              <p className="text-neutral-600 font-medium mb-4">
                We can create HR vision and mission statements tailored to your
                business that will guide the organization in designing robust
                talent strategies. This is a co-creation exercise involving all
                key stakeholders in the journey.
              </p>
            </div>
            <div>
              {/* &#8226; */}
              <h3 className="md:text-2xl font-bold mt-6 mb-2">
                Implementation Support
              </h3>
              <p className="text-neutral-600 font-medium mb-4">
                We also support creating HR plans and interventions that realize
                the HR vision and mission while considering existing
                constraints.
              </p>
            </div>
            <div>
              <p className="font-medium text-neutral-600">
                It is a co-creation exercise by involving all the key
                stakeholders in the journey. We also support creating HR plans
                and interventions that realize the HR vision and Mission keeping
                in mind the constraints.
              </p>
            </div>
          </div>
        </SubServiceContent>
      </section>
      {/* <section className="grid md:grid-cols-3 p-6">

  <div className="md:col-span-1">
    <div className="sticky top-8  rounded-lg p-4">
      <OtherServicesRelatedContent
        currentService="consulting"
        currentSlug="co-creating-business-driven-hr-vision"
      />
    </div>
  </div>
</section> */}
      <section className="w-full flex justify-start px-10">
        <BackButton />
      </section>
    </main>
  );
}

// import { PortableText } from "next-sanity";
// import { urlFor } from "@/lib/sanity";
// import Image from "next/image";
// import BackButton from "@/components/app/back-button";
// import { groq } from "next-sanity";
// import { sanityFetch } from "@/lib/sanity";
// import type { Metadata } from "next";
// import { notFound } from "next/navigation";
// import { Separator } from "@/components/ui/separator";
// import { ServiceData } from "@/lib/definitons";
// import { playFair, raleway } from "@/components/fonts";

// import OtherServicesRelatedContent from "@/components/ui/other-sub-services";

// async function getConsultingServiceData(slug: string) {
//   const query = groq`
//   *[_type == "consulting" && slug.current == "${slug}"] {
//   "currentSlug": slug.current,
//     title,
//     content,
//     shortDescription,
//     titleImage
//   }[0]
//   `;

//   const data = (await sanityFetch({
//     query,
//     tags: ["consulting"],
//     qParams: { slug },
//     revalidate: 10,
//   })) as unknown as ServiceData;

//   return data || null;
// }

// export async function generateMetadata({
//   params,
// }: {
//   params: { slug: string };
// }): Promise<Metadata> {
//   const data: ServiceData = await getConsultingServiceData(params.slug);

//   if (!data) {
//     // You can either throw an error or return default metadata
//     return {
//       title: "Consulting Service Not Found",
//       description: "The consulting service you are looking for does not exist.",
//       openGraph: {
//         title: "Consulting Service Not Found",
//         description:
//           "The consulting service you are looking for does not exist.",
//         url: `https://www.theopraxhr.com/services/consulting/${params.slug}`,
//       },
//     };
//   }

//   return {
//     title: data.title,
//     description: data.content.slice(0, 155), // Truncate description to 155 characters
//     openGraph: {
//       title: data.title,
//       description: data.content.slice(0, 155),

//       // image is not added here initially

//       // images: [
//       //   {
//       //     url: urlFor(data.titleImage).url(),
//       //     width: 800,
//       //     height: 600,
//       //     alt: data.title,
//       //   },
//       // ],
//       url: `https://www.theopraxhr.com/services/consulting/${params.slug}`,
//     },
//   };
// }

// export default async function ConsultingService({
//   params,
// }: {
//   params: {
//     slug: string;
//   };
// }) {
//   const data: ServiceData | null = await getConsultingServiceData(params.slug);
//   if (!data) {
//     notFound();
//   }

//   return (
//     <main className="min-h-screen pt-16">
// <SubServiceContent
//         data={data}
//         alt="consulting-image"
//         imageSrc="/consulting.jpg"
//         slug={params.slug}
//         service="consulting"
//       />
//     </main>
//   );
// }
