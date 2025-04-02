import { groq } from "next-sanity";
import { sanityFetch } from "@/lib/sanity";
import { ServiceCard } from "@/lib/definitons";
import SubServiceCard from "@/components/ui/sub-service-card";

// image is not added initially in ui

async function getConsultingServices() {
  const query = groq`
  *[_type == 'consulting'] | order(_createdAt asc) {
  title,
    smallDescription,
    "currentSlug": slug.current,
    titleImage
  }
  `;
  const data = await sanityFetch({ query, tags: ["consulting"] });
  return data;
}

export default async function ConsultingServicesCards() {
  const data = (await getConsultingServices()) as unknown as ServiceCard[];
  const consultingServics = [
    {
      currentSlug: "co-creating-business-driven-hr-vision",
      title: "Co-creating business driven HR Vision",
      smallDescription:
        "How we create the business aligned HR Vision, Mission and Strategies for You",
    },
    {
      currentSlug: "strategic-advices-on-hr-paradigms",
      title: "Strategic advices on HR paradigms",
      smallDescription:
        "The advancements in remote working and AI technologies, emergence of millennials, gig workers, empowered customers, and data analytics entail a new approach to the employee value proposition for creating thriving employees for strategy execution.   ",
    },
    {
      currentSlug: "hr-ecosystem-development-and-design",
      title: " HR Ecosystem Development & design",
      smallDescription:
        "An ecosystem approach to human resource management identifies the interconnected and high-yield HR system elements which result in competitive advantage and help organisations reduce wasteful investment in the best practice approach. ",
    },
    {
      currentSlug: "strategizing-hr-systems",
      title: "Strategizing HR systems",
      smallDescription:
        "Clear policies, growth opportunities, and a positive culture foster loyalty and commitment among employees, reducing turnover rates and sustaining a skilled workforce for business continuity and strategic HRM is all about linking business processes and human resources management. ",
    },
    {
      currentSlug: "strategies-for-talent-development",
      title: "Strategies for Talent Development",
      smallDescription:
        "Organisations should develop human capabilities with the required skill sets and leadership capabilities for execution of organization's strategies, progressively in a systematic manner to achieve a desirable state of sustainable competitive advantage. ",
    },
    {
      currentSlug: "designing-green-hr-practices",
      title: "Designing Green HR Practices",
      smallDescription:
        "Green HRM is directly responsible in creating green workforce that understands, appreciates, and practices green initiative and maintains its green objectives throughout the HRM process of recruiting, hiring, training, compensating, developing, and advancing the firms human capital. ",
    },
    {
      currentSlug: "hr-manuals-and-handbooks",
      title: "HR manuals & Handbooks",
      smallDescription:
        "The manuals and handbooks should be breathing documents which elicit desired employee behaviour and hence should be updated always and encompass all walks of an employee life in an organisation.",
    },
    {
      currentSlug: "workplace-alignment-with-unsdgs",
      title: "Workplace alignment with UNSDGs",
      smallDescription:
        "Sustainable development is an effective modern approach for forward thinking managers and management. Therefore, in contributing immensely to this global call, business needs to make sure that employees are constantly educated to exhibit the required pro sustainability behaviours in alignment with the UNSDGs. ",
    },
    {
      currentSlug: "designing-workplace-strategies-for-de-and-i",
      title: "Designing Workplace strategies for DE& I",
      smallDescription:
        "A workplace that values and practices diversity, equity and inclusion as an organisational philosophy and practice, differentiates itself as a centre of excellence and attraction for all stakeholders.",
    },
    {
      currentSlug: "competency-based-hiring",
      title: "Competency based Hiring",
      smallDescription:
        "Competency based hiring as part of a competency-based management system is a critical approach in talent management which ensure that you are hiring a strategic resource for the business and not the best candidate among the applicants. ",
    },
    {
      currentSlug: "strategies-for-hr-branding",
      title: "Strategies for HR branding",
      smallDescription:
        "The employer branding approach acts as a means of communicating organizational characteristics and how the organisation distinguishes from many other companies as an employer and thus becomes a competitive advantage.",
    },
    {
      currentSlug: "legal-compliances",
      title: "Legal compliances",
      smallDescription:
        "Legal and Ethical behaviour of companies and their leadership have become critical factors that influence the preferences and choices of buyers, sellers, candidates, employees and other stakeholders.",
    },
  ];

  return (
    <div>
      <div className=" p-5 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-6 xl:grid-cols-3">
          {consultingServics.map((service, index) => (
            <SubServiceCard
              key={service.title}
              service={service}
              link="consulting"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// const services = [
//   {
//     id: 1,
//     service: "Co-creating business driven HR Vision",
//     description:
//       "How we create the business aligned HR Vision, Mission and Strategies for You",
//     link: "#",
//   },
//   {
//     id: 2,
//     service: "Strategic advices on HR paradigms",
//     description:
//       "The advancements in remote working and AI technologies; emergence of millennials, gig workers; empowered customers; and data analytics entail a new approach to the employee value proposition for creating thriving employees for strategy execution.",
//     link: "#",
//   },
//   {
//     id: 3,
//     service: "HR Ecosystem Development & design",
//     description:
//       "An ecosystem approach to human resource management identifies the interconnected and high-yield HR system elements which result in competitive advantage and help organisations reduce wasteful investment in the best practice approach.",
//     link: "#",
//   },
//   {
//     id: 4,
//     service: "Strategizing HR systems",
//     description:
//       "A well-defined strategic HR framework significantly impacts employee engagement and Job satisfaction. Clear policies, growth opportunities, and a positive culture foster loyalty and commitment among employees, reducing turnover rates and sustaining a skilled workforce for business continuity and strategic HRM is all about linking business processes and human resources management.",
//     link: "#",
//   },
//   {
//     id: 5,
//     service: "Strategies for Talent Development",
//     description:
//       "Organisations should develop human capabilities with the required skill set and leadership capabilities for execution of organization's strategies, progressively in a systematic manner to achieve a desirable state of sustainable competitive advantage for companies.",
//     link: "#",
//   },
//   {
//     id: 6,
//     service: "Designing Green HR Practices",
//     description:
//       "Green HRM is directly responsible in creating green workforce that understands, appreciates, and practices green initiative and maintains its green objectives throughout the HRM process of recruiting, hiring, training, compensating, developing, and advancing the firms human capital.",
//     link: "#",
//   },
//   {
//     id: 7,
//     service: "HR manuals & Handbooks",
//     description:
//       "The manuals and handbooks should be breathing documents which elicit desired employee behaviour and hence should be updated always and encompass all walks of an employee life in an organisation.",
//     link: "#",
//   },
//   {
//     id: 8,
//     service: "Workplace alignment with UNSDGs",
//     description:
//       "Sustainable development is an effective modern approach for forward thinking managers and management. Therefore, in contributing immensely to this global call, business needs to make sure that employees are constantly educated to exhibit the required pro sustainability behaviours in alignment with the UNSDGs.  ",
//     link: "#",
//   },
//   {
//     id: 9,
//     service: "Designing Workplace strategies for DE& I",
//     description:
//       "A workplace that values and practices diversity, equity and inclusion as an organisational philosophy and practice, differentiates itself as a centre of excellence and attraction for all stakeholders.",
//     link: "#",
//   },
//   {
//     id: 10,
//     service: "Competency based Hiring",
//     description:
//       "Competency based hiring as part of a competency-based management system is a critical approach in talent management which ensure that you are hiring a strategic resource for the business and not the best candidate among the applicants.",
//     link: "#",
//   },
//   {
//     id: 11,
//     service: "Strategies for HR branding",
//     description:
//       "The employer branding approach acts as a means of communicating organizational characteristics and how the organisation distinguishes from many other companies as an employer and thus becomes a competitive advantage.",
//     link: "#",
//   },
//   {
//     id: 12,
//     service: "Legal compliances",
//     description:
//       "Legal and Ethical behaviour of companies and their leadership have become critical factors that influence the preferences and choices of buyers, sellers, candidates, employees and other stakeholders.",
//     link: "#",
//   },
// ];
