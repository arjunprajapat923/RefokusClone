import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leadership Coaching",
  description:
    "Making the shift from manager to leader, from relying on an operational perspective to employing a strategic one, from a mindset of controlling events to a mindset of enabling others, and achieving a better understanding of the organization as a whole, are just some of the reasons why leaders seek coaching.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="Making the shift from manager to leader, from relying on an operational perspective to employing a strategic one, from a mindset of controlling events to a mindset of enabling others, and achieving a better understanding of the organization as a whole, are just some of the reasons why leaders seek coaching."
        alt="Leadership coaching"
        subService="Leadership coaching"
        imagesrc="https://i.ibb.co/znYNH4Y/Leadership-coaching.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="leadership-coaching"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Management is essentially the skill of working with &quot;the
              known&quot; within defined and existing parameters and
              constraints, and focuses on achieving controlled and quantifiable
              task objectives. Leadership focuses primarily on what is &quot;not
              known&quot;, the future and on what changes may be required. It is
              often about emotions rather than facts; it is about people and
              relationships rather than tasks. Whereas management aspires to be
              a science, leadership will always remain an art. What is required
              of those in senior roles in organizations is usually far more
              about leadership than management.
            </div>
            {/*  */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/6Xjsbfj/Leadership-coaching-2.jpg"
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
              We can partner with you to help the leaders in the organisation to
              optimise their capabilities, resolve the dilemma andexcel in their
              role to take the organisation to new heights.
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
