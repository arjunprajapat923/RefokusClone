import BackButton from "@/components/app/back-button";
import BlurFade from "@/components/magicui/blur-fade";
import SubServicesLanding from "@/components/ui/services/sub-services-landing";
import SubServiceContent from "@/components/ui/sub-service-content";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Designing Workplace strategies for DE& I",
  description:
    "A workplace that values and practices diversity, equity and inclusion as an organisational philosophy and practice, differentiates itself as a centre of excellence and attraction for all stakeholders.",
};

export default async function ConsultingService() {
  return (
    <main className="min-h-screen pt-16">
      <SubServicesLanding
        service="Consulting"
        description="A workplace that values and practices diversity, equity and inclusion as an organisational philosophy and practice, differentiates itself as a centre of excellence and attraction for all stakeholders."
        alt="Designing Workplace strategies for DE & I"
        subService="Designing Workplace strategies for DE& I"
        imagesrc="https://i.ibb.co/JpLvSTS/DE-I-2.jpg"
      />
      <section>
        <SubServiceContent
          currentService="consulting"
          currentSlug="designing-workplace-strategies-for-de-and-i"
        >
          <div className="space-y-2 text-base text-neutral-700 sm:text-lg md:text-xl mb-4 font-medium">
            <div>
              The significance of diversity, equity, and inclusion (DEI) in the
              workplace has been increasingly acknowledged in recent years. As
              organisations become more aware of the advantages of a diverse
              workforce, they have begun to prioritise the development of
              strategies to promote DEI and foster a culture that values and
              supports diversity. A diverse workforce contributes various
              perspectives and experiences, which can lead to innovative ideas
              and novel approaches to solving complex problems. A workplace that
              values and supports diversity also promotes fairness and equity,
              creating a more inclusive atmosphere where everyone feels valued,
              heard and supported.
            </div>
            <div className="flex justify-center items-center py-3">
              <BlurFade>
                <div className="h-48 sm:h-64 md:h-[20rem] lg:h-[25rem] rounded-md">
                  <Image
                    src="https://i.ibb.co/YP8t4KK/DE-I-4.jpg"
                    alt="workplace strategies image"
                    height={800}
                    width={600}
                    priority
                    className="h-full w-full object-cover rounded"
                  />
                </div>
              </BlurFade>
            </div>
            <div>
              Actively promoting and supporting diversity, equity, and inclusion
              (DEI) initiatives extend beyond hiring diverse candidates. It also
              involves fostering an inclusive culture that promotes open
              communication, collaboration, and mutual respect among employees.
            </div>
            <div>
              We can support you to develop strategies tailored to your unique
              needs and challenges to successfully promote DEI and reap the
              tangible and intangible benefits associated with it.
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
