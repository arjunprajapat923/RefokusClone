import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HR Manuals & Handbooks",
  description:
    "The manuals and handbooks should be breathing documents which elicit desired employee behaviour and hence should be updated always and encompass all walks of an employee life in an organisation.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="The manuals and handbooks should be breathing documents which elicit desired employee behaviour and hence should be updated always and encompass all walks of an employee life in an organisation."
        alt="HR manuals & Handbooks"
        subService="HR manuals & Handbooks"
        imagesrc="https://i.ibb.co/KN0fKVV/HR-Manual-1.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="hr-manuals-and-handbooks"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              A Human Resources Manual is a central reference to an
              organization&apos;s HR policies and practices. It is a valuable
              communication document and accessible guide for both the
              organization and its employees.
            </div>
            <div>
              The HR Manual provides information on an organization&apos;s
              vision, mission, goals and values. It also provides guidance on
              how to employ staff, conveys the organization&apos;s standards,
              performance and behavioural expectations from its employees,
              ensures all staff are supported in the workplace, and sets out
              staff benefits and entitlements. In addition, a properly written
              employee handbook can reduce disputes and help protect employers
              from costly litigation, build a sense of company identity among
              employees, and showcase reasons why the company should be
              considered a good place to work.
            </div>
            {/*  */}
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/gw507rc/HR-Manual-2.jpg"
                    alt="hr manual and handbook image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We can create HR manual and handbooks, update the existing one,
              and propose new areas to be incorporated in the HR manuals and
              handbooks.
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
