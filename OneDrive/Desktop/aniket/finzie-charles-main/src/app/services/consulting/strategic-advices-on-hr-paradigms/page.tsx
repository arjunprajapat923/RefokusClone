import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strategy Advices on HR Paradigms",
  description:
    "The advancements in remote working and AI technologies, emergence of millennials, gig workers, empowered customers, and data analytics entail a new approach to the employee value proposition for creating thriving employees for strategy execution.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="The advancements in remote working and AI technologies, emergence of millennials, gig workers, empowered customers, and data analytics entail a new approach to the employee value proposition for creating thriving employees for strategy execution."
        alt="Strategic advices on HR paradigms"
        subService="Strategic advices on HR paradigms"
        imagesrc="https://i.ibb.co/mJTnSxs/DEI7.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="strategic-advices-on-hr-paradigms"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Human Resource Strategy, as part of your business strategy, is a
              strategic tool which ensures your investment on HR are
              intentional, planned, purposeful and comprehensive and which
              unleash human potential and triggers discretionary effort, work
              engagement, identification with the organisation etc.
            </div>
            {/*  */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/bbMyGSL/hr-paradigms.jpg"
                    alt="hr paradigms Image"
                    priority
                    height={800}
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We are a trusted partner to help develop and implement a
              comprehensive HR strategy or revitalise your existing HR
              frameworks with specific inputs to strategies them so that they
              significantly impact your bottom line and other business results.
            </div>
            <div>
              We invite you to explore with us the unexplored paradigms of
              talent management for business advantage.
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
