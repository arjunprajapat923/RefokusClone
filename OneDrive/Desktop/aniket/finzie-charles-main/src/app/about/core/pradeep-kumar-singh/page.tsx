import BackButton from "@/components/app/back-button";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pradeep Kumar Singh",
  description: "Director",
};

export default async function PradeepKumarSingh() {
  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[50vh] mb-4 md:mb-12">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
            <Image
              src="https://i.ibb.co/rkLW3nf/core-pradeep-kumar-singh.jpg"
              alt="Pradeep Kumar Singh"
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
                Pradeep Kumar Singh
              </h1>
              <p className="md:text-lg font-semibold text-center md:text-left text-neutral-600 mb-2">
                Director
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
            With three decades of extensive HR experience across diverse
            industries such as mining, electronics (solar), railway signalling,
            defence equipment manufacturing and IT, Mr. P K Singh, a seasoned HR
            professional has built a distinguished career. He holds an Executive
            Postgraduate Programme (EPGP) in strategic HR from IIM Rachi, a
            Prost graduate Diploma in Personnel management from XISS Ranchi, a
            Master&apos;s in Molecular Biology, and an LLB from Ranchi
            University.
          </p>
          <p className="md:text-lg">
            Starting his career in 1994 with Coal India Ltd as a Personnel/ HR
            Officer. He made significant contributions to the growth of various
            public sector undertakings, particularly in areas like recruitment,
            onboarding, deployment, training & development, employee retention
            and HR Policy development.
          </p>
          <p className="md:text-lg">
            His expertise extends beyond PSUs, having served as an HR Advisor
            and Business Development Advisor for law firms and LLPs in Delhi and
            as an HR business Partner and recruiter for IT firms in UAE.
          </p>
          <p className="md:text-lg">
            Currently based in Australia, he continues to leverage his HR skills
            as an Advisor to companies dedicated to reducing carbon footprints,
            demonstrating his commitment in impactful HR practices across
            industries and regions.
          </p>
        </div>
        <div className="mt-12 flex justify-end">
          <BackButton />
        </div>
      </div>
    </main>
  );
}
