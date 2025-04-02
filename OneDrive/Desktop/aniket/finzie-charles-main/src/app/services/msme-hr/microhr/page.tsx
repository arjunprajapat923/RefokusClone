import SubServicesLanding from "../../../../components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import BackButton from "@/components/app/back-button";
import Image from "next/image";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MSME-HR",
  description:
    "An integrated approach of interlinking cost-effective HR practices leading to business sustainability needs to be explored in the micro enterprises context which we call MicroHR.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="MSME-HR"
        description="An integrated approach of interlinking cost-effective HR practices leading to business sustainability needs to be explored in the micro enterprises context which we call MicroHR."
        alt="MicroHR"
        subService="MicroHR"
        imagesrc="https://i.ibb.co/1nQ0pwb/Micro-HR-1.jpg"
      />
      <section>
        <SubServiceContent currentService="msme-hr" currentSlug="microhr">
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              Micro enterprises lack formal processes and much of the day-to-day
              tasks are carried out informally. There are no formal people
              practices and the working culture is relaxed and friendly with
              strong focus on relationships. These organizations are neither
              found to be involved in engaging in developing employees nor very
              forthright in spending on HR activities. Research suggests that
              such brand image of micro-organisations makes them an unattractive
              destination for well qualified employees. On the other hand, they
              are to be attractive to potential & on-roll employees, customers
              and stakeholders to remain sustainable through innovation and
              retaining employees. Cost competitiveness is a major challenge in
              the way.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/1fVbnsk/Micro-HR-3.jpg"
                    alt="micro hr image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              We are a trusted and dedicated partner for micro organisations to
              develop a unique HR ecosystem needed for building a sustainable
              business considering all the constraints of their business.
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

{
  /* <section className="p-5 sm:p-7 lg:p-10 space-y-4 grid md:grid-cols-3 lg:grid-cols-4 gap-10">
<div className="mb-32">
  <div className="relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50" />
    <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div className="relative z-10 p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-ping" />
            <div className="relative p-3 bg-blue-500/20 rounded-full">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MicroHR
          </h3>
        </div>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          An integrated approach of interlinking cost-effective HR
          practices leading to business sustainability needs to be
          explored in the micro enterprises context which we call
          MicroHR.
        </p>
        <Link
          href="/services/microhr"
          className="group inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full transition-transform hover:scale-105"
        >
          <span className="font-medium">Explore MicroHR</span>
          <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl transform rotate-3" />
        <div className="relative bg-white p-8 rounded-3xl shadow-xl">
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="p-4 bg-gradient-to-br from-gray-50 to-blue-50/50 rounded-xl"
              >
                <BarChart3 className="w-6 h-6 text-blue-600 mb-2" />
                <div className="h-2 bg-blue-200/50 rounded-full w-2/3" />
                <div className="h-2 bg-blue-100/50 rounded-full w-1/2 mt-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<div className="space-y-4 md:col-span-2 lg:col-span-3 text-xl">
  <div>
    Micro enterprises lack formal processes and much of the day-to-day
    tasks are carried out informally. There are no formal people
    practices and the working culture is relaxed and friendly with
    strong focus on relationships. These organizations are neither found
    to be involved in engaging in developing employees nor very
    forthright in spending on HR activities.
  </div>
  <div>
    Research suggests that such brand image of micro-organisations makes
    them an unattractive destination for well qualified employees. On
    the other hand, they are to be attractive to potential & on-roll
    employees, customers and stakeholders to remain sustainable through
    innovation and retaining employees. Cost competitiveness is a major
    challenge in the way.
  </div>
  <div>
    We are a trusted and dedicated partner for micro organisations to
    develop a unique HR ecosystem needed for building a sustainable
    business considering all the constraints of their business.
  </div>
</div>
<div className="md:col-span-1">
  <OtherServicesRelatedContent
    currentService="msme-hr"
    currentSlug="microhr"
  />
</div>
</section> */
}

{
  /* <section className="p-5 sm:p-7 lg:p-10 space-y-4 grid md:grid-cols-3 lg:grid-cols-4 gap-10">
        <div className="mb-32">
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50" />
            <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div className="relative z-10 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-ping" />
                    <div className="relative p-3 bg-blue-500/20 rounded-full">
                      <Building2 className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    MicroHR
                  </h3>
                </div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  An integrated approach of interlinking cost-effective HR
                  practices leading to business sustainability needs to be
                  explored in the micro enterprises context which we call
                  MicroHR.
                </p>
                <Link
                  href="/services/microhr"
                  className="group inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full transition-transform hover:scale-105"
                >
                  <span className="font-medium">Explore MicroHR</span>
                  <ChevronRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl transform rotate-3" />
                <div className="relative bg-white p-8 rounded-3xl shadow-xl">
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className="p-4 bg-gradient-to-br from-gray-50 to-blue-50/50 rounded-xl"
                      >
                        <BarChart3 className="w-6 h-6 text-blue-600 mb-2" />
                        <div className="h-2 bg-blue-200/50 rounded-full w-2/3" />
                        <div className="h-2 bg-blue-100/50 rounded-full w-1/2 mt-2" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-4 md:col-span-2 lg:col-span-3 text-xl">
          <div>
            Micro enterprises lack formal processes and much of the day-to-day
            tasks are carried out informally. There are no formal people
            practices and the working culture is relaxed and friendly with
            strong focus on relationships. These organizations are neither found
            to be involved in engaging in developing employees nor very
            forthright in spending on HR activities.
          </div>
          <div>
            Research suggests that such brand image of micro-organisations makes
            them an unattractive destination for well qualified employees. On
            the other hand, they are to be attractive to potential & on-roll
            employees, customers and stakeholders to remain sustainable through
            innovation and retaining employees. Cost competitiveness is a major
            challenge in the way.
          </div>
          <div>
            We are a trusted and dedicated partner for micro organisations to
            develop a unique HR ecosystem needed for building a sustainable
            business considering all the constraints of their business.
          </div>
        </div>
        <div className="md:col-span-1">
          <OtherServicesRelatedContent
            currentService="msme-hr"
            currentSlug="microhr"
          />
        </div>
      </section> */
}
