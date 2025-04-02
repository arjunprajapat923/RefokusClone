import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strategies for Talent Development",
  description:
    "Organisations should develop human capabilities with the required skill sets and leadership capabilities for execution of organization's strategies, progressively in a systematic manner to achieve a desirable state of sustainable competitive advantage.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="Organisations should develop human capabilities with the required skill sets and leadership capabilities for execution of organization's strategies, progressively in a systematic manner to achieve a desirable state of sustainable competitive advantage."
        alt="Strategies for Talent Development"
        subService="Strategies for Talent Development"
        imagesrc="https://i.ibb.co/ynpfTGk/Competency-mapping-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="strategies-for-talent-development"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The resilience and overall productivity of companies are greatly
              impacted by the skill sets, drive, and flexibility of their
              workforce. Research have indicated that a company&apos;s
              competitiveness and performance increase when they invest in the
              development of their human resources.
            </div>
            <div>
              Building the leadership pipeline is the most tangible of the
              leader&apos;s responsibility for strategic talent development. It
              is possible to create a separate profile of capabilities for
              leadership team, giving the advantage of differentiating the role,
              while also matching the firm&apos;s core model.
            </div>
            {/* https://i.ibb.co/c6CWBxH/Talent-Development-6.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/c6CWBxH/Talent-Development-6.jpg"
                    alt="talent development content image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We are ready to support you in designing and executing
              differentiated strategies for developing a pipeline of leaders
              across the organisation through innovative talent development
              initiatives for strategy development and execution for business
              results.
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
