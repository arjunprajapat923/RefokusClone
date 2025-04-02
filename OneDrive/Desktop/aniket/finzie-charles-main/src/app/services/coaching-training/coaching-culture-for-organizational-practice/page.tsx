import OtherServicesRelatedContent from "@/components/ui/other-sub-services";
import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coaching Culture for organizational practice",
  description:
    "Coaching culture, an enabler of continuous learning, is something an organisation should strategically develop as an organisational strength.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching and Training"
        description="In today's business landscape characterised by unpredictable future, change as constant, and competition from the unknown, the only way to be sustainable is to remain in a continuous change and learning mode. Coaching culture, an enabler of continuous learning, is something an organisation should strategically develop as an organisational strength."
        alt="Coaching Culture for organizational practice"
        subService="Coaching Culture for organizational practice"
        imagesrc="https://i.ibb.co/6Xjsbfj/Leadership-coaching-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="coaching-culture-for-organizational-practice"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              As the business world continues to evolve, the ability to adapt
              through a strong coaching culture will be an indispensable asset
              for any organisation in the new world of work. Moving towards a
              coaching culture implies a shift in management behavior, away from
              the traditional command-and-control tactics towards a more
              empowering, supportive, and consultative style. The use of these
              behaviors is not limited to specific leaders or circumstances but
              rather seen as the bedrock of all interactions between people.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/k1MZBfW/Coaching-culture-3.jpg"
                    alt="coaching culture image"
                    height={800}
                    priority
                    width={600}
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              By investing in coaching, organisations can create a supportive
              and dynamic environment that attracts and retains top talent,
              unleash their potential, ultimately leading to sustained success
              and competitive advantage.
            </div>
            <div>
              We can work with you to develop a coaching culture across the
              organisation to future-ready your organisation.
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
