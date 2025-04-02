import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strategizing HR systems",
  description:
    "Clear policies, growth opportunities, and a positive culture foster loyalty and commitment among employees, reducing turnover rates and sustaining a skilled workforce for business continuity and strategic HRM is all about linking business processes and human resources management.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="Clear policies, growth opportunities, and a positive culture foster loyalty and commitment among employees, reducing turnover rates and sustaining a skilled workforce for business continuity and strategic HRM is all about linking business processes and human resources management."
        alt="Strategizing HR systems"
        subService="Strategizing HR systems"
        imagesrc="https://i.ibb.co/yX3X1G6/HR-Ecosystem-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="strategies-for-talent-development"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Strategic HRM forms a cohesive and integrated set designed to
              maximize the effectiveness of human resources through high level
              of employee capability and commitment aimed to achieve competitive
              advantage in a competitive market.
            </div>
            {/* https://i.ibb.co/5RvK4sp/hr-strategy-consulting.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/5RvK4sp/hr-strategy-consulting.jpg"
                    alt="strategizing hr system Image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              Strategic HRM needs to include HR Philosophy, the way an
              organization views human resources in the organization; HR Policy,
              a policy determined by the organization in bridging certain values
              and business needs; HR programs, efforts coordinated by the
              organization specifically aimed at starting to spread and maintain
              the organization&apos;s strategy, and maintaining the
              organization&apos;s strategy; HR Practices, which are the
              embodiment of leadership patterns , managerial, operational of an
              organization; and HR Process, how all human resource activities
              are identified, formulated and implemented in an organization,
              which are business aligned.
            </div>
            <div>
              We can support you to create high-yield HR systems by interlinking
              and strategizing the HR frameworks in the company for superior
              performance.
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
