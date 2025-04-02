import BackButton from "@/components/app/back-button";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentor Dr. Sanjay Saxena",
  description:
    "Dr. Sanjay Saxena, Professor & Chairperson, Center for Digital Learning, School of Management Sciences, Varanasi, India",
};

export default async function MentorPage() {
  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[50vh] mb-4 md:mb-12">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
            <Image
              src="https://i.ibb.co/G3Wp76L/mentor-Dr-Sanjay-Saxena.jpg"
              alt="Dr. Sanjay Saxena"
              width={600}
              priority
              height={600}
              className="w-full h-full object-cover rounded-md shadow-lg"
            />
          </div>
          <div className="flex items-center md:h-64 w-full justify-center">
            <div>
              <h1
                className={`${playFair.className} text-3xl sm:text-4xl text-center md:text-left font-semibold text-neutral-800 mb-4`}
              >
                Dr. Sanjay Saxena
              </h1>
              <p className="md:text-lg font-semibold text-center md:text-left text-neutral-600 mb-2">
                Professor
              </p>
              <p className="md:text-lg font-semibold text-center md:text-left text-neutral-600">
                School of Management Sciences, Varanasi, India
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-neutral-700">
          <p className="md:text-lg">
            Dr. Sanjay Saxena is B.Sc., M.Sc., MBA, and Ph.D. in Business
            Administration. He successfully completed Strategic management
            Course from Indian Institute of Management, Bangalore, India and
            Entrepreneurship Essentials from Harvard Business School, Boston,
            USA.
          </p>
          <p className="md:text-lg">
            With 32 years of global experience in corporate and academia,
            currently, he is a Professor at the School of Management Sciences,
            Varanasi, India. Dr. Saxena has delivered more than 300 technical
            sessions on Organizational Leadership, Life Management Skills,
            Strategic Management, Selling Dynamics, Marketing, Supply Chain
            Management, Emotional Intelligence, and Transactional Analysis, at
            various organizations in India and abroad. He authored several books
            which include &apos;Applied Strategic Management,&apos;
            &apos;Essentials of Marketing,&apos; Power of Emotional
            Intelligence,&apos; &apos;Write Your Script,&apos; and
            &apos;Leadership,&apos; are getting mammoth appreciation from
            readers. His upcoming book titled “Startup Management” will go a
            long way in strengthening the Startup ecosystem in India and abroad.
          </p>
          <p className="md:text-lg">
            He is enriched with a blend of deep academic and industry
            experiences. He worked as Marketing Manager at Kansai Nerolac Paints
            Ltd, Mumbai and at Siam Transglobal, Bangkok. He is a visiting
            Professor at Lithuanian University of Health Sciences, Kamas,
            Lithuania, Europe, and Online Professor at UNICAF Cyprus and
            University of East London, UK. He was the Project Director and
            Behavioural Scientist in the Entrepreneurial Development Programme
            for Demobilized Soldiers under the United Nations in Botswana,
            Africa for 5 years. He has also worked as Asst. Professor in the
            Dept. of Business & Economics, University of Asmara, Eritrea,
            Northeast Africa for four years.
          </p>
          <p className="md:text-lg">
            Dr. Saxena is an expert in helping business organizations for
            developing a `&apos;Blue Ocean Strategy`&apos; to get an
            extraordinary competitive advantage over competitors. He also helps
            organizations to refocus and redesign their products or services by
            using disruptive, sustaining, and process innovations.
          </p>
        </div>
        <div className="mt-12 flex justify-end">
          <BackButton />
        </div>
      </div>
    </main>
  );
}
