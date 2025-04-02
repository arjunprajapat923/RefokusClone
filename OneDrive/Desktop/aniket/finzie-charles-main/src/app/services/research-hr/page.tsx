import { playFair, redHatDisplaty, schibstedGrotesk } from "@/components/fonts";
import Image from "next/image";
import ResearchServicesCards from "./services-cards";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import OtherServices from "@/components/ui/other-services";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedImageCarousel from "@/components/ui/animated-image-carousel";

// add description here
export const metadata: Metadata = {
  title: "Research",
  description: "",
};

export default function ReSearchHRPage() {
  const faqData = [
    {
      question: "What is ReSearch HR?",
      answer: (
        <div className="space-y-2 text-sm sm:text-base">
          <p>
            HR ecosystem which comprises HR Vision & Mission, HR Systems,
            Processes and Practices are not static. Organisations should
            continually review, reinvent, realign and revitalise them with the
            changing needs of their business and with the advancements in the
            research in the field.
          </p>
          <p>
            ReSearch HR is an evidence-based approach to review, reinvent and
            realign HR ecosystem to support business needs and in the light to
            the emerging knowledge.
          </p>
        </div>
      ),
    },
    {
      question: "What do you do under ReSearch HR?",
      answer:
        "We can undertake research projects, case studies, organisational surveys, exit interviews, HR Audit, PCMM Audit etc. for generating data for drawing insights for review, reinvent, realign and revitalise the HR ecosystem for business advantage.",
    },
    {
      question: "Do you support with Individual Development Plans?",
      answer:
        "Yes. Based on the competency profiling and assessment, we can develop individual development plans (IDP) for employees.",
    },
  ];

  const images = [
    "https://i.ibb.co/Yhh4LsV/pexels-yankrukov-8837463-1.jpg",
    "https://i.ibb.co/k0bsLQm/Competency-mapping-2.jpg",
    "https://i.ibb.co/kmhJcV2/PCMM-2.jpg",
  ];

  return (
    <main className="pt-16 min-h-screen">
      <section className="relative w-full min-h-[70vh] overflow-hidden bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
          <div className="relative z-10 flex flex-col justify-center p-8 md:p-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-smalt-blue-900 mb-6">
              ReSearch HR
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 mb-8 max-w-xl">
              We support organisations reSearch their HR through a continuous
              process of exploration, reflection and realignment by engaging an
              evidence based, data driven and systematic approach for
              strategizing HR practices for business advantages.
            </p>
          </div>
          <div className="relative h-64 sm:h-96 lg:h-auto">
            <AnimatedImageCarousel images={images} />
          </div>
        </div>
      </section>
      <section className="p-5 space-y-10 px-5 sm:px-7 md:px-10 lg:px-16">
        <ResearchServicesCards />
      </section>
      <section>
        <OtherServices currentLink="/services/research-hr" />
      </section>
      <section className={`${redHatDisplaty.className}`}>
        <div className="text-xl sm:text-3xl sm:p-7 lg:p-10 my-10 grid space-y-4">
          <div className="flex justify-center items-center">
            <div
              className={`border text-sm px-2 py-1 rounded-md font-medium bg-neutral-100 `}
            >
              ReSearch HR FAQs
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
  /* <section className="relative bg-gradient-to-br from-smalt-blue-900 to-smalt-blue-800 overflow-hidden">

<div className="absolute inset-0 opacity-10">
<div
  className="absolute inset-0"
  style={{
    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
    backgroundSize: "32px 32px",
  }}
/>
</div>


<div className="container mx-auto px-6 py-24">
<div className="flex flex-col lg:flex-row items-center justify-between gap-16">

  <div className="lg:w-1/2 space-y-8 text-white">
    <div className="space-y-4">
      <div className="inline-block bg-pink-500/20 px-4 py-1 rounded-full">
        <span className="text-pink-300 text-sm font-medium tracking-wider uppercase">
          Services
        </span>
      </div>

      <h1 className="text-4xl lg:text-5xl bg-smalt-blue-600 w-fit px-2 py-3">
        ReSearch HR
      </h1>
    </div>

    <p className="text-lg text-neutral-300 leading-relaxed">
      We support organisations reSearch their HR through a continuous
      process of exploration, reflection and realignment by engaging
      an evidence based, data driven and systematic approach for
      strategizing HR practices for business advantages.
    </p>
  </div>

  <div className="lg:w-1/2">
    <div className="relative">

      <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/30 to-purple-500/30 blur-2xl opacity-30 rounded-xl" />
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl transform rotate-3" />

      <div className="relative rounded-xl overflow-hidden shadow-2xl">
        <Image
          src="https://i.ibb.co/Yhh4LsV/pexels-yankrukov-8837463-1.jpg"
          alt="research hr"
          
          height={400}
          className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
        />
      </div>
    </div>
  </div>
</div>
</div>
</section> */
}
