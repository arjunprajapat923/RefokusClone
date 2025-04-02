import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Small / Medium Business HR",
  description:
    "It is imperative that HR in small and medium enterprises put in place an HR strategy and plan to address the challenges in a cost-effective manner by offering an alternate employee value proposition for attracting, engaging, developing and retaining talent for execution of their business strategy.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="MSME-HR"
        description="It is imperative that HR in small and medium enterprises put in place an HR strategy and plan to address the challenges in a cost-effective manner by offering an alternate employee value proposition for attracting, engaging, developing and retaining talent for execution of their business strategy."
        alt="Small / Medium Business HR"
        subService="Small / Medium Business HR"
        imagesrc="https://i.ibb.co/qNsbRjB/Small-scale-HR-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="msme-hr"
          currentSlug="small-medium-business-hr"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Skilled and experienced employees are fundamental to the
              innovation, productivity, technology adoption, and competitiveness
              of small and medium businesses. The constraints of these
              enterprises to attract and retain such talent can lead to a direct
              impact on the quality of products and services, thereby affecting
              the market position and their growth potential.
            </div>

            <div>
              Employee Experience, Employee Engagement, Employee wellbeing,
              Employee retention, Skill development & Leadership development
              opportunities are key objectives that the HR ecosystem in small
              and medium enterprises should aim at for achieving economic
              viability, innovation, agility & responsiveness, product quality,
              and stakeholder and customer loyalty which are critical factors of
              business sustainability in the emerging business landscape.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/Vwq5crs/Small-scale-HR-1.jpg"
                    alt="small medium bussiness  image"
                    height={800}
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              With our deep research insights, we are in a position to partner
              with you to design alternate approach towards managing the HR for
              building a thriving business.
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
