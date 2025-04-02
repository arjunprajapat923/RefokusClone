import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emotional Intelligence Consultation and Coaching",
  description:
    "Employees work without experiencing stress and pressure in companies where conflict is less; relations are strong; there is a supportive climate, emotions are valued and empathy is demonstrated.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="Employees work without experiencing stress and pressure in companies where conflict is less; relations are strong; there is a supportive climate, emotions are valued and empathy is demonstrated. Emotionally intelligent leaders, partners and managers can create such an environment."
        alt="emotional-intelligence-consultation-and-coaching"
        subService="Emotional Intelligence consultation and coaching"
        imagesrc="https://i.ibb.co/3Bc2Gfh/Emotional-Intteligence-3.jpg"
      />
      <section>
        <SubServiceContent
          currentSlug="emotional-intelligence-consultation-and-coaching"
          currentService="coaching-training"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Emotional intelligence level of managers in organizations affect
              directly employee performance, because an emotionally intelligent
              manager, who has a sense of empathy, and can assess the behavior
              of employees analytically, minimizes the conflicts within
              organizations. A manager mediates the establishment of more
              communication and cooperation between employees, and the creation
              of the spirit of teamwork.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/TTD0y15/emotional-intelligence.jpg"
                    alt="emotional intelligence image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              Emotional intelligence is a competency that could be learned and
              developed unlike the cognitive intelligence.
            </div>
            <div>
              We can support your organisation to strengthen the EI of your key
              managers through EI training, Assessment and Coaching so that your
              organisation has a pool of thriving employees.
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
