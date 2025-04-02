import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workplace alignment with UNSDGs",
  description:
    "Sustainable development is an effective modern approach for forward thinking managers and management.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="Clear policies, growth opportunities, and a positive culture foster loyalty and commitment among employees, reducing turnover rates and sustaining a skilled workforce for business continuity and strategic HRM is all about linking business processes and human resources management."
        alt="Workplace alignment with UNSDGs"
        subService="Workplace alignment with UNSDGs"
        imagesrc="https://i.ibb.co/WfgHcR8/UNSDGs-4.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="workplace-alignment-with-unsdgs"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Achieving sustainable growth is a pressing challenge for modern
              businesses. It entails that organisations striking a balance
              between economic, environmental and social elements by ensuring
              that all components of sustainable development of the United
              Nations are properly enshrined in the managerial scope. The vision
              of the SDGs proposes that the environment of work should be
              healthy and employees educated to foster awareness on how employee
              proficiency can be better strengthened to advance productivity
              through citizens proactiveness for societal development.
            </div>
            {/* https://i.ibb.co/XJz4DL3/UNSDGs-2.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/XJz4DL3/UNSDGs-2.jpg"
                    alt="workplace alignment image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We are here to support you to align the workplace under the
              framework of UNSDGs through specific policy initiatives so that
              your business is sustainable and the organisation is viewed with
              respect as an organisation with larger purpose.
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
