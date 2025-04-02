import {
  BuildingIcon,
  CalendarPlusIcon,
  MailIcon,
  PhoneCallIcon,
} from "lucide-react";
import ContactForm from "./contact-form";
import ScheduleCallButton from "@/components/app/schedule-call-button";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Theopraxhr for inquiries, support, or feedback. We are here to help!",
};

export default async function ContactPage() {
  return (
    <main className="pt-16 min-h-screen">
      <section className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl flex flex-col gap-3 justify-center p-10 sm:p-16 text-center">
          <h1 className="font-bold text-3xl sm:text-6xl">
            Get in touch with our team today!
          </h1>
          <p className="text-sm sm:text-base">
            Whether you have a question about services, prices, or need any
            other details, please contact us using the form and the other
            information on this page.
          </p>
        </div>
      </section>
      <section className="my-10 grid gap-9 lg:grid-cols-2 p-5 sm:p-7 lg:p-10 justify-center">
        <div className="space-y-3">
          <h3 className="font-semibold text-2xl lg:text-3xl">
            Feel free to reach out for additional details.
          </h3>
          <p className="text-sm sm:text-base">
            Discover more about our financial services by contacting our expert
            team.
          </p>
          <div className="border-b" />
          <div className="space-y-3">
            <div className="flex gap-3 items-center ">
              <div className="bg-smalt-blue-700 p-3 rounded-full text-white">
                <BuildingIcon className="h-5 w-5 sm:h-7 sm:w-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-medium">Our Office</h4>
                <p className="text-sm sm:text-base">
                  Greater Noida West, Gaziabad, UP
                </p>
              </div>
            </div>
            <div className="flex gap-3 items-center ">
              <div className="bg-smalt-blue-700 p-3 rounded-full text-white">
                <MailIcon className="h-5 w-5 sm:h-7 sm:w-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-medium">Mail</h4>
                <a
                  href="mailto:info@theopraxhr.com"
                  className="text-sm sm:text-base"
                >
                  info@theopraxhr.com
                </a>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <div className="bg-smalt-blue-700 p-3 rounded-full text-white">
                <PhoneCallIcon className="h-5 w-5 sm:h-7 sm:w-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-medium">Contact</h4>
                <a href="tel:+919266097421" className="text-sm sm:text-base">
                  +91 9266097421
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="p-5 lg:p-10">
          <ContactForm />
        </div>
      </section>
      {/* contact was here */}

      <div className="w-full flex justify-center my-10 p-5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26291.569636082397!2d77.37230330557216!3d28.618690322168444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85bacd66badbfe5b%3A0x6a5a81d093fda172!2sTheoPraxHR%20Coach%20%26%20Research!5e0!3m2!1sen!2sin!4v1726671653424!5m2!1sen!2sin"
          width="600"
          height="450"
          className="border shadow-sm rounded-lg  w-full max-w-4xl"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </main>
  );
}
{
  /* <section className="sm:p-7 lg:p-10 my-10 flex flex-col lg:flex-row items-center justify-center">
<div className="flex justify-center  pb-5 sm:pb-0 sm:pr-5 p-4">
<div className="w-32 h-32 lg:border-r-2 border-smalt-blue-700">
<Image src="/icon.png" width={300} height={300} alt="Agency Logo" />
{/* Agency Image / Logo */
}
// </div>
// </div>
{
  /* <div className="sm:pt-5 flex  lg:border-smalt-blue-700 flex-col items-center sm:items-start">
<p className="text-center text-xl sm:text-2xl w-full max-w-2xl font-medium">
Farm HR ecosystem, Harvest excellence & Sustainability.
</p>
<div className="flex justify-center w-full">
<div className="py-1 px-3 hover:cursor-pointer rounded-full border flex items-center bg-smalt-blue-800  text-neutral-50 hover:bg-smalt-blue-700 duration-300 ease-in-out max-w-[12rem] mt-4">
  <CalendarPlusIcon className="text-neutral-50 h-4 w-4 mr-2" />
  <ScheduleCallButton
    text="Schedule a Meeting"
    className="text-neutral-50 font-normal text-sm"
  />
</div>
</div>
</div>
</section> */
}
