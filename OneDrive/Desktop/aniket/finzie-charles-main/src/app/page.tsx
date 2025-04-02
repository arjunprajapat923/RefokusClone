import { inter, playFair } from "@/components/fonts";
import { Button } from "@/components/ui/button";
import { CornerDownRightIcon } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import ScheduleCallButton from "@/components/app/schedule-call-button";
import { Separator } from "@/components/ui/separator";
import HeroAnimatedImageCarousel from "@/components/ui/hero-animated-carousel";

{
  /* <a href="https://ibb.co/Gv6Thkk"><img src="https://i.ibb.co/d0Tgh66/cytonn-photography-n95-VMLxq-M2-I-unsplash.jpg" alt="cytonn-photography-n95-VMLxq-M2-I-unsplash" border="0"></a>
<a href="https://ibb.co/f2t4KDN"><img src="https://i.ibb.co/Dtk56rM/luis-villasmil-4-V8u-MZx8-FYA-unsplash.jpg" alt="luis-villasmil-4-V8u-MZx8-FYA-unsplash" border="0"></a> */
}
// Root Page Metadata
export const metadata: Metadata = {
  title: "TheoPraxHR Coach & Research",
  description:
    "Discover our unique ecosystem approach to Human Resource Management for business sustainability. We partner with organizations, support MSMEs, provide Executive Coaching, and conduct research to rejuvenate the HR ecosystem.",
  openGraph: {
    title: "TheoPraxHR Coach & Research",
    description:
      "Explore our unique approach to HR management, coaching, and research for business success.",
    url: "https://www.theopraxhr.com",
    siteName: "TheoPraxHR",
    images: [
      {
        url: "/icon.png",
        width: 800,
        height: 600,
        alt: "TheoPraxHR Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default async function Home() {
  // const { data: session, status } = useSession();
  // console.log(session, status)
  // const session = await auth();
  const services = [
    { id: 1, name: "Consulting" },
    { id: 2, name: "Coaching & Training" },
    { id: 3, name: "ReSearch HR" },
    { id: 4, name: "MSME-HR" },
  ];
  const previousWorks = [
    { id: 1, name: "Adding Soon", category: "Adding Soon!!" },
    { id: 2, name: "Adding Soon", category: "Adding Soon!!" },
    { id: 3, name: "Adding Soon", category: "Adding Soon!!" },
    { id: 4, name: "Adding Soon", category: "Adding Soon!!" },
  ];

  const principles = [
    {
      id: 1,
      principleValue: "Bring Research to Practice",
    },
    {
      id: 2,
      principleValue: "Bloom where you are planted",
    },
    {
      id: 3,
      principleValue: "Challenges open new Opportunities",
    },
    {
      id: 4,
      principleValue: "Grow by thriving others",
    },
    {
      id: 5,
      principleValue: "Serve with honesty, trust and integrity",
    },
  ];

  const images = [
    "https://i.ibb.co/mBhqrw2/campaign-creators-g-Msn-Xq-ILjp4-unsplash.jpg",
    "https://i.ibb.co/zhS42vP/HR-Audit-2.jpg",
    "https://i.ibb.co/7J9Yqq7/Soft-skill-1.jpg",
    "https://i.ibb.co/xq8hVxd/DE-I-5.jpg",
    "https://i.ibb.co/DpzVsMS/Sustainability.jpg",
  ];

  return (
    <main className="flex flex-col min-h-screen py-10 lg:py-16 text-black">
      <section
        className={`${inter.className} bg-white pt-12 w-full p-5 lg:p-10 grid sm:gap-8 items-center`}
      >
        {/* <div className="flex justify-center w-full">
          <div className="flex justify-center items-center w-28 h-28">
            <Image src="/icon.png" alt="TheoPraxHR logo" height={500} width={500} />
          </div>
        </div> */}
        <div
          className={` font-bold gap-1  flex flex-col justify-center items-center`}
        >
          <div
            className={`${playFair.className} text-center w-full h-auto flex justify-center items-center gap-0 md:gap-2 flex-col`}
          >
            <h1
              className={`text-[1.5rem] sm:text-[2.125rem] md:text-[2.5rem]  md:h-[3rem] lg:h-[3.6rem] text-center flex items-center md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-transparent bg-clip-text bg-gradient-to-b from-neutral-500  via-neutral-600 to-neutral-900`}
            >
              Farming HR Ecosystem for
            </h1>
            <h1
              className={`text-[1.5rem] sm:text-[2.125rem] text-center md:text-[2.5rem] md:h-[3rem] lg:h-[3.6rem] flex items-center md:text-4xl lg:text-5xl font-semibold leading-[1.2] text-transparent bg-clip-text bg-gradient-to-b from-neutral-500 via-neutral-600 to-neutral-900`}
            >
              Sustainability
            </h1>
          </div>
          <p
            className={`${inter.className} w-full text-xs sm:text-sm font-normal lg:text-base max-w-xs sm:max-w-xl lg:max-w-2xl text-center text-neutral-600`}
          >
            Exceeding our clients&apos;s expectations is our passion. We thrive
            on building client relationships and we become valued by the trust
            you place in us.
          </p>
          <div
            className={`flex gap-4 items-center justify-center ${inter.className} font-light mt-3`}
          >
            <div className="flex items-center bg-gradient-to-b from-neutral-500 to-neutral-600 shadow-inner px-3 rounded-md py-1 font-normal text-white border border-neutral-500 hover:bg-neutral-600 transition-all duration-300 cursor-pointer">
              <ScheduleCallButton
                text="Schedule a call"
                className="text-white font-normal h-full"
              />
              <Separator orientation="vertical" />
            </div>
            <Link
              href="/services"
              className="text-base rounded-md py-[4.5px] text-neutral-700 bg-gradient-to-b from-neutral-300 to-neutral-400/90 px-3 font-normal border"
            >
              All Services
            </Link>
          </div>
        </div>
        {/* <div className="space-y-6">
          <div className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            <div>Empowering Your</div>
            <div>Workforce</div>
          </div>
          <p className="text-lg sm:text-xl lg:text-2xl text-black">
            Strategic HR Consulting Solutions
          </p>
          <Button className="group relative inline-flex items-center px-4 py-2 text-lg font-medium text-black bg-ebb-200 rounded-md overflow-hidden transition duration-300 ease-in-out border border-black">
            <Link href="/about">
              <span className="relative z-10 transition duration-300 ease-in-out group-hover:text-white">
                Learn More
                <ArrowUpRightIcon className="inline-block w-5 h-5 ml-2" />
              </span>
            </Link>

            <span className="absolute inset-0 bg-ebb-800 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out"></span>
          </Button>
        </div>
        <div className="hidden lg:block">
          {/* Placeholder for image */}
        <div className="w-full flex justify-center items-center p-4">
          <div className="w-full max-w-2xl lg:max-w-4xl h-48 sm:h-[25rem] lg:h-[30rem] rounded-md">
            {/* <Image
              src="https://i.ibb.co/j5QhyXF/campaign-creators-g-Msn-Xq-ILjp4-unsplash.jpg"
              alt="hero-image"
              width="800"
              height="800"
              className="h-full w-full object-cover rounded-md bg-center"
              priority
            /> */}
            <HeroAnimatedImageCarousel images={images} />
          </div>
        </div>
        {/* </div> */}
      </section>
      <section className="p-5 lg:p-10 font-medium w-full flex justify-center items-center bg-black text-white min-h-[30vh]">
        <p className="w-full max-w-4xl text-center font-bold text-2xl lg:text-4xl ">
          A trusted and valued partner in farming HR Ecosystem that fosters
          business sustainability and operational excellence.
        </p>
      </section>
      {/* <section className="min-h-[50dvh] bg-ebb-800 text-white p-5 lg:p-10"> */}
      {/* space for the image */}
      {/* </section> */}
      <section className="p-5 lg:p-10 font-medium">
        <div className="flex items-center ">
          <CornerDownRightIcon className="mr-1 w-6 h-6" />
          <p className="text-lg sm:text-xl md:text-2xl font-semibold">
            About Us
          </p>
        </div>
        <div className="text-left pt-10">
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight text-neutral-400 font-medium">
            <div className="mb-2 sm:mb-3 ">
              <span className="text-neutral-700">TheoPraxHR</span> an
              India-based{" "}
            </div>
            <div className="mb-2 sm:mb-3 ">Human Resources</div>
            <div className="text-neutral-700">consulting firm</div>
          </div>
        </div>
        <div className="w-full">
          <div className="flex flex-col items-center lg:grid lg:grid-cols-3 lg:gap-4">
            <div className=" flex lg:pl-[3rem] xl:pl-[6rem] items-center">
              <div className="mt-5 h-96 w-72">
                <Image
                  src="https://i.ibb.co/2yG05sL/Vision.jpg"
                  alt="vision-image"
                  width={800}
                  height={800}
                  priority
                  className="h-full w-full object-cover rounded-md"
                />
              </div>
            </div>
            <div className=" flex flex-col justify-center items-center">
              <div className="flex justify-start w-full font-normal sm:font-medium pt-5 sm:pt-10 lg:pt-0">
                <div className="flex justify-start">
                  <p className="w-full max-w-xl text-center lg:text-xl">
                    We bring an ecosystem approach to HR management, focused on
                    developing cost-effective human resource ecosystem that
                    responds specifically to your needs and fits your business
                    model and corporate culture.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end items-center">
              <div className="mt-5 h-96 w-96">
                <Image
                  src="https://i.ibb.co/Kr9M4kB/About-us.jpg"
                  alt="about-image"
                  width={800}
                  height={800}
                  priority
                  className="h-full w-full object-cover rounded-md"
                />
              </div>
            </div>
          </div>
        </div>
        {/* <div className=" mx-auto px-4 py-8">
          <div className="grid sm:grid-cols-2 gap-8">
            {statisticsData.map((data) => (
              <div
                key={data.id}
                className={clsx("rounded-lg p-6 border-ebb-200", {
                  "flex justify-center": data.id % 2 === 0,
                })}
              >
                <div className="flex flex-col w-full max-w-xs justify-end">
                  <h3 className="text-xl sm:text-2xl font-semibold text-neutral-800 mb-2">
                    {data.label}
                  </h3>
                  <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-ebb-600 mb-2">
                    <NumberTicker value={Number(data.value)} />
                  </p>
                  <p className="text-sm sm:text-base text-gray-600 font-medium">
                    {data.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div> */}
        <div></div>
        <div className="flex justify-end pt-3">
          <Button variant="link">
            <Link href="/about" prefetch>
              Learn More
            </Link>
          </Button>
        </div>
      </section>
      <section className="bg-black text-neutral-100">
        <div className="p-5 pb-0 pt-10 lg:p-10 lg:pb-0 grid lg:grid-cols-2 lg:gap-10 min-h-screen ">
          <div className="space-y-5 flex flex-col justify-center">
            <div className="flex items-center ">
              <CornerDownRightIcon className="mr-1 w-6 h-6" />
              <p className="text-lg sm:text-xl md:text-2xl font-semibold">
                Our Services
              </p>
            </div>
            <div className="h-48 w-48 lg:h-[25rem] lg:w-[25rem]">
              {/* image here */}
              <Image
                src="https://i.ibb.co/JvbQ0fF/Services.jpg"
                alt="about-image"
                width="800"
                priority
                height="800"
                className="h-full w-full object-cover rounded-md bg-center"
              />
            </div>
            <div>
              <p className="w-full max-w-[25rem]">
                Our team of experts have the skills, knowledge, experience and
                passion to ensure that your organization&apos;s HR ecosystem
                operates legally, efficiently, strategically, and ethically by
                bridging theory and praxis for achieving excellence and
                sustainability.
              </p>
            </div>
          </div>
          <div className="flex lg:justify-center lg:items-center">
            <div className="space-y-6 lg:space-y-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center gap-4 lg:gap-6"
                >
                  <div className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-semibold text-neutral-400">
                    &#8226;
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-medium">
                    {service.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end my-2 px-5 lg:p-10">
          <Button variant="link">
            <Link href="/services" prefetch className="text-white">
              Learn More
            </Link>
          </Button>
        </div>
      </section>
      <section className="p-5 sm:p-7 lg:p-10 font-medium">
        <div className="flex items-center ">
          <CornerDownRightIcon className="mr-1 w-6 h-6 lg:w-8 lg:h-8" />
          <p className="text-lg sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
            How do we stand out?
          </p>
        </div>
        <div className="text-left pt-5 lg:pt-10">
          <div className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-tight text-neutral-500 ">
            <div className="mb-2 sm:mb-3 font-normal">
              The five core principles that
            </div>
            <div className="mb-2 sm:mb-3 font-normal">represent how we</div>
            <div className="mb-2 sm:mb-3 font-normal">
              do when we are at the top of our
            </div>
            <div className="mb-2 sm:mb-3 font-normal"> performance.</div>
          </div>
        </div>
        <div className="w-full flex justify-start my-4 sm:my-6 lg:my-8 text-sm sm:text-base sm:justify-end">
          <div className="w-full max-w-3xl">
            <div className="space-y-6 lg:space-y-8 font-light">
              {principles.map((principle) => (
                <div
                  key={principle.id}
                  className="flex items-center gap-4 lg:gap-6"
                >
                  <div className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-semibold text-neutral-700">
                    &#8226;
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light">
                    {principle.principleValue}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* <section className="p-5 sm:p-7 lg:p-10 font-medium bg-black text-white">
        <div className="flex items-center ">
          <CornerDownRightIcon className="mr-1 w-6 h-6" />
          <p className="text-lg sm:text-2xl ">Our work</p>
        </div>
        <div className="text-xl sm:text-2xl lg:text-5xl pt-5">
          Explore our work
        </div>
        <div className="pt-10 px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
            {previousWorks.map((work, index) => (
              <div key={work.id} className="w-full max-w-xs">
                <div
                  className={`rounded-lg bg-neutral-200 w-full 
                    ${index % 2 === 0 ? "h-48 sm:h-64 lg:h-72" : "h-40 sm:h-64 lg:h-72"}`}
                >
                </div>
                <h3 className="mt-4 text-lg font-semibold text-neutral-300 line-clamp-1">
                  {work.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-400 line-clamp-1">
                  {work.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </main>
  );
}

// {session?.user?.role?.toLowerCase() == "admin" ? (
//   <Link href="/dashboard" className="text-lg text-white">
//     Dashboard
//   </Link>
// ) : (
//   <ScheduleCallButton
//     text="Schedule Your Call"
//     className="text-white"
//   />
// )}
