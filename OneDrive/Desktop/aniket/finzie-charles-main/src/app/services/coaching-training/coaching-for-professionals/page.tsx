import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coaching for professionals",
  description:
    "Professionals need to take charge of their own development. They need to engage in an ongoing learning and development as a professional and develop a habit of engaging in a continuous reflective practice to enhance one's professional acumen.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching and Training"
        description="Professionals need to take charge of their own development. They need to engage in an ongoing learning and development as a professional and develop a habit of  engaging in a continuous reflective practice to enhance one's professional acumen."
        alt="Coaching for professionals"
        subService="Coaching for professionals"
        imagesrc="https://i.ibb.co/1r5Pxj8/Coaching-for-managers-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="coaching-for-professionals"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Coaching sessions help professionals achieve professional
              development by engaging them in a reflective and learning practice
              for better responding to their environment. In coaching sessions,
              we widen the client&apos;s perspective and they enhance their
              ability to engage with the world around them.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/YN8HWhd/coaching-professional.jpg"
                    alt="coaching for professionals image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can engage with you to unleash the potential of your core
              talent through developmental coaching for their professional
              development and for your business advantage.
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
