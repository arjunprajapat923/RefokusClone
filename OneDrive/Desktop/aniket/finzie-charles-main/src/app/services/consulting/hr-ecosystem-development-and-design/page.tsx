import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HR Ecosystem Development & Design",
  description:
    "An ecosystem approach to human resource management identifies the interconnected and high-yield HR system elements which result in competitive advantage and help organisations reduce wasteful investment in the best practice approach.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="An ecosystem approach to human resource management identifies the interconnected and high-yield HR system elements which result in competitive advantage and help organisations reduce wasteful investment in the best practice approach."
        alt=" HR Ecosystem Development & design"
        subService=" HR Ecosystem Development & Design"
        imagesrc="https://i.ibb.co/JqzhkWz/HR-Ecosystem-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="hr-ecosystem-development-and-design"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The HR ecosystem represents a range of interconnected strategic
              functions and practices working synergistically to create a
              conducive work environment that supports both organizational
              objectives and employee needs. It comprises of many interacting
              parts that include differentiated human capital capabilities,
              segmented cultures, multiple workforce compositions, as well as
              strategic complexity.
            </div>
            {/*  */}
            <div>
              Our research emphasises that in order achieve sustainability,
              organisations must adopt an ecosystem approach to human resource
              management that is agile, business-centric, and aligned with
              sustainability principles.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/fxHjX5G/ecosystem-developmenet.jpg"
                    alt="ecosystem development Image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We canpartner to support you to design and implement an HR
              ecosystem for achieving sustainability and operational excellence
              to thrive in the business in the current and emerging business
              scenario.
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
