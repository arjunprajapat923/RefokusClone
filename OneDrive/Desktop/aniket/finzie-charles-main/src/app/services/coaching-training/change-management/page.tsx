import OtherServicesRelatedContent from "@/components/ui/other-sub-services";
import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Change Management",
  description: "Towards an Enterprises Change Management system.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="Towards an Enterprises Change Management system"
        alt="Change Management"
        subService="Change Management"
        imagesrc="https://i.ibb.co/yR9v8mn/Soft-skill-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="change-management"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Organizational changes are here to stay. Since the beginning of
              the 21st century, there has been a drastic increase in the number
              of change processes in organizational life and the speed of
              intervening new changes is more rapid now than ever before. The
              years ahead promise bigger, more critical, and more complex
              changes at an accelerating pace.
            </div>
            {/* https://i.ibb.co/Z1rS03r/change-management.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/Z1rS03r/change-management.jpg"
                    alt="change management image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              Organisations need to move from a Project based approach to
              building Change Management as an organisational competency by
              designing and implementing an Enterprises Change Management System
              to remain future ready and readiness to change.
            </div>
            We are ready to work with you to design an Enterprise Change
            Management System to make your organisation change ready.
          </div>
        </SubServiceContent>
      </section>
      <section className="w-full flex justify-start px-10">
        <BackButton />
      </section>
    </main>
  );
}
