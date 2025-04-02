import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentoring",
  description:
    "In today's constantly changing, hypercompetitive environment, organisations that embrace a culture of mentorship and commit to sharing expert knowledge vertically between individuals at all stages of their careers can potentially reduce the learning curve and help revitalize the strategic workforce.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="In today's constantly changing, hypercompetitive environment, organisations that embrace a culture of mentorship and commit to sharing expert knowledge vertically between individuals at all stages of their careers can potentially reduce the learning curve and help revitalize the strategic workforce."
        alt="Mentoring"
        subService="Mentoring"
        imagesrc="https://i.ibb.co/YBSBpyp/pexels-mikhail-nilov-6981024.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="mentoring"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The leadership qualities needed for success in today`&apos;s
              business environment extend beyond the traditional traits of
              excellence. One of the key roles of a leader in an organisation is
              people development. Mentoring is a key intervention to people
              development.
            </div>
            <div>
              Developing a culture of mentorship requires a strong commitment by
              leaders at all levels to nurture the next generation professionals
              and it entails developing a pool of mentors, a formalised process
              of mentoring, formal evaluations of mentoring programs, including
              their costs and impact on institutional-level outcomes.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/F0p1gd8/Mentoring-3.jpg"
                    alt="green hr practices image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can partner with you to institutionalise mentoring in your
              organisation as a long-term strategy for knowledge management and
              people development.
            </div>
          </div>
        </SubServiceContent>
      </section>
      <section className="w-full flex justify-start px-10">
        <BackButton />
      </section>
    </main>
  );
}
