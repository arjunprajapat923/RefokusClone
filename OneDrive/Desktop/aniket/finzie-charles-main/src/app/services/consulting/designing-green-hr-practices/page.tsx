import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Designing Green HR Practices",
  description:
    "Green HRM is directly responsible in creating green workforce that understands, appreciates, and practices green initiative and maintains its green objectives throughout the HRM process of recruiting, hiring, training, compensating, developing, and advancing the firms human capital.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="Green HRM is directly responsible in creating green workforce that understands, appreciates, and practices green initiative and maintains its green objectives throughout the HRM process of recruiting, hiring, training, compensating, developing, and advancing the firms human capital. "
        alt="Designing Green HR Practices"
        subService="Designing Green HR Practices"
        imagesrc="https://i.ibb.co/DC4jh30/Green-HR-6.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="designing-green-hr-practices"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The international standards for environment protection and
              preservation call for businesses to devise environment-friendly
              strategies. With everyone, from customers to employees to
              investors becoming more and more environment conscious, green
              human resource management is emerging as a significant area in
              management.
            </div>
            {/* https://i.ibb.co/HXfc0zC/Green-HR-4.jpg */}
            <div className="flex justify-center items-center py-3">
              <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                <Image
                  src="https://i.ibb.co/HXfc0zC/Green-HR-4.jpg"
                  alt="green hr practices image"
                  height={800}
                  width={600}
                  className="h-full w-full object-cover rounded"
                />
              </div>
            </div>
            <div>
              Green HRM refers to the policies, practices and systems that make
              employees of the organization green for the benefit of individual,
              society, natural environment, and the business.
            </div>
            {/*  */}
            <div>
              Our research found that sustainable HRM practices enhance employer
              image which not only enable organization to differentiate
              themselves in the labour market but also gain customer loyalty
              over its competitors with an attractive employer image.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/WvL042p/Green-HR-1.jpg"
                    alt="green hr practices image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can partner with you for designing, integrating and
              implementing Green HRM practices for competitive advantage to your
              company through green practices among employees.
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
