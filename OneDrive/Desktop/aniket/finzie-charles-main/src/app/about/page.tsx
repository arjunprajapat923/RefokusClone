import { montserrat, playFair } from "@/components/fonts";
import {
  CirclePlusIcon,
  CornerDownRightIcon,
  TelescopeIcon,
} from "lucide-react";
import { VelocityScroll } from "@/components/magicui/velocity-scroll";
import type { Metadata } from "next";
import Image from "next/image";
import clsx from "clsx";
import MentorsCards from "./mentors-card";
import Link from "next/link";
import AnimatedImageCarousel from "@/components/ui/animated-image-carousel";
import Marquee from "@/components/magicui/marquee";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about TheoPraxHR Coach & Research, our mission, values, and the team dedicated to serving you.",
};

export default function AboutPage() {
  const coreValues = [
    {
      id: 1,
      name: "Client First",
      description:
        "Client's success is our success. We build a long-term partnership of trust with clients and keep our clients above everything else when it comes to the quality of service, commitments to the clients, and exceeding client's satisfaction.",
    },
    {
      id: 2,
      name: "Workability",
      description:
        "We believe in the practicality while decoding theories for designing interventions. We adopt an innovative and practical approach in our design of HR ecosystem to ensure value creation to our customers.",
    },
    {
      id: 3,
      name: "Co-creation",
      description:
        "Collective & collaborative intelligence is at the core of our approach towards arriving at solutions",
    },
    {
      id: 4,
      name: "Continuous learning ",
      description:
        "We always look to improve what we do and how we do by engaging us on a continuous learning mode and the 360 degree feedbacks and insights we collect and receive enable us sharpen the saw.",
    },
    {
      id: 5,
      name: "Credibility & Fairness ",
      description:
        "We act with with honesty and integrity and uphold the highest standards of personal, professional and business ethics.",
    },
  ];

  const teamMentors = [
    {
      id: 1,
      name: "Dr. Sanjay Saxena",
      image: "https://i.ibb.co/G3Wp76L/mentor-Dr-Sanjay-Saxena.jpg",
      role: "Mentor",
      link: "/about/mentor/dr-sanjay-saxena",
      shortDescription:
        "With 30 years of global experience in corporate and academia, currently, Dr. Sanjay Saxena is a Professor & Chairperson Center for Digital Learning at the School of Management Sciences, Varanasi, India. His books titled Essentials of Marketing, Power of Emotional Intelligence, Write Your Script, and Leadership, published by reputed publication houses such as PHI, got mammoth appreciation from entrepreneurs, professionals, and academicians.",
    },
    {
      id: 2,
      name: "Dr. Purnima Awasthi",
      image: "https://i.ibb.co/X3FTp6g/mentor-Dr-Purnima-Awasthi.jpg",
      role: "Mentor",
      link: "/about/mentor/dr-purnima-awasthi",
      shortDescription:
        "Dr. Purnima is a health psychology expert and has published more than 80 research papers in the journals of national and international repute. She is also a co-author of the books entitled 'Write Your Script' and 'Leadership.' With 21 years of national and international experience in teaching and research, currently, she is a Professor in the Department of Psychology at the Faculty of Social Sciences, Banaras Hindu University, Varanasi, India. She immensely contributes in the field of Mental Health.",
    },
    {
      id: 3,
      name: "Dr. Manisha Pal",
      image: "https://i.ibb.co/BTbk6hc/mentor-Dr-Manisha-Pal.jpg",
      role: "Mentor",
      link: "/about/mentor/dr-manisha-pal",
      shortDescription:
        "Recognized for her teaching and research excellence, Dr. Manisha Pal received the International Distinguished Research Excellence Award in Statistics from the Center for Professional Advancement, India, and the Shiksha-Ratna Award from the West Bengal Government in 2021. She is the first female President of the Calcutta Statistical Association, a Vice-President of the Society of Statistics, Computer and Applications, New Delhi and is an elected Fellow of the West Bengal Academy of Science and Technology.",
    },
  ];
  // https://i.ibb.co/fQqY9x6/profile-charles-juster.jpg
  //
  //
  const teamCore = [
    {
      id: 1,
      name: "Charles Juster",
      image: "https://i.ibb.co/5FqfHtR/core-charles-juster.jpg",
      role: "CEO & Co-Founder",
      link: "/about/core/charles-juster",
    },
    {
      id: 2,
      name: "Ms Minakshi Pal",
      image: "https://i.ibb.co/tHNMXtY/core-minakshi-pal.jpg",
      role: "Director & Co-Founder",
      link: "/about/core/minakshi-pal",
    },
    {
      id: 3,
      name: "Pradeep Kumar Singh",
      image: "https://i.ibb.co/rkLW3nf/core-pradeep-kumar-singh.jpg",
      role: "Director",
      link: "/about/core/pradeep-kumar-singh",
    },
  ];

  //   h
  //

  const testimonials = [
    {
      id: 1,
      testimonial:
        "I found the people in TheoPraxHR are very committed and extremely honest to the task in hand. The coaching sessions I had with them were the turning-point-moments in my career life.  I got a clear perspective and a deeper understanding of my inner-self. I would recommend organisations to reap the immense benefits of executive coaching for developing their human asset reach to its maximum potential. TheoPraxHR is a competent & trusted partner for it.",
      name: "Hemant Sindhwani",
      position: "Finance Professional",
      location: "Delhi, India",
      image: "https://i.ibb.co/1MTgQ76/hemant-sidwani.jpg",
    },
    {
      id: 2,
      testimonial:
        "Very much excited to be part of the Professional Development programme of TheoPraxHR for career development of young aspiring professionals. I am glad that TheoPraxHR has selected me as one among the 25 candidates to the programme. It is a great support for me to explore my dream career. Some of the people in the organisation are known to me; they are very dedicated, and passionate about supporting development of young professionals. I am confident to be successful after the programme",
      name: "Dipali D. Naukarkar",
      position: "",
      location: "Nagpur, Maharashtra, India",
      image: "https://i.ibb.co/CJPxz88/dipali.jpg",
    },
    {
      id: 3,
      testimonial:
        "TheoPraxHR is a new organisation. But the people are highly experienced and committed. I had an amazing experience of undergoing my competency assessment with them. The feedbacks were very insightful and I could work on them to maximise my potential. I found them excellent in analysis, very focused and high in understanding and caring the customer's needs. I would like to continue with TheoPraxHR for my development as a professional and would recommend others try with them.",
      name: "Neethu Mishra",
      position: "",
      location: "Noida, Utter Pradesh, India",
      image: "",
    },
  ];

  //   <a href="https://ibb.co/9sZGtnr"><img src="https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg" alt="headway-5-Qg-Iuu-Bx-Kw-M-unsplash" border="0"></a>
  // <a href="https://ibb.co/1rxvPZY"><img src="https://i.ibb.co/8rVKfMn/pexels-olia-danilevich-5313173.jpg" alt="pexels-olia-danilevich-5313173" border="0"></a>
  // <a href="https://ibb.co/jDDfLW8"><img src="https://i.ibb.co/hVV9KZg/pexels-polina-zimmerman-3747140.jpg" alt="pexels-polina-zimmerman-3747140" border="0"></a>

  const images = [
    "https://i.ibb.co/qxhGXRZ/about-carousel-image.jpg",
    "https://i.ibb.co/KXJzDJr/about-carousel-image3.jpg",
    "https://i.ibb.co/sy315pR/about-carousel-image2.jpg",
  ];

  return (
    <main
      className={`min-h-screen bg-white pt text-neutral-800-10 lg:pt-16 lg:py-10 ${montserrat.className}`}
    >
      <section
        className={`pt-16 min-h-48 text-neutral-400 flex p-5 lg:p-10 justify-start items-center ${playFair.className}`}
      >
        <div className="flex flex-col">
          <p className="text-3xl sm:text-5xl lg:text-7xl font-extrabold transition-all duration-75 ease-in-out">
            Our team
          </p>
          <p className="text-3xl sm:text-5xl lg:text-7xl font-extrabold transition-all duration-75 ease-in-out">
            ensures we <span className="text-neutral-700">deliver</span>
          </p>
          <p className="text-3xl sm:text-5xl lg:text-7xl font-extrabold transition-all duration-75 ease-in-out">
            <span className="text-neutral-700">top-quality</span> results.
          </p>
        </div>
      </section>
      {/* <section className="py-10 flex flex-col p-5 pt-0 lg:p-10">
        <div className="w-full h-full flex justify-end lg:pr-20">
          <div className="h-48 w-48 sm:h-64 sm:w-64 lg:h-96 lg:w-96 bg-smalt-blue-800 rounded-md">
            <Image
              src="https://i.ibb.co/hVV9KZg/pexels-polina-zimmerman-3747140.jpg"
              alt="About landing Image"
              height={800}
              width={600}
              className="h-full w-full object-cover rounded-md"
            />
          </div>
        </div>
        <div className="flex justify-center sm:pt-2">
          <p className="text-sm font-medium text-neutral-600 sm:text-base lg:text-xl w-full max-w-xl pt-3">
            Exceeding our clients&apos; expectations is our passion. We thrive
            on building client relationships and become valued by the trust you
            place in us.
          </p>
        </div>
      </section> */}
      <section className="p-5 pt-0 grid space-y-5 justify-center bg-white items-center">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-2 bg-white p-5 rounded-lg ">
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="bg-smalt-blue-600 p-2 text-white rounded-md flex items-center justify-center mr-2">
                <TelescopeIcon className="w-5 h-5 md:w-6 md:h-6 lg:h-7 lg:w-7" />
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-medium">
                Our Vision
              </p>
            </div>
            <p className="text-neutral-700 w-full text-center font-normal md:text-lg">
              To be a trusted and valued partner in farming HR ecosystem for
              business Sustainability & Excellence to thrive in the globalized
              dynamic business environment.
            </p>
          </div>
          <div className="space-y-2 bg-white p-5 rounded-lg">
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="bg-smalt-blue-600 p-2 text-white rounded-md flex items-center justify-center mr-2">
                <CirclePlusIcon className="w-5 h-5 md:w-6 md:h-6 lg:h-7 lg:w-7" />
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-medium">
                Our Mission
              </p>
            </div>
            {/* <Image src="/consulting.jpg" alt="consulting-image" width={800} fill/> */}
            <p className="text-neutral-700 w-full text-center font-normal md:text-lg">
              Empowering organizations achieve economical, legal, social and
              environmental balance through innovative and cost-effective people
              practices, process and systems.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white text-neutral-700 space-y-6 sm:space-y-8 md:space-y-10 min-h-screen p-5 sm:p-8 md:p-12 lg:p-16">
        <div className="flex items-center">
          <CornerDownRightIcon className="mr-2 sm:mr-3 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-neutral-700" />
          <p className="text-lg sm:text-xl text-neutral-700 md:text-2xl lg:text-3xl font-medium tracking-wide">
            Our Mentors
          </p>
        </div>
        {/* <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight tracking-tight">
          <p>We push boundaries to create unique and unforgettable experiences.</p>
        </div> */}
        <div className="pt-8 sm:pt-12 lg:pt-16">
          <MentorsCards props={teamMentors} />
        </div>
      </section>
      {/* <section className="p-5 lg:p-10">
        <Separator className="bg-smalt-blue-800" />
      </section> */}
      {/* <section className="overflow-hidden p-5 lg:p-10">
        <div className="flex justify-center">
          <p className="pt-10 font-semibold">Trusted By Our Clients</p>
        </div>
        <Marquee pauseOnHover className="[--duration-20s]">
          <p className="text-5xl font-semibold">Name</p>
          <p className="text-5xl font-semibold">Name</p>
          <p className="text-5xl font-semibold">Name</p>
          <p className="text-5xl font-semibold">Name</p>
          <p className="text-5xl font-semibold">Name</p>
        </Marquee>
      </section> */}
      <section className="bg-black text-neutral-100 space-y-5 p-5 lg:p-10">
        <div className="flex items-center">
          <CornerDownRightIcon className="mr-1 w-6 h-6" />
          <p className="text-lg">Our Story</p>
        </div>
        <div className="text-xl">
          <p>TheoPraxHR, an India-based human resources consulting firm</p>
        </div>
        <div className="sm:p-5 lg:p-10 grid lg:grid-cols-2 gap-3">
          <div className="">
            <p className="text-sm sm:text-base">
              We are committed to partnering with business organisations,
              including MSMEs, for developing tailor-made HR ecosystem for
              achieving excellence and sustainability in business.
            </p>
          </div>
          <div>
            <p className="text-sm sm:text-base">
              Our team of experts have the skills, knowledge, experience, and
              passion to ensure that your organization&apos;s HR ecosystem
              operates legally, efficiently, strategically, and ethically by
              bridging theory and praxis for achieving excellence and
              sustainability.
            </p>
          </div>
        </div>
        {/* Space for Image will add it later */}
        <div className="sm:p-5 lg:p-10 flex justify-center">
          <div className="h-[15rem] w-[20rem] sm:h-[15rem] sm:w-[25rem] lg:h-[25rem] lg:w-[35rem] rounded-md flex items-center justify-center">
            <AnimatedImageCarousel images={images} />
            {/* <Image
              src="https://i.ibb.co/0hsQtqG/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg"
              alt="about image 2"
              height={800}
              width={600}
              className="h-full w-full object-cover rounded-md bg-center"
            /> */}
          </div>
        </div>
      </section>
      <section className=" space-y-5 p-5 lg:p-10">
        <div className="flex items-center">
          <CornerDownRightIcon className="mr-1 w-6 h-6 lg:w-8 lg:h-8" />
          <p className="text-lg sm:text-3xl lg:text-5xl font-semibold">
            We are Driven by Values
          </p>
        </div>
        <div className="text-xl w-full">
          <p className="font-medium w-full max-w-2xl">
            Our core values serve as a compass to guide the way we create value
            for our clients and deliver our services.
          </p>
        </div>
        {/* Space for Image will add it later */}
        <div className="sm:p-5 lg:p-10 flex justify-center">
          <div className="space-y-12 sm:space-y-16 md:space-y-20">
            {coreValues.map((step) => {
              return (
                <div
                  key={step.id}
                  className={clsx(
                    "pt-6 sm:pt-8 md:pt-10 space-x-4 sm:space-x-6 flex items-start",
                    {
                      "border-t-2 border-neutral-700 pt-6 sm:pt-8 md:pt-10":
                        step.id !== 1,
                    },
                  )}
                >
                  <p className="text-2xl sm:text-3xl md:text-4xl font-light text-neutral-400">
                    0{step.id}
                  </p>
                  <div className="space-y-3 sm:space-y-4">
                    <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight">
                      {step.name}
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-neutral-500 max-w-2xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section>
        <div className="pt-5 pb-2 sm:py-8 md:py-12 overflow-hidden">
          <VelocityScroll
            text="Client First * Workability * Co-creation * Continuous learning  * Credibility & Fairness *"
            default_velocity={1}
            className="font-display text-center text-4xl font-bold tracking-[-0.02em] drop-shadow-sm:text-6xl lg:text-7xl xl:text-8xl leading-tight md:leading-tight lg:leading-tight xl:leading-tight"
          />
        </div>
      </section>
      {/* <section className="p-5 sm:p-7 lg:p-10 font-medium">
        <div className="flex items-center ">
          <CornerDownRightIcon className="mr-1 w-6 h-6" />
          <p className="text-lg sm:text-xl">About Us</p>
        </div>
        <div className="text-left pt-10">
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-tight text-neutral-800 ">
            <div className="mb-2 sm:mb-3 font-semibold">We believe in the</div>
            <div className="mb-2 sm:mb-3 font-semibold">
              transformative power of
            </div>
            <div className="font-semibold">design to elevate businesses.</div>
          </div>
        </div>
        {/* Add card components here */}
      {/* </section> */}
      {/* min-h-screen remove this min-h-screen when the design part is done */}
      <section className="bg-black text-neutral-100 space-y-6 sm:space-y-8 md:space-y-10 min-h-screen p-5 sm:p-8 md:p-12 lg:p-16">
        <div className="flex items-center">
          <CornerDownRightIcon className="mr-2 sm:mr-3 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-neutral-300" />
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light tracking-wide">
            Our Leadership Team
          </p>
        </div>
        <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold leading-tight tracking-tight">
          <p>
            We push boundaries to create unique and unforgettable experiences.
          </p>
        </div>
        <div className="pt-8 sm:pt-12 lg:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-8 lg:gap-10">
            {teamCore.map((member) => {
              return (
                <Link
                  href={member.link}
                  key={member.id}
                  className="flex flex-col group relative overflow-hidden shadow rounded-xl hover:-translate-y-1 transition-all items-center text-center mb-8 sm:mb-0"
                >
                  <div className="w-48 h-56 sm:w-56 sm:h-72 md:w-72 md:h-96 mb-4 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={600}
                      height={600}
                      className="h-full w-full object-cover bg-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-300">
                      {member.name}
                    </p>
                    <p className="text-sm sm:text-base font-medium text-neutral-300">
                      {member.role}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="p-5 sm:p-7 lg:p-10 font-medium">
        <div className="flex items-center ">
          <CornerDownRightIcon className="mr-1 w-6 h-6" />
          <p className="text-lg sm:text-xl">Testimonials</p>
        </div>
        {/* See What Our Customers Have to Say! */}
        <div className="text-left pt-10">
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light leading-tight tracking-tight text-neutral-800 ">
            <div className="mb-2 sm:mb-3 font-semibold">See What Our</div>
            <div className="mb-2 sm:mb-3 font-semibold">
              Customers Have to Say!
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 pt-5 sm:pt-7 lg:pt-10 sm:gap-8">
          {testimonials.map((testimonial) => {
            return (
              <div
                key={testimonial.id}
                className="p-5 sm:p-6 lg:p-8 flex flex-col bg-smalt-blue-100/50 rounded-lg"
              >
                <p className="text-sm lg:text-base leading-relaxed text-neutral-700  flex-grow mb-4 sm:mb-5">
                  &quot;{testimonial.testimonial}&quot;
                </p>
                <div className="flex gap-3 sm:gap-4 items-center mt-auto">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-smalt-blue-300 overflow-hidden flex-shrink-0">
                    {testimonial.image ? (
                      <Image
                        src={testimonial.image}
                        height={300}
                        width={300}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        priority
                      />
                    ) : (
                      ""
                    )}
                    {/* Replace with actual image when available */}
                  </div>
                  <div>
                    <p className="font-semibold text-sm lg:text-base text-neutral-900 ">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-neutral-600 ">
                      {testimonial.position}
                    </p>
                    <p className="text-xs text-neutral-600 ">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

// const testimonials = [
//   {
//     id: 1,
//     testimonial:
//       "I found the people in TheoPraxHR are very committed and extremely honest to the task in hand. The coaching sessions I had with them were the turning-point-moments in my career life.  I got a clear perspective and a deeper understanding of my inner-self. I would recommend organisations to reap the immense benefits of executive coaching for developing their human asset reach to its maximum potential. TheoPraxHR is a competent & trusted partner for it.",
//     name: "Hemant Sindhwani",
//     position: "Finance Professional",
//     location: "Delhi, India",
//     image: ""
//   },
//   {
//     id: 2,
//     testimonial:
//       "Very much excited to be part of the Professional Development programme of TheoPraxHR for career development of young aspiring professionals. I am glad that TheoPraxHR has selected me as one among the 25 candidates to the programme. It is a great support for me to explore my dream career. Some of the people in the organisation are known to me; they are very dedicated, and passionate about supporting development of young professionals. I am confident to be successful after the programme",
//     name: "Dipali D. Naukarkar",
//     position: "",
//     location: "Nagpur, Maharashtra, India",
//     image: "https://i.ibb.co/CJPxz88/dipali.jpg"
//   },
//   {
//     id: 3,
//     testimonial:
//       "TheoPraxHR is a new organisation. But the people are highly experienced and committed. I had an amazing experience of undergoing my competency assessment with them. The feedbacks were very insightful and I could work on them to maximise my potential. I found them excellent in analysis, very focused and high in understanding and caring the customer's needs. I would like to continue with TheoPraxHR for my development as a professional and would recommend others try with them.",
//     name: "Neethu Mishra",
//     position: "",
//     location: "Noida, Utter Pradesh, India",
//     image: ""
//   },
// ];

// <Marquee className="[--duration:10s] py-10" pauseOnHover>
//           <div className="h-96 w-96 text-white flex">
//             <div className="bg-smalt-blue-100/50 p-5 rounded-xl">
//               <p className="text-sm lg:text-base leading-relaxed text-neutral-700  flex-grow mb-4 sm:mb-5">
//               &quot;I found the people in TheoPraxHR are very committed and extremely honest to the task in hand. The coaching sessions I had with them were the turning-point-moments in my career life.  I got a clear perspective and a deeper understanding of my inner-self. I would recommend organisations to reap the immense benefits of executive coaching for developing their human asset reach to its maximum potential. TheoPraxHR is a competent & trusted partner for it.&quot;
//               </p>
//               <div className="flex gap-3 sm:gap-4 items-center mt-auto rounded-xl">
//                   <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-smalt-blue-100 overflow-hidden flex-shrink-0">
//                     <Image src="https://i.ibb.co/1MTgQ76/hemant-sidwani.jpg" height={300} width={300} alt="Hemant Sindhwani" className="w-full h-full object-cover" priority/>
//                     {/* Replace with actual image when available */}

//                   </div>
//                   <div>
//                     <p className="font-semibold text-sm lg:text-base text-neutral-900 ">
//                     Hemant Sindhwani
//                     </p>
//                     <p className="text-xs text-neutral-600 ">
//                     Finance Professional
//                     </p>
//                     <p className="text-xs text-neutral-600 ">
//                     Delhi, India
//                     </p>
//                   </div>
//                 </div>
//             </div>
//           </div>
//           <div className="h-96 w-96 text-white">
//             <div className="bg-smalt-blue-100/50 p-5 rounded-xl">
//               <p className="text-sm lg:text-base leading-relaxed text-neutral-700  flex-grow mb-4 sm:mb-5">
//               &quot;I found the people in TheoPraxHR are very committed and extremely honest to the task in hand. The coaching sessions I had with them were the turning-point-moments in my career life.  I got a clear perspective and a deeper understanding of my inner-self. I would recommend organisations to reap the immense benefits of executive coaching for developing their human asset reach to its maximum potential. TheoPraxHR is a competent & trusted partner for it.&quot;
//               </p>
//               <div className="flex gap-3 sm:gap-4 items-center mt-auto rounded-xl">
//                   <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-smalt-blue-100 overflow-hidden flex-shrink-0">
//                     <Image src="https://i.ibb.co/CJPxz88/dipali.jpg" height={300} width={300} alt="Dipali D. Naukarkar" className="w-full h-full object-cover" priority/>
//                     {/* Replace with actual image when available */}

//                   </div>
//                   <div>
//                     <p className="font-semibold text-sm lg:text-base text-neutral-900 ">
//                     Dipali D. Naukarkar
//                     </p>
//                     <p className="text-xs text-neutral-600 ">

//                     </p>
//                     <p className="text-xs text-neutral-600 ">
//                     Nagpur, Maharashtra, India
//                     </p>
//                   </div>
//                 </div>
//             </div>
//           </div>
//           <div className="h-96 w-96 text-white">
//             <div className="bg-smalt-blue-100/50 p-5 rounded-xl">
//               <p className="text-sm lg:text-base leading-relaxed text-neutral-700  flex-grow mb-4 sm:mb-5">
//               &quot;TheoPraxHR is a new organisation. But the people are highly experienced and committed. I had an amazing experience of undergoing my competency assessment with them. The feedbacks were very insightful and I could work on them to maximise my potential. I found them excellent in analysis, very focused and high in understanding and caring the customer&apos;s needs. I would like to continue with TheoPraxHR for my development as a professional and would recommend others try with them.&quot;
//               </p>
//               <div className="flex gap-3 sm:gap-4 items-center mt-auto rounded-xl">
//                   <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-smalt-blue-100 overflow-hidden flex-shrink-0">
//                     {/* <Image src="https://i.ibb.co/CJPxz88/dipali.jpg" height={300} width={300} alt="Neethu Mishra" className="w-full h-full object-cover" priority/> */}
//                     {/* Replace with actual image when available */}

//                   </div>
//                   <div>
//                     <p className="font-semibold text-sm lg:text-base text-neutral-900 ">
//                     Neethu Mishra
//                     </p>
//                     <p className="text-xs text-neutral-600 ">

//                     </p>
//                     <p className="text-xs text-neutral-600 ">
//                     Noida, Utter Pradesh, India
//                     </p>
//                   </div>
//                 </div>
//             </div>
//           </div>
//         </Marquee>
