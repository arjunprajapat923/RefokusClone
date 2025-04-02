import Image from "next/image";
import ConsultingServicesCards from "./services-cards";
import type { Metadata } from "next";
import OtherServices from "@/components/ui/other-services";
import { playFair, redHatDisplaty } from "@/components/fonts";
import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ImagesSlider } from "@/components/aceternity/image-slider";
import AutoSlideshow from "@/components/app/auto-slideshow";
import AnimatedImageCarousel from "@/components/ui/animated-image-carousel";

export const metadata: Metadata = {
  title: "Consulting",
  description: "",
};

export default function ConsultingPage() {
  // todo arrange these in order give in documnet by Charles
  const faqData = [
    {
      question: "What specific HR consulting services do you provide?",
      answer: (
        <div className="space-y-2 text-sm sm:text-base">
          <p>The specific HR consulting areas include:</p>
          <ul className="list-disc pl-4 space-y-2">
            <li>Co-creating business driven HR Vision and Mission</li>
            <li>Strategic advices on HR systems and processes</li>
            <li>Designing HR ecosystem</li>
            <li>Strategizing HR systems and processes</li>
            <li>Designing Talent Development strategies</li>
            <li>Designing Green HR Practices</li>
            <li>Creating HR manuals & Employee Handbooks</li>
            <li>Developing Workplace alignment strategies with UNSDGs</li>
            <li>Designing Workplace strategies for DE&I</li>
            <li>Competency based Hiring</li>
            <li>Strategies for HR branding</li>
            <li>Supporting Legal compliances</li>
          </ul>
          <p>
            We can take up any assignment in the field of Human Resource
            Management, Industrial Relations and Employee Relations, Corporate
            Social Responsibility, Corporate Communications, Enterprises Risk
            Management Management etc. based on our client&apos;s requirement.
          </p>
        </div>
      ),
    },
    {
      question: "How do you support Hiring?",
      answer:
        "We can support in competency-based hiring. It entails developing a role-based Competency Mapping, creating Role Profiles, and assessment of candidates through Assessment Centre.",
    },
    {
      question: "Do you conduct Training Need Assessment?",
      answer:
        "Yes. We can conduct Training Need Assessment at organisational level, business level, department level, and role level. We can use Development centre for identification of training needs at individual level.",
    },
    {
      question: "Do you conduct Training Impact assessment?",
      answer:
        "Yes. We support Training Impact Assessment by third party for objective assessment. We offer third party assessment of training programmes.",
    },
    {
      question: "How do you support in Performance Management System?",
      answer:
        "We can design performance management system under the Balanced Score Card format for strategy execution. We can develop organisational KPIs, Departmental KPIs, and Role based KPIs. We differentiate Strategic KPIs for all departments and roles so that the organisational strategy is cascaded across the organisation.",
    },
  ];

  const images = [
    "https://i.ibb.co/BsCb9y4/consultancy-image.jpg",
    "https://i.ibb.co/YBSBpyp/pexels-mikhail-nilov-6981024.jpg",
    "https://i.ibb.co/BsCb9y4/consultancy-image.jpg",
    // Add more image URLs as needed
  ];

  return (
    <main className="pt-16 min-h-screen">
      <section className="min-h-[70vh] flex items-center">
        <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center ">
          {/* Left Content */}
          <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0">
            <h1
              className={`text-4xl lg:text-5xl  font-bold text-neutral-800 mb-4 ${playFair.className}`}
            >
              Consulting
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed">
              Our consulting services focus on supporting organizations succeed
              in designing and revitalizing HR value chain (vision, mission,
              strategies, systems, process and practices) by adopting a high
              yield ecosystem approach so that the organizations thrive by
              people advantage.
            </p>
          </div>

          {/* Right Image */}

          <div className="md:w-1/2 relative h-96 w-96">
            <div className="absolute inset-0 bg-smalt-blue-600 rounded-full transform -translate-x-4 translate-y-4"></div>
            <div className="relative overflow-hidden rounded-full h-full">
              <AnimatedImageCarousel images={images} />
            </div>
          </div>
        </div>
      </section>
      {/* <AutoSlideshow images={images} interval={2000}/> */}
      <section className="p-5 space-y-10 px-5 sm:px-7 md:px-10 lg:px-16">
        <ConsultingServicesCards />
      </section>
      <section>
        <OtherServices currentLink="/services/consulting" />
      </section>
      <section className={`${redHatDisplaty.className}`}>
        <div className="text-xl sm:text-3xl sm:p-7 lg:p-10 my-10 grid space-y-4">
          <div className="flex justify-center items-center">
            <div
              className={`border text-sm px-2 py-1 rounded-md font-medium bg-neutral-100 `}
            >
              Consulting FAQs
            </div>
          </div>
          <div className="font-extrabold text-3xl lg:text-5xl w-full flex flex-col justify-center items-center">
            <p>We&apos;re here to answer all</p>
            <p>your questions.</p>
          </div>
          <Accordion
            type="single"
            collapsible
            className="w-full p-4 border-none space-y-4"
          >
            {faqData.map((faq, index) => (
              <AccordionItem
                value={`item-${index}`}
                key={index}
                className="border-none text-neutral-600"
              >
                <AccordionTrigger className="sm:text-lg bg-neutral-200/30 border bg-opacity-30 border-neutral-200 px-4 py-3 rounded-xl flex justify-between items-center no-underline data-[state=open]:rounded-b-none data-[state=open]:border-b-0">
                  <span>{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-sm sm:text-base data-[state=open]:border-t-0 border bg-opacity-30 border-neutral-200 bg-neutral-200/30 p-4 rounded-b-xl transition-all duration-200 ease-in-out">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  );
}
{
  /* <section className="bg-gray-50 p-5 lg:px-10 py-16">
  <div className="grid sm:grid-cols-2 gap-6 xl:grid-cols-3">
    {services.map((service) => (
      <Card
        key={service.id}
        className="group hover:shadow-md transition-all duration-300 border-none bg-white flex flex-col min-h-[320px]"
      >
        <CardHeader className="space-y-4">
          <span className="text-4xl font-light text-smalt-blue-600">
            {String(service.id).padStart(2, "0")}
          </span>
          <Separator className="bg-smalt-blue-200" /> 
        </CardHeader>
        <CardContent className="space-y-4 flex-grow">
          <h3 className="font-medium text-2xl text-smalt-blue-900 group-hover:text-smalt-blue-700 transition-colors">
            {service.service}
          </h3>
          <p className="text-base text-gray-600">{service.description}</p>
        </CardContent>
        <CardFooter className="mt-auto pt-4">
            <div className="w-full flex justify-end">
              <Link
                href={service.link}
                className="flex items-center gap-2 text-smalt-blue-600 hover:text-smalt-blue-800 transition-colors group-hover:underline underline-offset-4"
              >
                Know More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
        </CardFooter>
      </Card>
    ))}
  </div>
</section> */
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
