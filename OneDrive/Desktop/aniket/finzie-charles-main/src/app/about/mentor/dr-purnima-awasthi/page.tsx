import BackButton from "@/components/app/back-button";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentor Dr. Purnima Awasthi",
  description:
    "Dr. Purnima Awasthi, Professor, Department of Psychology, Faculty of Social Sciences, Banaras Hindu University",
};

export default async function MentorPage() {
  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[50vh] mb-4 md:mb-12">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
            <Image
              src="https://i.ibb.co/X3FTp6g/mentor-Dr-Purnima-Awasthi.jpg"
              alt="Dr Purnima Awasthi"
              width={600}
              priority
              height={600}
              className="w-full h-full object-cover rounded-md shadow-lg"
            />
          </div>
          <div className="flex items-center md:h-64 w-full justify-center">
            <div>
              <h1
                className={`${playFair.className} text-3xl sm:text-4xl text-center md:text-left font-semibold text-neutral-800 mb-4`}
              >
                Dr. Purnima Awasthi
              </h1>
              <p className="md:text-lg text-center font-semibold md:text-left text-neutral-600 mb-2">
                Professor, Department of Psychology
              </p>
              <p className="md:text-lg text-center font-semibold md:text-left text-neutral-600">
                Faculty of Social Sciences, Banaras Hindu University
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-neutral-700">
          <p className="md:text-lg">
            Dr. Purnima Awasthi is a post graduate in Psychology (with
            specialization in Clinical Psychology, Psychopharmacology, and
            Health Psychology), and Ph.D. in Health Psychology.
          </p>
          <p className="md:text-lg">
            She was a lecturer in Heritage Collage of Nursing in Varanasi, India
            from 2001 t0 2002. Thereafter, she served as an Asst. Professor at
            University of Asmara, Eritrea, North East Africa from the year 2002
            to 2005. With 23 years of national and international experience in
            teaching, training and research, currently, she is a Professor in
            the Department of Psychology at the Faculty of Social Sciences,
            Banaras Hindu University, Varanasi, India. She is also a visiting
            professor at Indian Institute of Management, Rohtak, Haryana, and
            Lithuanian University of Health Sciences, Lithuania. She has been
            immensely contributing to the profession by her own research works
            as well as by encouraging and guiding others. She has produced 8
            Ph.D&apos;s till date and many are under completion under her
            supervision.
          </p>
          <p className="md:text-lg">
            She is considered as an expert and authority on employee wellbeing
            and mental Health. She has conducted more than 65 of programmes on
            Emotional Intelligence, Stress Management, Communication skills,
            Mental health etc. for industries and other institution at IIMs and
            other institutions. She has been awarded with IAMH (Indian Academy
            of Mental Health) ICON AWARD 2023, Department of Kayachikitsa, IMS,
            BHU, Varanasi and also the Distinguished Teacher Award by Professor
            Harihar Nath Tripathi Foundation in recognition of her distinguished
            contribution to the area.
          </p>
          <p className="md:text-lg">
            Dr. Purnima is a health psychology expert and has published more
            than 80 research papers in the journals of national and
            international repute and presented more than 50 conference/ seminar
            papers. Dr. Purnima has effectively completed a research project
            funded by the Indian Council of Social Science Research (ICSSR) at
            national level. Her research publications have earned many national
            and international level recognitions. To cite a few, she received
            appreciation Award for the Best Paper at Amity University Lucknow
            Campus, Amity Institute of Behavioral & Allied Sciences
            (International Level), Prof. Deepak Bhatt Best Paper Award, Indian
            Academy of Applied Psychology (IIAP) (International Level), and Best
            Paper Award at the 4th International Conference on Recent Advances
            in Cognition and Health, Department of Psychology, Banaras Hindu
            University.
          </p>
          <p className="md:text-lg">
            The major areas of research interest of Dr. Purnima Awasthi include
            Health Psychology, Cross cultural Psychology, Rehabilitation
            Psychology, Positive Psychology, Communication skills and
            Personality Development. She is very active in her professional
            field and well connected with professionals across the globe by her
            associations with national and international professional bodies
            such as the National Academy of Psychology, Indian Academy of
            Applied Psychology, Indian Academy of Health Psychology, Community
            Psychology Association of India and American Psychological
            Association.
          </p>

          <p className="md:text-lg">
            She is also the co-author of the books titled &apos;Write Your
            Script&apos;, “Power of Emotional Intelligence: Incredible Tool to
            Become Healthy and Wealthy”, and “Leadership”.
          </p>
        </div>
        <div className="mt-12 flex justify-end">
          <BackButton />
        </div>
      </div>
    </main>
  );
}
