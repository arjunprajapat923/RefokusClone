import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competency based Hiring",
  description:
    "Competency based hiring as part of a competency-based management system is a critical approach in talent management which ensure that you are hiring a strategic resource for the business and not the best candidate among the applicants.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="Competency based hiring as part of a competency-based management system is a critical approach in talent management which ensure that you are hiring a strategic resource for the business and not the best candidate among the applicants."
        alt="Co-creating business driven HR Vision"
        subService="Competency based Hiring"
        imagesrc="https://i.ibb.co/RQGpsns/Competency-based-hiring-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="competency-based-hiring"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              One of the key success factors of any business is the critical
              cadivabilities of their workforce. Your organisation needs a
              carefully defined role profile and a robust role-based competency
              framework for each role for successful talent sourcing. Apart from
              that your HR team should have the acumen in the use of competency
              assessment techniques like Assessment Centre to validate the
              selection of candidate by outsourced agencies.
            </div>
            {/*  */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/4TpXsn0/Competency-based-hiring-4.jpg"
                    alt="competency based hiring image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can join you in the selection process to ensure that you get
              the candidate with the right set of competencies capable of
              delivering business results.
            </div>
          </div>
        </SubServiceContent>
      </section>
      <section className="w-full flex justify-start px-10">
        <BackButton />
      </section>
      {/* <OtherServicesRelatedContent
        currentService="consulting"
        currentSlug="competency-based-hiring"
      /> */}
    </main>
  );
}
