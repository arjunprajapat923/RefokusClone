import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Executive Coaching for Managers",
  description:
    "Managers and team leaders adopting a coaching style demonstrate an attitude of helpfulness, empathy in dealing with others, openness to personal learning and receiving feedback, less reliance on command & control and a belief that most people do want to learn.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="Managers and team leaders adopting a coaching style demonstrate an attitude of helpfulness, empathy in dealing with others, openness to personal learning and receiving feedback, less reliance on command & control and a belief that most people do want to learn."
        alt="Executive coaching for managers"
        subService="Executive coaching for managers"
        imagesrc="https://i.ibb.co/6m6Q0Vm/Coaching-for-managers-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="executive-coaching-for-managers"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Managing is often about telling, judging, controlling, and
              directing, whereas being in a coaching mindset is about
              empowering, helping, developing, supporting, and removing
              obstacles. In terms of their capabilities, managers need to have
              the skills, process capabilities, and experiences to coach their
              employees effectively. They need to possess the ability to
              establish trust, rapport, and to build relationships with their
              employees. Executive coaching support managers develop these
              skills.
            </div>
            {/* https://i.ibb.co/1r5Pxj8/Coaching-for-managers-2.jpg */}
            <BlurFade>
              <div className=" h-48 sm:h-64 md:h-[20rem] bg-neutral-300 lg:h-[25rem] rounded-md">
                <Image
                  src="https://i.ibb.co/1r5Pxj8/Coaching-for-managers-2.jpg"
                  alt="green hr practices image"
                  height={600}
                  width={600}
                  priority
                  className="h-full w-full object-cover rounded"
                />
              </div>
            </BlurFade>
            <div className="space-y-2">
              <div>
                First and foremost, managers need to realise that coaching
                employees and facilitating their development is their role and
                what they are expected to do.
              </div>
              <div>
                Our experienced professional coaches can helpyour managers
                adopting a coaching mindset so that they develop and engage the
                pool of talent in your organisation.
              </div>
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
