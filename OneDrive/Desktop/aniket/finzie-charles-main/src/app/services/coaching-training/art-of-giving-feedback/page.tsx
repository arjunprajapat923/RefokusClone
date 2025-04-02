import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Art of Giving Feedback",
  description:
    "Managers and employees need to develop effective feedback skills to maximize the benefits and avoid the negative consequences of ineffective feedback.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="Managers and employees need to develop effective feedback skills to maximize the benefits and avoid the negative consequences of ineffective feedback."
        alt="Art of Giving Feedback"
        subService="Art of Giving Feedback"
        imagesrc="https://i.ibb.co/tsZjp7Y/Feedback-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="art-of-giving-feedback"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Feedback is crucial to workplace communication and essential for
              employee development and performance improvement. Research have
              shown that feedback effectively enhances employee motivation,
              engagement, and productivity. However, providing feedback can be
              challenging, and ineffective feedback can harm employee morale and
              performance.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/BLThTQX/feedback.jpg"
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
              Organizations should invest in training their managers and
              supervisors on how to provide effective feedback to their
              employees. It is also important to establish a culture of
              continuous feedback in the workplace where employees feel
              comfortable giving and receiving feedback from their peers and
              managers.
            </div>
            <div>
              We can partner with you to design a mechanism of giving feedback
              and train your leaders and managers on the art of giving feedback
              so as to cultivate a culture of feedback in the organisation as a
              cost effective and strategic tool for employee development and
              performance improvement.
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
