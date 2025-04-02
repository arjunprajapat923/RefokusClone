import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PCMM Audit",
  description:
    "Role profiles as an organisation's strategic tool set standards, bring clarity and orient people in the organisation for taking unified efforts towards demonstrating organisational values and realising its vision.",
};

export default async function ResearchHRService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="ReSearch HR"
        description="By embracing PCMM's principles and methods, organizations can drive continuous improvement, boost employee engagement, and achieve significant business growth."
        alt="PCMM audit"
        subService="PCMM audit"
        imagesrc="https://i.ibb.co/s9shp7K/PCMM-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="research-hr"
          currentSlug="pcmm-audit"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The People Capability Maturity Model (PCMM) is a framework that
              helps organizations successfully address their critical people
              issues. Based on the best current practices in fields such as
              human resources, knowledge management, and organizational
              development, the PCMM guides organizations in improving their
              processes for managing and developing their workforces. It helps
              organizations characterize the maturity of their workforce
              practices, establish a program of continuous workforce
              development, set priorities for improvement actions, integrate
              workforce development with process improvement, and establish a
              culture of excellence.
            </div>
            {/* https://i.ibb.co/kmhJcV2/PCMM-2.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/kmhJcV2/PCMM-2.jpg"
                    alt="pcmm audit image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can partner with you in the journey to assess your current
              level of maturity and design and implement HR initiatives for
              moving to next levels under the PCMM framework.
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
