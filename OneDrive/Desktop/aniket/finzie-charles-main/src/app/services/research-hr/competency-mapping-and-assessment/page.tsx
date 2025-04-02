import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competency Mapping & Assessment",
  description:
    "Right competencies are the key to superior performance. Firms are becoming increasingly aware of the need to have competent employees for survival and long-term sustainability.",
};

export default async function ResearchHRService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="ReSearch HR"
        description="Right competencies are the key to superior performance. Firms are becoming increasingly aware of the need to have competent employees for survival and long-term sustainability."
        alt="Competency Mapping & Assessment"
        subService="Competency Mapping & Assessment"
        imagesrc="https://i.ibb.co/rk38Yy7/Talent-Development-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="research-hr"
          currentSlug="competency-mapping-and-assessment"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Performance is the mantra of today&apos;s business organization
              and the performance depends mostly on the quality of their human
              resource.
            </div>
            <div>
              Despite the growing level of awareness, competency-based Human
              Resource management still remains an unexplored process in many
              organizations. The implementation of competency mapping would
              focus on the gap that are essential for the required job and hence
              can be improved by training and by other interventions.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/k0bsLQm/Competency-mapping-2.jpg"
                    alt="competency mapping and assessment image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can partner with you in developing a competency framework for
              organisation as a whole, for each role and for each department
              through the process of competency mapping. We can also partner to
              assess competencies of leaders and strategic workforce through
              techniques of Assessment and Development Centre and can develop
              Individual Development Plans.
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
