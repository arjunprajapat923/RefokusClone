import { groq } from "next-sanity";
import { sanityFetch } from "@/lib/sanity";
import { ServiceCard } from "@/lib/definitons";
import SubServiceCard from "@/components/ui/sub-service-card";

// image is not added initially in ui

async function getResearchServices() {
  const query = groq`
  *[_type == 'research'] | order(_createdAt desc) {
  title,
    smallDescription,
    "currentSlug": slug.current,
    titleImage
  }
  `;
  const data = await sanityFetch({ query, tags: ["research"] });
  return data;
}

export default async function ResearchServicesCards() {
  const data = (await getResearchServices()) as unknown as ServiceCard[];

  const researchServices = [
    {
      currentSlug: "hr-audit",
      title: "HR Audit",
      smallDescription:
        "Human resource processes are dynamic and must continually be redirected and revitalized to remain responsive to the ever-changing business needs. ",
    },
    {
      currentSlug: "pcmm-audit",
      title: "PCMM audit",
      smallDescription:
        "By embracing PCMM's principles and methods, organizations can drive continuous improvement, boost employee engagement, and achieve significant business growth. ",
    },
    {
      currentSlug: "competency-mapping-and-assessment",
      title: "Competency Mapping & Assessment",
      smallDescription:
        "Right competencies are the key to superior performance. Firms are becoming increasingly aware of the need to have competent employees for survival and long-term sustainability. ",
    },

    {
      currentSlug: "role-profiling",
      title: "Role Profiling",
      smallDescription:
        "Role profiles as an organisation's strategic tool set standards, bring clarity and orient people in the organisation for taking unified efforts towards demonstrating organisational values and realising its vision. ",
    },
  ];

  return (
    <div>
      <div className=" p-5 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          {researchServices.map((service) => (
            <SubServiceCard
              key={service.title}
              service={service}
              link="research-hr"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
