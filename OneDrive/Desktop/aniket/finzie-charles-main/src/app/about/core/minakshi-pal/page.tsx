import BackButton from "@/components/app/back-button";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ms Minakshi Pal",
  description: "Director & Co-Founder",
};

export default async function MinakshiPalPage() {
  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[50vh] mb-4 md:mb-12">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
            <Image
              src="https://i.ibb.co/tHNMXtY/core-minakshi-pal.jpg"
              alt="Dr. Minakshi Pal"
              width={600}
              height={600}
              priority
              className="w-full h-full object-cover rounded-md shadow-lg"
            />
          </div>
          <div className="flex items-center md:h-64 w-full justify-center">
            <div>
              <h1
                className={`${playFair.className} text-3xl sm:text-4xl text-center md:text-left font-semibold text-neutral-800 mb-4`}
              >
                Ms Minakshi Pal
              </h1>
              <p className="md:text-lg font-semibold text-center md:text-left text-neutral-600 mb-2">
                Director & Co-Founder
              </p>
              {/* <p className="md:text-lg text-center font-semibold md:text-left text-neutral-600">
                First woman to get a Ph.D. degree in Statistics, University of
                Calcutta
              </p> */}
            </div>
          </div>
        </div>

        <div className="space-y-6 text-neutral-700">
          <p className="md:text-lg">
            Ms. Minakshi Pal is an award-winning corporate trainer and content
            development specialist with over two decades of cross-cultural
            experience in delivering soft skill workshops at premier business
            schools, public institutions, and multinational companies across
            South and Southeast Asia.
          </p>
          <p className="md:text-lg">
            Passionate about helping people and businesses grow to their full
            potential, she has carefully developed a reputation for driving
            optimal outcomes on international projects across a range of modern
            industries - from export goods and learning systems to call centres
            and personnel management, Ms. Minakshi has built a diverse and
            globally successful business portfolio. Some career highlights
            include her transformational learning experiences as Programme
            Director for the National Institute of Personnel Management (NIPM),
            Project Manager for Global Outsourcing Solutions - a Houston, USA
            based campaign providing company, and Head of Personnel and
            Administration Department of the Eastern Zone at Zee Interactive
            Learning Systems Ltd.
          </p>
          <p className="md:text-lg">
            Throughout her career, Ms Minakshi&apos;s passion for strategic
            corporate communication and emotional intelligence as effective
            tools of quantifiable growth has helped many businesses streamline
            their operations and boost employee morale. Creative and practical,
            she is as comfortable coaching university students through the
            nuances of interpersonal communication in a lecture hall as she is
            leading conflict resolution workshops for C-suite executives in a
            conference room. Her expertise in the fields of management
            communication and employee relations are extensively documented in
            her research publications, including “Bias in Communication: A study
            in the context of India&apos;s Business World”, peer reviewed
            proceedings volume of Global Conference on Business and Finance,
            (co-authors S. Ghosh and PP, Sengupta, and “Communication”),
            Communique (Quarterly Newsletter of Indian Association of Quality,
            Productivity and Reliability).
          </p>
          <p className="md:text-lg">
            With a post graduate degree from India and professional
            certification in Team-Centred Leadership from Pinnacle Management
            Group in Missouri, USA, Ms. Minakshi is an articulate community
            leader with innovative bent of mind. Having lived and worked in
            cities across India and Bangladesh, she is focussed on improving
            transparency, inclusivity in modern south Asian workplace.
          </p>
        </div>
        <div className="mt-12 flex justify-end">
          <BackButton />
        </div>
      </div>
    </main>
  );
}
