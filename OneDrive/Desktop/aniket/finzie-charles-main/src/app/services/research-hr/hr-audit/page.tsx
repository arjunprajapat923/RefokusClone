import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HR Audit",
  description:
    "Human resource processes are dynamic and must continually be redirected and revitalized to remain responsive to the ever-changing business needs.",
};

export default async function ResearchHRService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="ReSearch HR"
        description="Human resource processes are dynamic and must continually be redirected and revitalized to remain responsive to the ever-changing business needs."
        alt="HR Audit"
        subService="HR Audit"
        imagesrc="https://i.ibb.co/zhS42vP/HR-Audit-2.jpg"
      />
      <section>
        <SubServiceContent currentService="research-hr" currentSlug="hr-audit">
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Human Resource Audit is a systematic formal process, which is
              designed to examine the strategies, policies, procedures,
              documentation, structure, systems and practices with respect to
              the organizations human resource management. It systematically and
              scientifically assesses the strengths, limitations, and
              developmental needs of the existing human resources and systems
              from the larger point of view of enhancing organisational
              performance.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/2ZQDqxr/HR-Audit-3.jpg"
                    alt="hr audit image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              Let us together do a customised HR audit of your organisations HR
              ecosystem to sharpen the saw to level up the business.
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
