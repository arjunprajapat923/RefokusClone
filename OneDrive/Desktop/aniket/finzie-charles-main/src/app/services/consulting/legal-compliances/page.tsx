import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Legal Compliances",
  description:
    "Legal and Ethical behaviour of companies and their leadership have become critical factors that influence the preferences and choices of buyers, sellers, candidates, employees and other stakeholders.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="Legal and Ethical behaviour of companies and their leadership have become critical factors that influence the preferences and choices of buyers, sellers, candidates, employees and other stakeholders."
        alt="Legal compliances"
        subService="Legal compliances"
        imagesrc="https://i.ibb.co/YXfG6VY/Legal-compliance-5.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="legal-compliances"
        >
          <div className="space-y-2  text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Over the years, buyers and customers have gained power over
              producers and sellers in the market. Similarly, the proposition of
              hiring process has changed from recruiter oriented to candidate
              oriented. Candidates no more consider it as an obligation of being
              selected by a recruiter.
            </div>
            {/*  */}
            <div className="flex justify-center items-center py-3">
              <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem]">
                <Image
                  src="https://i.ibb.co/DQW9Cw6/Legal-compliance-6.jpg"
                  alt="employer branding image"
                  height={800}
                  width={600}
                  className="h-full w-full object-cover rounded"
                />
              </div>
            </div>
            <div>
              By integrating legal awareness, and adherence to legal standards
              in to management strategies, companies can enhance consumer
              protection, build trust and customer loyalty, and improve their
              business reputation and integrity.
            </div>
            {/* https://i.ibb.co/b5hqScF/Legal-compliance-3.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem]">
                  <Image
                    src="https://i.ibb.co/b5hqScF/Legal-compliance-3.jpg"
                    alt="legal complicances image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can partner with you to ensure that your company demonstrates
              legal compliance behaviour and build reputation as an ethical
              employer.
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
