import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strategy for HR branding",
  description:
    "The employer branding approach acts as a means of communicating organizational characteristics and how the organisation distinguishes from many other companies as an employer and thus becomes a competitive advantage.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="The employer branding approach acts as a means of communicating organizational characteristics and how the organisation distinguishes from many other companies as an employer and thus becomes a competitive advantage"
        alt="Strategies for HR branding"
        subService="Strategies for HR branding"
        imagesrc="https://i.ibb.co/PhSc8Mx/HR-Vision-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="strategies-for-hr-branding"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Employer branding is a firm&apos;s strategy to showcase its unique
              and appealing qualities as an employer, managing the perceptions
              and engagement of potential and current employees. The benefits of
              employer branding include attracting talent, gaining competitive
              advantage, protecting brand image, reducing recruitment costs, and
              enhancing employee satisfaction, retention, and productivity.
              Employees must be empowered to convey the brand image and they
              need to know the brand values, need to trust them and act in
              consistence with the values.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/cXgV7tf/employer-branding.jpg"
                    alt="employer branding image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              The employer brand and the product brand are distinct but
              interconnected, influencing each other and impacting the
              organization&apos;s overall brand and reputation.
            </div>
            <div>
              We can partner with you in designing initiatives for building your
              workplace as an attractive destination for the current and
              potential talent.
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
