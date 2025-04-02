import OtherServicesRelatedContent from "@/components/ui/other-sub-services";
import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "../../../../components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";

export default async function ResearchHRService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="ReSearch HR"
        description="Role profiles as an organisation's strategic tool set standards, bring clarity and orient people in the organisation for taking unified efforts towards demonstrating organisational values and realising its vision. "
        alt="Role Profiling"
        subService="Role Profiling"
        imagesrc="https://i.ibb.co/2PM6dmW/Feedback-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="research-hr"
          currentSlug="role-profiling"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              A Role Profile is a formal document that prescribes the nature of
              a role, the key tasks that are expected of the role, s its
              position in the organizational hierarchy, the required technical,
              managerial and behavioural competencies that the role holder is
              expected to demonstrate during performance; the extend of
              decision-making authority, team work, the performance matrices by
              which performance will be gauged etc.
            </div>
            <div>
              Role Profiles make it is easier for companies to recruit and to
              select employees, to manage performance; to identify training and
              development needs, in succession planning, human resource
              planning, talent development, measuring rewards, onboarding and
              many other aspects of Human Resource Management.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/wyhMnyQ/role-profilling.jpg"
                    alt="role profilling image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can support your organisation in identifying key roles in the
              organisation at the moment and required for the future operations
              and design role profiles for implementation.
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
