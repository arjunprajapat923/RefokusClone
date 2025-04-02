import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Soft Skill Training",
  description:
    "People with soft skill capabilities in organisations are strategic asset for the business and it is prudent for the management to recognise and grow this attribute of its workforce.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Coaching & Training"
        description="People with soft skill capabilities in organisations are strategic asset for the business and it is prudent for the management to recognise and grow this attribute of its workforce."
        alt="Soft Skill Training"
        subService="Soft Skill Training"
        imagesrc="https://i.ibb.co/7J9Yqq7/Soft-skill-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="coaching-training"
          currentSlug="soft-skill-training"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Soft skills are a combination of people skills, social skills,
              communication skills, character or personality traits, attitudes,
              career attributes, social and emotional intelligence, intelligence
              quotients, etc. that enable people to navigate their environment,
              work well with others, perform well, and achieve their goals with
              complementing hard skills.
            </div>
            <div className="flex justify-center items-center py-3">
              <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                <Image
                  src="https://i.ibb.co/jbJ5YVp/soft-skills.jpg"
                  alt="green hr practices image"
                  height={800}
                  width={600}
                  className="h-full w-full object-cover rounded"
                />
              </div>
            </div>
            <div>
              To survive in the current competitive and dynamic business world,
              employees need to possess both hard and soft skills. Studies by
              Stanford Research Institute and the Carnegie Mellon Foundation
              among Fortune 500 CEOs established that 75% of long-term job
              success resulted from soft skills mastery and only 25% from
              technical skills. Researchers at Boston University, University of
              Michigan&apos;s Ross School of Business found that workers with
              soft skills training are 12% more productive than those without
              them. Harvard University reported that 85% of success at the work
              place is attributed to soft skills and only 15% to technical
              skills.
            </div>
            {/* https://i.ibb.co/gFP42qP/soft-skills-2.jpg */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/gFP42qP/soft-skills-2.jpg"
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
              Our experienced trainers can help your organisation build soft
              skills among the strategic talent pool of your organisation for
              business advantages.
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
