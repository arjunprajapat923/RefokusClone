import { playFair, redHatDisplaty, schibstedGrotesk } from "@/components/fonts";
import Image from "next/image";
import CoachingAndTrainingCards from "./services-cards";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import OtherServices from "@/components/ui/other-services";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import AnimatedImageCarousel from "@/components/ui/animated-image-carousel";

export const metadata: Metadata = {
  title: "Coaching and Training",
  description: "",
};

export default function CoachingAndTrainigPage() {
  const faqData = [
    {
      question: "What services are available under Coaching?",
      answer: (
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
          <li>Executive coaching for managers</li>
          <li>Leadership coaching</li>
          <li>Supporting organizations develop a Coaching Culture</li>
          <li>Coaching for individual professionals</li>
        </ul>
      ),
    },
    {
      question: "Do you provide mentoring service?",
      answer: (
        <div className="space-y-3 text-sm sm:text-base">
          <p>Yes. We provide mentoring services in several ways:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Mentoring service for organizational members and individual
              professionals
            </li>
            <li>
              Mentor Development Training for developing a pool of mentors
            </li>
            <li>
              Support for institutionalizing Mentoring as a talent development
              intervention
            </li>
          </ul>
        </div>
      ),
    },
    {
      question: "What training do you impart?",
      answer: (
        <div className="space-y-3 text-sm sm:text-base">
          <p>Our core training areas include:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Mentor Development Programme</li>
            <li>Soft Skill Training</li>
            <li>HR for Non-HR/ Line Managers Training</li>
            <li>Art of Giving Feedback to Managers and Supervisors</li>
            <li>Manager as Coach Training Programme</li>
            <li>Labor Laws compliance behavior Training</li>
            <li>HR orientation training for MSME managers</li>
          </ul>
        </div>
      ),
    },
    {
      question: "Do you provide support for developing emotional Intelligence?",
      answer:
        "Yes. We can provide consultation and coaching on emotional intelligence. We have developed a well-defined and structured processes for strengthening emotional intelligence as a competency.",
    },
    {
      question: "Do you have any programme for Change Management?",
      answer:
        "Yes. We support organisations to develop Change Management as an organisational competency by institutionalizing an Enterprises Change Management System. We can design a ECM System to suit to the organisation and impart training for orientation on change management.",
    },
  ];
  const images = [
    "https://i.ibb.co/pXT70BT/Mentoring-2.jpg",
    "https://i.ibb.co/6Xjsbfj/Leadership-coaching-2.jpg",
    "https://i.ibb.co/Zm8G9nj/hr-non-hr.jpg",
  ];
  return (
    <main className="pt-16 min-h-screen">
      {/*  */}
      <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-neutral-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-[300px] lg:h-[600px] w-full">
              <AnimatedImageCarousel images={images} />
            </div>
            <div className="lg:pl-8">
              <h1
                className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-neutral-800 ${playFair.className}`}
              >
                Coaching & Training
              </h1>
              <p className="text-base md:text-lg mb-8 max-w-xl p-6 font-normal text-neutral-600">
                We focus on the organizational culture - the tacit social order
                of an organisation that shapes attitudes and behaviour in
                wide-ranging and durable ways - by supporting the organisation
                to cultivate and move toward a culture of coaching and learning.
                We believe that when properly aligned with personal values,
                drives, and needs, culture can unleash tremendous amounts of
                energy and creativity toward a shared purpose and foster an
                organization&apos;s capacity to thrive in any challenging
                environment.
              </p>
              {/* <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300">
              Learn More
            </button> */}
            </div>
          </div>
        </div>
      </section>
      <section className="p-5 space-y-10 px-5 sm:px-7 md:px-10 lg:px-16">
        <CoachingAndTrainingCards />
      </section>
      <section>
        <OtherServices currentLink="/services/coaching-training" />
      </section>
      <section className={`${redHatDisplaty.className}`}>
        <div className="text-xl sm:text-3xl sm:p-7 lg:p-10 my-10 grid space-y-4">
          <div className="flex justify-center items-center">
            <div
              className={`border text-sm px-2 py-1 rounded-md font-medium bg-neutral-100 `}
            >
              Coaching & Training FAQs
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
        {/* Background Pattern */
}
//   <div className="absolute inset-0 opacity-10">
//     <div
//       className="absolute inset-0"
//       style={{
//         backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
//         backgroundSize: "32px 32px",
//       }}
//     />
//   </div>

//   {/* Main Content */}
//   <div className="container mx-auto px-6 py-24">
//     <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
//       {/* Left Content */}
//       <div className="lg:w-1/2 space-y-8 text-white">
//         <div className="space-y-4">
//           <div className="inline-block bg-pink-500/20 px-4 py-1 rounded-full">
//             <span className="text-pink-300 text-sm font-medium tracking-wider uppercase">
//               Services
//             </span>
//           </div>

//           <h1 className="text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent lg:h-16">
//             Coaching & Training
//           </h1>
//         </div>

// <p className="text-lg text-gray-300 leading-relaxed">
//   We focus on the organizational culture - the tacit social order
//   of an organisation that shapes attitudes and behaviour in
//   wide-ranging and durable ways - by supporting the organisation
//   to cultivate and move toward a culture of coaching and learning.
//   We believe that when properly aligned with personal values,
//   drives, and needs, culture can unleash tremendous amounts of
//   energy and creativity toward a shared purpose and foster an
//   organization&apos;s capacity to thrive in any challenging
//   environment.
// </p>

//         {/* <div className="pt-4">
//           <Link href="/contact" className="hover:cursor-pointer">
//             <Button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-6 px-8 rounded-full text-lg transition-all duration-200 hover:shadow-lg hover:shadow-pink-500/25 flex items-center">
//               Get Started
//               <ArrowRight className="w-4 h-4 ml-1" />
//             </Button>
//           </Link>
//         </div> */}
//       </div>

//       {/* Right Image */}
//       <div className="lg:w-1/2">
//         <div className="relative">
//           {/* Decorative Elements */}
//           <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/30 to-purple-500/30 blur-2xl opacity-30 rounded-xl" />
//           <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-xl transform rotate-3" />

//           {/* Main Image */}
// <div className="relative rounded-xl overflow-hidden shadow-2xl">
//   <Image
//     src="https://i.ibb.co/7rjcPwp/Coaching-culture-5.jpg"
//     alt="coaching and training services"
//
//     height={400}
//     className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
//   />
// </div>
//         </div>
//       </div>
//     </div>
//   </div>
// {/* </section> */}
