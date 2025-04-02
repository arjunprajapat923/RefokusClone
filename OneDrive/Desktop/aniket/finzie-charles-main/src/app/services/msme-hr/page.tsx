import { playFair, redHatDisplaty, schibstedGrotesk } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";
import MsmeHRServicesCards from "./services-cards";
import OtherServices from "@/components/ui/other-services";
import { Accordion } from "@radix-ui/react-accordion";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedImageCarousel from "@/components/ui/animated-image-carousel";

export const metadata: Metadata = {
  title: "MSME-HR",
  description: "",
};

export default function MsmeHRPage() {
  const faqData = [
    {
      question: "What specific services can you offer for MSMEs?",
      answer: (
        <div className="space-y-2 text-sm sm:text-base">
          <p>
            The challenges & opportunities, and the strength & constraints of
            MSMEs are different from large business organisations. Therefore, it
            is a futile strategy for MSMEs to imitate large organisations for HR
            whose business challenges and imperatives are quite different.
          </p>
          <p>We support MSMEs with the following services:</p>
          <ul className="list-disc pl-4 space-y-2 ">
            <li>
              Designing HR framework such as Performance Management System,
              Training & Development framework, Compensation Planning, Manpower
              Planning, Productivity Improvement Programmes, Manpower Sourcing
              Strategy, Legal Compliances, Employee Relations etc.
            </li>
            <li>Executive Coaching services to managers and supervisors</li>
            <li>Mentoring Service to supervisors</li>
            <li>Supervisory development programme</li>
            <li>Formalisation of HR (Manuals and Employee handbooks)</li>
            <li>HR Orientation training for managers and supervisors</li>
            <li>Basic Management Development programme</li>
            <li>Leadership development programme</li>
            <li>Soft skill training programme</li>
            <li>Legal services</li>
            <li>Designing employee related documents</li>
          </ul>
        </div>
      ),
    },
    {
      question: "What is Micro HR?",
      answer: (
        <div className="space-y-2 text-sm sm:text-base">
          <p>
            Micro HR is HR service support to Micro organisations. Micro
            organisations, in general, do not have any formal HR practices. They
            do not have a trained HR professional. HR is managed informally and
            at personal level, by leveraging the relationship between the owner
            and the employees.
          </p>
          <p>
            We support Micro organisations by providing guidance and advices
            for:
          </p>
          <ul className="list-disc pl-4 space-y-2">
            <li>Sourcing and managing their employees</li>
            <li>Complying with labour laws</li>
            <li>Skill development</li>
            <li>Productivity improvement</li>
            <li>Supervisory skill development training</li>
          </ul>
        </div>
      ),
    },
  ];

  const images = [
    "https://i.ibb.co/xq5nTMr/MSME-4.jpg",
    "https://i.ibb.co/whcGL3C/HR-Ecosystem-for-MSMEs.jpg",
    "https://i.ibb.co/1nQ0pwb/Micro-HR-1.jpg",
  ];

  return (
    <main className="pt-16 min-h-screen">
      <section className="bg-white min-h-[70vh] flex items-center overflow-hidden">
        <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row items-center justify-between relative">
          {/* Left Content */}
          <div className="md:w-1/2 z-10 p-4">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              MSME-HR
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed">
              We focus on MSMEs who either do not have a human resource
              department or who have entry or junior level HR professionals. We
              support these organisations to set up HR infrastructure within
              their organisation.
            </p>
            {/* <button className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-lime-600 transition duration-300">
            Get started
          </button> */}
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 relative mt-8 md:mt-0">
            <div className="absolute top-0 right-0 w-[120%] h-[100%] bg-tonys-pink-200 rounded-full transform translate-x-1/4 translate-y-1/4 z-0"></div>
            <div className="absolute bottom-0 right-0 w-[60%] h-[60%] bg-smalt-blue-600 rounded-full transform translate-x-1/3 translate-y-1/4 z-0"></div>
            <div className="relative rounded-md z-10 w-full h-64 sm:h-80 md:h-96 lg:h-[400px] xl:h-[500px] overflow-hidden">
              <AnimatedImageCarousel images={images} />
            </div>
          </div>
        </div>
      </section>
      <section className="p-5 space-y-10 px-5 sm:px-7 md:px-10 lg:px-16">
        <MsmeHRServicesCards />
      </section>
      <section>
        <OtherServices currentLink="/services/msme-hr" />
      </section>
      <section className={`${redHatDisplaty.className}`}>
        <div className="text-xl sm:text-3xl sm:p-7 lg:p-10 my-10 grid space-y-4">
          <div className="flex justify-center items-center">
            <div
              className={`border text-sm px-2 py-1 rounded-md font-medium bg-neutral-100 `}
            >
              MSME-HR FAQs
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
