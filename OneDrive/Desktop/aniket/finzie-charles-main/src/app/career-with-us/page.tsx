import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Briefcase,
  Users,
  Trophy,
  BarChart,
  Award,
  Network,
  Calendar,
  Target,
  Lightbulb,
} from "lucide-react";
import { playFair } from "@/components/fonts";
import BlurFade from "@/components/magicui/blur-fade";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function CareerWithUsPage() {
  const images = [
    "https://i.ibb.co/ZmDVj20/career-with-us.jpg",
    "https://i.ibb.co/qkkf549/career-with-us2.jpg",
    "https://i.ibb.co/RQRH1yr/career-with-us3.jpg",
  ];

  const benefits = [
    {
      title: "Equitable gain sharing",
      icon: BarChart,
    },
    {
      title: "Work life balance",
      icon: Calendar,
    },
    {
      title: "Coaching for professional development",
      icon: Award,
    },
    {
      title: "Network development opportunities",
      icon: Network,
    },
    {
      title: "Collaborative working environment",
      icon: Users,
    },
    {
      title: "Mentoring for career growth",
      icon: Lightbulb,
    },
  ];

  const videos = [
    {
      name: "Review 1",
      link: "/videos/career-1.mp4",
    },
    {
      name: "Review 2",
      link: "/videos/career-2.mp4",
    },
    {
      name: "Review 3",
      link: "/videos/career-3.mp4",
    },
    {
      name: "Review 4",
      link: "/videos/career-4.mp4",
    },
    {
      name: "Review 5",
      link: "/videos/career-5.mp4",
    },
  ];

  return (
    <main className="min-h-screen pt-16 space-y-5">
      <section className="container mx-auto px-4 sm:pb-5 pb-16 space-y-16">
        <div className="text-center space-y-4 p-5">
          <h1
            className={`text-3xl md:text-5xl lg:text-6xl font-bold text-primary ${playFair.className}`}
          >
            Join Our Team and Shape the Future
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-neutral-600 max-w-2xl mx-auto">
            Be a part of our innovative journey. Your career adventure starts
            here!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3  lg:grid-cols-3 gap-8">
          {images.map((src, index) => (
            <BlurFade key={index}>
              <div className="overflow-hidden">
                <div className="p-0">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={src}
                      alt={`Career opportunity ${index + 1}`}
                      fill
                      priority
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section className=" bg-neutral-100 rounded-lg p-8 text-center">
        <h2 className={`${playFair.className} text-3xl font-bold mb-4`}>
          Why Work With Us?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white border font-normal border-neutral-100 rounded-md p-4  shadow-sm space-y-2"
            >
              <div className="flex items-center justify-center">
                <div className="p-3 bg-smalt-blue-50 rounded-full">
                  <benefit.icon className="w-6 h-6 text-smalt-blue-500" />
                </div>
              </div>
              <p className="font-semibold">{benefit.title}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="text-center space-y-6 pt-5 p-5">
        <h2 className={` ${playFair.className} text-3xl font-bold`}>
          Ready to Take the Next Step?
        </h2>
        <p className="text-sm sm:text-base lg:text-lg text-neutral-600 max-w-2xl mx-auto">
          We are looking for talented individuals to join our team. If you are
          passionate about making a difference in the strength of your
          knowledge, experience, skills and creativity, we want to hear from
          you.
        </p>
        <div className="flex items-center justify-center">
          <a
            href="mailto:tphr@theopraxhr.com"
            className="hover:text-neutral-500 transition duration-300"
          >
            <Button
              size="lg"
              className="text-lg flex justify-center items-center bg-smalt-blue-500 hover:bg-smalt-blue-500 font-normal"
            >
              Apply Now
              <ArrowUpRight className="w-6 h-6 ml-2" />
            </Button>
          </a>
        </div>
      </section>
      <section className="flex flex-col justify-center">
        <div className="text-center space-y-4 p-5">
          <h1
            className={`text-3xl md:text-5xl lg:text-6xl  font-bold text-primary ${playFair.className}`}
          >
            Master Classes For Professional Development
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto">
            Be a part of our innovative journey. Join our exclusive online
            master coaching sessions to enhance your skills.
          </p>
        </div>
        <div className="grid px-16 xl:px-32 md:grid-cols-2 xl:grid-cols-3 gap-10 p-5 justify-center items-center">
          <div className="flex justify-center items-center">
            <div className="max-w-72 xl:max-w-[21rem]">
              <Image
                src="/career/preparatory-course.jpg"
                alt={`Career opportunity 4`}
                height={1200}
                width={1200}
                className="object-contain"
              />
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div className="max-w-72 xl:max-w-[21rem]">
              <Image
                src="https://i.ibb.co/xFxxWYh/flyer-1.jpg"
                alt={`Career opportunity 4`}
                height={1200}
                width={1200}
                className="object-contain"
              />
            </div>
          </div>
          {videos.map((video, index) => (
            <div key={index} className="flex justify-center items-center">
              <div className="max-w-64 lg:max-w-72">
                <video
                  className="w-full rounded-lg shadow-lg"
                  controls
                  playsInline
                >
                  <source src={video.link} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
