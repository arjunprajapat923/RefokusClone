import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Designing HR Ecosystem",
  description:
    "The internal and external factors, forces of competition, limitation of resources, ever changing demand scenario, technology adoption etc. make it challenging and they call for different strategic approach to HR in MSMEs.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="MSME-HR"
        description="The internal and external factors, forces of competition, limitation of resources, ever changing demand scenario, technology adoption etc. make it challenging and they call for different strategic approach to HR in MSMEs."
        alt="Designing HR Ecosystem"
        subService="Designing HR Ecosystem"
        imagesrc="https://i.ibb.co/whcGL3C/HR-Ecosystem-for-MSMEs.jpg"
      />
      <section>
        <SubServiceContent
          currentService="msme-hr"
          currentSlug="designing-hr-ecosystem"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The business environment in which MSMEs operate is different from
              that of large organizations. Identifying, understanding and
              adopting the key elements of the HR ecosystem which bring synergy
              to MSMEs for developing human capabilities that forms a
              sustainable competitive advantage to withstand the unique
              challenges and capitalize on the opportunities stand as the
              cornerstone for organizational success.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/NFtvZRv/Ecosystem-for-MSMEs-1.jpg"
                    alt="designing hr ecosystem image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              On the strength of our research, we are ready to partner with you
              to identify the key elements and to design the HR ecosystem and
              also to support you implement them for achieving operational
              excellence and business sustainability.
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
