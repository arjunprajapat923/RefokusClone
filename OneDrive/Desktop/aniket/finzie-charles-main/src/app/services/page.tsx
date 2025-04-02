import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { playFair, redHatDisplaty } from "@/components/fonts";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the range of services offered by Theopraxhr to help you achieve your goals.",
};

interface ServiceProps {
  id: number;
  title: string;
  description: string;
  services?: string[];
  image: string;
  alt: string;
  icon: JSX.Element;
  link: string;
}

export default async function ServicesPage() {
  // const faqData = [
  //   {
  //     question: "What services do TheoPraxHR provide?",
  //     answer: (
  //       <div className="space-y-2 text-sm sm:text-base">
  //         <p>We offer our services under 4 segments:</p>
  //         <ol className="list-alpha space-y-2 pl-4">
  //           <li>
  //             <strong>HR Consulting</strong> - Offers customised HR services to
  //             meet the specific needs of large and small organisations regarding
  //             their people strategies, processes and practices and labour law
  //             compliances. We offer an ecosystem-based approach to human
  //             resource management.
  //           </li>
  //           <li>
  //             <strong>Coaching and Training</strong> - Offer executive coaching,
  //             leadership coaching and interventions for institutionalising
  //             coaching and mentoring as strategic initiatives and for
  //             cultivating a coaching culture in organisations for unleashing
  //             innate capabilities of people for business advantage. Training
  //             includes Soft Skill Training, HR for Line Managers, Mentor
  //             Development Programme, Change Management and Manager as Coach.
  //           </li>
  //           <li>
  //             <strong>ReSearhHR</strong> - Offers to revitalise HR systems and
  //             processes of organisations through an evidence-based approach. We
  //             conduct HR Audit, Employee Surveys, PCMM audit, Review Role
  //             Profiles, Review the Measures, Metrics and Analytics related to
  //             people management to draw insights to realign HR with the business
  //             needs.
  //           </li>
  //           <li>
  //             <strong>MSME HR</strong> - Offers guidance and support to MSMEs to
  //             develop an HR ecosystem, considering their unique challenges and
  //             constraints, for building a sustainable business through people
  //             advantage.
  //           </li>
  //         </ol>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "How Do I Schedule a Free Consultation?",
  //     answer: (
  //       <div className="text-sm sm:text-base">
  //         You can schedule a free consultation with us on your convenient time
  //         and date. Please visit our <Link href={"/contact"}>contact</Link>{" "}
  //         page.
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Since when are you in the HR consulting business?",
  //     answer:
  //       "As a company, TheoPraxHR Coach & ReaSearch is a newly incorporated private limited company in the year 2024. But our core leadership team is very experienced in the field of HR. They have more than 20 years of experience in core HR Functions.",
  //   },
  //   {
  //     question:
  //       "Do You Offer HR Advice and Support for Individual Professionals?",
  //     answer:
  //       "Yes. One of our endeavours is to support professional development of young professionals to excel in their respective field. We also provide Executive Coaching, Mentoring and Soft Skill Training for professional development of budding professionals and experienced managers.",
  //   },
  //   {
  //     question: "What Industries Do You Serve?",
  //     answer: (
  //       <div className="space-y-2 text-sm sm:text-base">
  //         <p>We can serve a wide range of industries, including:</p>
  //         <ul className="list-disc pl-4">
  //           <li>Manufacturing</li>
  //           <li>Mining</li>
  //           <li>MSMEs</li>
  //           <li>Environmental Science & Sustainability</li>
  //           <li>Pharmaceutical & Medical Devices</li>
  //           <li>Logistics & Engineering</li>
  //           <li>Industries in Service Sector</li>
  //         </ul>
  //         <p>
  //           Our services are tailored to meet the specific needs of each
  //           industry, with a focus on sustainability and operational excellence.
  //         </p>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Can TheoPraxHR support on virtual mode?",
  //     answer:
  //       "Yes, we can offer virtual support as per client's need. Our team can support you with HR consulting questions and support; Coaching and Mentoring on virtual mode.",
  //   },
  //   {
  //     question:
  //       "Can TheoPraxHR help creating HR Manual and Employee handbooks?",
  //     answer:
  //       "Yes, we can develop a comprehensive HR manual and employee handbooks.",
  //   },
  //   {
  //     question: "How will you protect client information?",
  //     answer:
  //       "As per our confidentiality policy, information shared by clients will never be shared without expressed permission of the clients. All soft copy information shall remain password protected and hard copies under confidential section. The company is accountable to honour the confidentiality clauses of the terms of agreement.",
  //   },
  //   {
  //     question: "What services are available under Coaching?",
  //     answer: (
  //       <div className="space-y-2 text-sm sm:text-base">
  //         <p>
  //           We provide Executive Coaching services to managers of organisations
  //           as per their requirement. We also provide executive coaching
  //           services to individual professionals for their development. The
  //           coaching service include:
  //         </p>
  //         <ul className="list-decimal pl-4 space-y-2">
  //           <li>Executive coaching for managers</li>
  //           <li>Leadership coaching</li>
  //           <li>Supporting organizations develop a Coaching Culture</li>
  //           <li>Coaching for individual professionals</li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Do you provide mentoring service?",
  //     answer: (
  //       <div className="space-y-2 text-sm sm:text-base">
  //         <p>
  //           Yes. We provide mentoring service to organisational members on being
  //           sponsored and individual professionals for their professional
  //           development.
  //         </p>
  //         <p>
  //           We also provide Mentor Development Training for developing a pool of
  //           mentors for organisations.
  //         </p>
  //         <p>
  //           Further, we support organisations to institutionalize Mentoring as a
  //           talent development intervention.
  //         </p>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "What training do you impart?",
  //     answer: (
  //       <div className="space-y-2 text-sm sm:text-base">
  //         <p className="font-normal">Our core training areas include:</p>
  //         <ul className="list-decimal pl-4 space-y-2">
  //           <li>Mentor Development Programme</li>
  //           <li>Soft Skill Training</li>
  //           <li>HR for Non-HR/ Line Managers Training</li>
  //           <li>Art of Giving Feedback to Managers and Supervisors</li>
  //           <li>Manager as Coach Training Programme</li>
  //           <li>Labor Laws compliance behavior Training</li>
  //           <li>HR orientation training for MSME managers</li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Do you provide support for developing emotional Intelligence?",
  //     answer:
  //       "Yes. We can provide consultation and coaching on emotional intelligence. We have developed a well-defined and structured processes for strengthening emotional intelligence as a competency.",
  //   },
  //   {
  //     question: "Do you have any programme for Change Management?",
  //     answer:
  //       "Yes. We support organisations to develop Change Management as an organisational competency by institutionalizing an Enterprises Change Management System. We can design a ECM System to suit to the organisation and impart training for orientation on change management.",
  //   },
  //   {
  //     question: "What services are available under Coaching?",
  //     answer: (
  //       <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
  //         <li>Executive coaching for managers</li>
  //         <li>Leadership coaching</li>
  //         <li>Supporting organizations develop a Coaching Culture</li>
  //         <li>Coaching for individual professionals</li>
  //       </ul>
  //     ),
  //   },
  //   {
  //     question: "Do you provide mentoring service?",
  //     answer: (
  //       <div className="space-y-3 text-sm sm:text-base">
  //         <p>Yes. We provide mentoring services in several ways:</p>
  //         <ul className="list-disc pl-5 space-y-2">
  //           <li>
  //             Mentoring service for organizational members and individual
  //             professionals
  //           </li>
  //           <li>
  //             Mentor Development Training for developing a pool of mentors
  //           </li>
  //           <li>
  //             Support for institutionalizing Mentoring as a talent development
  //             intervention
  //           </li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "What training do you impart?",
  //     answer: (
  //       <div className="space-y-3 text-sm sm:text-base">
  //         <p>Our core training areas include:</p>
  //         <ul className="list-disc pl-5 space-y-2">
  //           <li>Mentor Development Programme</li>
  //           <li>Soft Skill Training</li>
  //           <li>HR for Non-HR/ Line Managers Training</li>
  //           <li>Art of Giving Feedback to Managers and Supervisors</li>
  //           <li>Manager as Coach Training Programme</li>
  //           <li>Labor Laws compliance behavior Training</li>
  //           <li>HR orientation training for MSME managers</li>
  //         </ul>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "Do you provide support for developing emotional Intelligence?",
  //     answer:
  //       "Yes. We can provide consultation and coaching on emotional intelligence. We have developed a well-defined and structured processes for strengthening emotional intelligence as a competency.",
  //   },
  //   {
  //     question: "Do you have any programme for Change Management?",
  //     answer:
  //       "Yes. We support organisations to develop Change Management as an organisational competency by institutionalizing an Enterprises Change Management System. We can design a ECM System to suit to the organisation and impart training for orientation on change management.",
  //   },
  //   {
  //     question: "What is ReSearch HR?",
  //     answer: (
  //       <div className="space-y-2 text-sm sm:text-base">
  //         <p>
  //           HR ecosystem which comprises HR Vision & Mission, HR Systems,
  //           Processes and Practices are not static. Organisations should
  //           continually review, reinvent, realign and revitalise them with the
  //           changing needs of their business and with the advancements in the
  //           research in the field.
  //         </p>
  //         <p>
  //           ReSearch HR is an evidence-based approach to review, reinvent and
  //           realign HR ecosystem to support business needs and in the light to
  //           the emerging knowledge.
  //         </p>
  //       </div>
  //     ),
  //   },
  //   {
  //     question: "What do you do under ReSearch HR?",
  //     answer:
  //       "We can undertake research projects, case studies, organisational surveys, exit interviews, HR Audit, PCMM Audit etc. for generating data for drawing insights for review, reinvent, realign and revitalise the HR ecosystem for business advantage.",
  //   },
  //   {
  //     question: "Do you support with Individual Development Plans?",
  //     answer:
  //       "Yes. Based on the competency profiling and assessment, we can develop individual development plans (IDP) for employees.",
  //   },
  // ];

  const images = [
    "https://i.ibb.co/Yhh4LsV/pexels-yankrukov-8837463-1.jpg",
    "https://i.ibb.co/Yhh4LsV/pexels-yankrukov-8837463-1.jpg",
    "https://i.ibb.co/Yhh4LsV/pexels-yankrukov-8837463-1.jpg",
  ];

  const faqData = [
    {
      question: "What services do TheoPraxHR provide?",
      answer: (
        <div className="space-y-2">
          <p>We offer our services under 4 segments:</p>
          <ol className="list-alpha space-y-2 pl-4">
            <li>
              <strong>HR Consulting</strong> - Offers customised HR services to
              meet the specific needs of large and small organisations regarding
              their people strategies, processes and practices and labour law
              compliances. We offer an ecosystem-based approach to human
              resource management.
            </li>
            <li>
              <strong>Coaching and Training</strong> - Offer executive coaching,
              leadership coaching and interventions for institutionalising
              coaching and mentoring as strategic initiatives and for
              cultivating a coaching culture in organisations for unleashing
              innate capabilities of people for business advantage. Training
              includes Soft Skill Training, HR for Line Managers, Mentor
              Development Programme, Change Management and Manager as Coach.
            </li>
            <li>
              <strong>ReSearhHR</strong> - Offers to revitalise HR systems and
              processes of organisations through an evidence-based approach. We
              conduct HR Audit, Employee Surveys, PCMM audit, Review Role
              Profiles, Review the Measures, Metrics and Analytics related to
              people management to draw insights to realign HR with the business
              needs.
            </li>
            <li>
              <strong>MSME HR</strong> - Offers guidance and support to MSMEs to
              develop an HR ecosystem, considering their unique challenges and
              constraints, for building a sustainable business through people
              advantage.
            </li>
          </ol>
        </div>
      ),
    },
    {
      question: "How Do I Schedule a Free Consultation?",
      answer: (
        <div>
          You can schedule a free consultation with us on your convenient time
          and date. Please visit our <Link href={"/contact"}>contact</Link>{" "}
          page.
        </div>
      ),
    },
    {
      question: "Since when are you in the HR consulting business?",
      answer:
        "As a company, TheoPraxHR Coach & ReaSearch is a newly incorporated private limited company in the year 2024. But our core leadership team is very experienced in the field of HR. They have more than 20 years of experience in core HR Functions.",
    },
    {
      question:
        "Do You Offer HR Advice and Support for Individual Professionals?",
      answer:
        "Yes. One of our endeavours is to support professional development of young professionals to excel in their respective field. We also provide Executive Coaching, Mentoring and Soft Skill Training for professional development of budding professionals and experienced managers.",
    },
    {
      question: "What Industries Do You Serve?",
      answer: (
        <div className="space-y-2 text-sm sm:text-base">
          <p>We can serve a wide range of industries, including:</p>
          <ul className="list-disc pl-4">
            <li>Manufacturing</li>
            <li>Mining</li>
            <li>MSMEs</li>
            <li>Environmental Science & Sustainability</li>
            <li>Pharmaceutical & Medical Devices</li>
            <li>Logistics & Engineering</li>
            <li>Industries in Service Sector</li>
          </ul>
          <p>
            Our services are tailored to meet the specific needs of each
            industry, with a focus on sustainability and operational excellence.
          </p>
        </div>
      ),
    },
    {
      question: "Can TheoPraxHR support on virtual mode?",
      answer:
        "Yes, we can offer virtual support as per client's need. Our team can support you with HR consulting questions and support; Coaching and Mentoring on virtual mode.",
    },
    {
      question:
        "Can TheoPraxHR help creating HR Manual and Employee handbooks?",
      answer:
        "Yes, we can develop a comprehensive HR manual and employee handbooks.",
    },
    {
      question: "How will you protect client information?",
      answer:
        "As per our confidentiality policy, information shared by clients will never be shared without expressed permission of the clients. All soft copy information shall remain password protected and hard copies under confidential section. The company is accountable to honour the confidentiality clauses of the terms of agreement.",
    },
  ];

  return (
    <main className="pt-16 min-h-screen">
      <section className="bg-white">
        <div className="w-full h-[20rem] md:h-[35rem] sm:h-[25rem] lg:h-[40rem] p-10 lg:p-20 relative">
          <Image
            src="https://i.ibb.co/d0Tgh66/cytonn-photography-n95-VMLxq-M2-I-unsplash.jpg"
            alt="service-image"
            width={800}
            height={900}
            priority
            className="w-full h-full object-cover bg-center rounded-tl-[5rem] sm:rounded-tl-[10rem]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1
              className={`text-4xl md:text-6xl lg:text-8xl font-bold text-white ${playFair.className}`}
            >
              Our Services
            </h1>
          </div>
        </div>
      </section>
      <section className="p-5 pt-0 grid space-y-5 justify-center bg-white items-center">
        <div className="p-5">
          <div className="w-full text-center flex justify-center">
            <h3 className="font-normal text-red-500 mb-5 underline underline-offset-4 text-xl md:text-2xl ">
              WHY CHOOSE US
            </h3>
          </div>
          <div className="w-full flex justify-center">
            <p className="text-center  max-w-2xl text-base sm:text-xl font-medium text-neutral-800">
              We adopt an ecosystem approach to human resource management which
              makes the line of sight between HR strategies and the business
              results very clear. We ensure you get the cost effective and
              result driven HR solutions for building a thriving business. Your
              success is our passion and we are driven by our passion.
              {/* Our process is a{" "} */}
              {/* <span className="text-smalt-blue-500">dynamic</span> and{" "}
              <span className="text-smalt-blue-500">collaborative</span> journey */}
            </p>
          </div>
        </div>
      </section>
      <section className="p-5 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* First Service - Standard Left-Right Layout */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-2xl group">
              <div className="transform transition-transform duration-300 hover:scale-105">
                <Image
                  src="https://i.ibb.co/BsCb9y4/consultancy-image.jpg"
                  alt="Consulting services"
                  width={900}
                  height={900}
                  priority
                  className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
              </div>
            </div>
            <div className="flex flex-col space-y-6 md:px-6">
              <h3 className="text-4xl font-semibold ">Consulting</h3>
              <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-gray-700">
                Our consulting services focus on supporting organizations
                succeed in designing and revitalizing HR value chain (vision,
                mission, strategies, systems, process and practices) by adopting
                a high yield ecosystem approach so that the organizations thrive
                by people advantage.
              </p>
              <Link
                href="/services/consulting"
                className="group inline-flex items-center space-x-2 text-smalt-blue-600 hover:text-smalt-blue-700 transition-colors duration-200 w-fit"
              >
                <span className="font-medium group-hover:underline underline-offset-4">
                  Know more
                </span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
          {/* https://i.ibb.co/YBSBpyp/pexels-mikhail-nilov-6981024.jpg */}
          {/* Second Service - Overlapping Design */}
          <div className="relative h-[600px] rounded-2xl overflow-hidden group">
            <Image
              src="https://i.ibb.co/pXT70BT/Mentoring-2.jpg"
              alt="coaching and training services"
              width={1920}
              height={1080}
              priority
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
              <div className="max-w-2xl">
                <h3 className="text-4xl font-semibold mb-6">
                  Coaching & Training
                </h3>
                <p className="text-sm sm:text-base lg:text-lg leading-relaxed mb-8 text-gray-100">
                  We focus on the organizational culture - the tacit social
                  order of an organisation that shapes attitudes and behaviour
                  in wide-ranging and durable ways - by supporting the
                  organisation to cultivate and move toward a culture of
                  coaching and learning. We believe that when properly aligned
                  with personal values, drives, and needs, culture can unleash
                  tremendous amounts of energy and creativity toward a shared
                  purpose and foster an organization&apos;s capacity to thrive
                  in any challenging environment.
                </p>
                <Link
                  href="/services/coaching-training"
                  className="group inline-flex items-center space-x-2 text-white hover:text-gray-200 transition-colors duration-200"
                >
                  <span className="font-medium group-hover:underline underline-offset-4">
                    Know more
                  </span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          </div>

          {/* Third Service - Full Width with Text Overlay */}
          <div className="relative">
            <div className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-smalt-blue-50 rounded-2xl -z-10" />
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col space-y-6 md:px-6 order-2 md:order-1">
                <h3 className="text-4xl font-semibold ">ReSearch HR</h3>
                <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-gray-700">
                  We support organisations reSearch their HR through a
                  continuous process of exploration, reflection and realignment
                  by engaging an evidence based, data driven and systematic
                  approach for strategizing HR practices for business
                  advantages.
                </p>
                <Link
                  href="/services/research-hr"
                  className="group inline-flex items-center space-x-2 text-smalt-blue-600 hover:text-smalt-blue-700 transition-colors duration-200 w-fit"
                >
                  <span className="font-medium group-hover:underline underline-offset-4">
                    Know more
                  </span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
              <div className="relative overflow-hidden rounded-2xl group order-1 md:order-2">
                <div className="transform transition-transform duration-300 hover:scale-105">
                  <Image
                    src="https://i.ibb.co/Yhh4LsV/pexels-yankrukov-8837463-1.jpg"
                    alt="research hr services"
                    width={900}
                    height={900}
                    priority
                    className="w-full h-[500px] object-cover rounded-2xl shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
                </div>
              </div>
            </div>
          </div>

          {/* fourth service */}
          <div className="relative h-[600px] rounded-2xl overflow-hidden group">
            <Image
              src="https://i.ibb.co/xq5nTMr/MSME-4.jpg"
              alt="msme-hr services"
              width={1920}
              height={1080}
              priority
              className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
              <div className="max-w-2xl">
                <h3 className="text-4xl font-semibold mb-6">MSME-HR</h3>
                <p className="text-sm sm:text-base lg:text-lg leading-relaxed mb-8 text-gray-100">
                  We focus on MSMEs who either do not have a human resource
                  department or who have entry or junior level HR professionals.
                  We support these organisations to set up HR infrastructure
                  within their organisation. Our services include creating an HR
                  ecosystem that fit to their unique business context,
                  challenges, and business imperatives.
                </p>
                <Link
                  href="/services/msme-hr"
                  className="group inline-flex items-center space-x-2 text-white hover:text-gray-200 transition-colors duration-200"
                >
                  <span className="font-medium group-hover:underline underline-offset-4">
                    Know more
                  </span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={`${redHatDisplaty.className}`}>
        <div className="text-xl sm:text-3xl sm:p-7 lg:p-10 my-10 grid space-y-4">
          <div className="flex justify-center items-center">
            <div
              className={`border text-sm px-2 py-1 rounded-md font-medium bg-neutral-100 `}
            >
              TheoPraxHR FAQs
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
      {/* <Slideshow /> */}
      {/* <section>
          <ImageSlider images={images}/>
      </section> */}
    </main>
  );
}

// {/* Horizontal Scroll Section */}
// <div className="relative overflow-hidden py-12">
// <div className="flex space-x-8 overflow-x-auto scrollbar-hide pb-8">
//   <div className="flex-none w-[600px] relative rounded-2xl overflow-hidden">
//     <Image
//       src="/consulting.jpg"
//       alt="ReSearch HR"
//
//       height={400}
//       className="w-full h-[400px] object-cover"
//     />
//     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
//     <div className="absolute bottom-0 p-8 text-white">
//       <h3 className="text-3xl font-semibold mb-4">ReSearch HR</h3>
//       <p className="text-gray-200 mb-4">Evidence-based, data-driven approach for strategizing HR practices.</p>
//       <Link
//         href="/services/research"
//         className="text-white hover:text-gray-200 font-medium inline-flex items-center"
//       >
//         Discover More
//         <ArrowRight className="ml-2 w-4 h-4" />
//       </Link>
//     </div>
//   </div>

//   <div className="flex-none w-[600px] relative rounded-2xl overflow-hidden">
//     <Image
//       src="/consulting.jpg"
//       alt="MSME-HR"
//
//       height={400}
//       className="w-full h-[400px] object-cover"
//     />
//     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
//     <div className="absolute bottom-0 p-8 text-white">
//       <h3 className="text-3xl font-semibold mb-4">MSME-HR</h3>
//       <p className="text-gray-200 mb-4">Tailored HR solutions for small and medium enterprises.</p>
//       <Link
//         href="/services/msme"
//         className="text-white hover:text-gray-200 font-medium inline-flex items-center"
//       >
//         Learn More
//         <ArrowRight className="ml-2 w-4 h-4" />
//       </Link>
//     </div>
//   </div>
// </div>
// </div>
