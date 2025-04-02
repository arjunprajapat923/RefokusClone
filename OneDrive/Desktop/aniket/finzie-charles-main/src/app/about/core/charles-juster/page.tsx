import BackButton from "@/components/app/back-button";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Charles Juster",
  description: "CEO & Founder",
};

export default async function CharlesJusterPage() {
  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[50vh] mb-4 md:mb-12">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
            <Image
              src="https://i.ibb.co/fQqY9x6/profile-charles-juster.jpg"
              alt="Charles Juster"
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
                Charles Juster
              </h1>
              <p className="md:text-lg font-semibold text-center md:text-left text-neutral-600 mb-2">
                CEO & Co-Founder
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
            Dynamic, proactive and people-driven Professional with over 30 years
            of expertise in strategizing Human Resource Management and
            Industrial Relations in Coal India Ltd and its Subsidiary Companies
            for business advantage. He has proven ability to provide critical
            leadership in the development and implementation of HR Vision,
            Mission and business aligned HR strategies that achieve business
            results. An HR Architect, skilled at developing organizational
            capabilities and designing systems & processes which provide
            competitive advantage for the organizations through people
            practices. Beyond his mastery in HRM & IR, he has expertise in
            designing strategies for Corporate Social Responsibility,
            Enterprises Change Management, Corporate Communication, &
            Enterprises Risk Management.
          </p>
          <p className="md:text-lg">
            He is a management graduate from Loyola College of Social Sciences,
            and continued his professional development at IIM Ahmadabad, IIM
            Rohtak, AIMA and ISTD. He horned his skills through rigorous
            trainings at XLRI, NHRDN, ASCI, Marriot Learnings, Thomas Learnings,
            NPC etc. He is a certified Organizational Coach from IECL,
            Australia. He is also a certified EI Professional from Daniel
            Goleman Emotional Intelligence Course. He is currently associated
            with a research work, at Swiss School of Business & Management,
            Switzerland, on the adoption of an ecosystem approach to Human
            Resource Management in MSMEs in India for business sustainability.
          </p>
          <p className="md:text-lg">
            He was part of the premier consulting firms like KPMG, XLRI, People
            Matters, Ranstad India, and NPC, Hyderabad on HR projects of CIL and
            Subsidiary companies.
          </p>
          <p className="md:text-lg">
            He was also the elected Hon. General Secretary of National Institute
            of Personnel Management (NIPM) for the term 2016-2018 and has
            association with other professional bodies. Currently, he is the
            Co-Chair of ASSOCHAM, Jharkhand. He organized national and
            international conferences and workshops in collaborations with the
            HR professional bodies of Sri Lanka, Bangladesh, Mauritius, South
            Africa, Singapore and Australia through Exchange programmes of NIPM.
          </p>
        </div>
        <div className="mt-12 flex justify-end">
          <BackButton />
        </div>
      </div>
    </main>
  );
}
