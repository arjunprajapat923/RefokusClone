import { groq } from "next-sanity";
import { sanityFetch } from "@/lib/sanity";
import { ServiceCard } from "@/lib/definitons";
import SubServiceCard from "@/components/ui/sub-service-card";

// image is not added initially in ui

async function getMsmeHRServices() {
  const query = groq`
  *[_type == 'msmehr'] | order(_createdAt desc) {
  title,
    smallDescription,
    "currentSlug": slug.current,
    titleImage
  }
  `;
  const data = await sanityFetch({ query, tags: ["msmehr"] });
  return data;
}

export default async function MsmeHRServicesCards() {
  // const data = (await getMsmeHRServices()) as unknown as ServiceCard[];
  const msmeHRServices = [
    {
      currentSlug: "designing-hr-ecosystem",
      title: "Designing HR Ecosystem",
      smallDescription:
        "The internal and external factors, forces of competition, limitation of resources, ever changing demand scenario, technology adoption etc. make it challenging and they call for different strategic approach to HR in MSMEs.",
    },
    {
      currentSlug: "small-medium-business-hr",
      title: "Small / Medium Business HR",
      smallDescription:
        "It is imperative that HR in small and medium enterprises put in place an HR strategy and plan to address the challenges in a cost-effective manner by offering an alternate employee value proposition for attracting, engaging, developing and retaining talent for execution of their business strategy. ",
    },
    {
      currentSlug: "microhr",
      title: "MicroHR ",
      smallDescription:
        "An integrated approach of interlinking cost-effective HR practices leading to business sustainability needs to be explored in the micro enterprises context which we call MicroHR.",
    },
  ];

  return (
    <div>
      <div className=" p-5 lg:px-10 py-16">
        <div className="grid  gap-6 lg:grid-cols-3">
          {msmeHRServices.map((service) => (
            <SubServiceCard
              key={service.title}
              service={service}
              link="msme-hr"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
