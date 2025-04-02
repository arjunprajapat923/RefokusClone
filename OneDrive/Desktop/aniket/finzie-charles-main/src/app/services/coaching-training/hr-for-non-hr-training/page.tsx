import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HR for Non-HR Training",
  description:
    "Even if HR practices are effectively designed, HRM may still be ineffective if they are not implemented effectively on the work floor and the line managers play a key role.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="Even if HR practices are effectively designed, HRM may still be ineffective if they are not implemented effectively on the work floor and the line managers play a key role."
        alt="HR for Non-HR Training"
        subService="HR for Non-HR Training"
        imagesrc="https://i.ibb.co/sb0TJbK/HR-for-Non-HR.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="hr-for-non-hr-training"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Line managers are often the source of employees most direct
              experiences with an organization&apos;s HR practices, yet their
              critical role in the process of human resource practice delivery
              is often overlooked. The line management role has shifted from the
              operational supervision of a team towards team leadership and
              strategic business management. They also become responsible for
              achieving the HRM goals of ensuring their subordinates show
              commitment, quality, flexibility and profitability. Thus,
              effective HR implementation and performance are dependent on the
              line managers commitment towards and capability regarding their HR
              role.
            </div>
            {/*  */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/Zm8G9nj/hr-non-hr.jpg"
                    alt="green hr practices image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We are ready to help your line managers to be HR champions for
              effectively driving your HR Vision and Mission for organisational
              success.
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
