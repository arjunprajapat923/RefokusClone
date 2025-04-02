import BackButton from "@/components/app/back-button";
import { playFair } from "@/components/fonts";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentor Dr. Manisha Pal",
  description:
    "Dr. Manisha Pal, First woman to get a Ph.D. degree in Statistics, University of Calcutta",
};

export default async function MentorPage() {
  return (
    <main className="min-h-screen bg-neutral-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center min-h-[50vh] mb-4 md:mb-12">
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex-shrink-0 mb-6 md:mb-0 md:mr-8">
            <Image
              src="https://i.ibb.co/BTbk6hc/mentor-Dr-Manisha-Pal.jpg"
              alt="Dr. Manisha Pal"
              width={600}
              height={600}
              priority
              className="w-full h-full object-cover rounded-md shadow-lg"
            />
          </div>
          <div className="flex items-center md:h-64 w-full justify-center">
            <div>
              <h1
                className={`${playFair.className} text-3xl sm:text-4xl text-center md:text-left font-semibold text-neutral-800 mb-4`}
              >
                Dr. Manisha Pal
              </h1>
              <p className="md:text-lg font-semibold text-center md:text-left text-neutral-600 mb-2">
                Trailblazing Statistician
              </p>
              <p className="md:text-lg text-center font-semibold md:text-left text-neutral-600">
                First woman to get a Ph.D. degree in Statistics, University of
                Calcutta
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-neutral-700">
          <p className="md:text-lg">
            Manisha Pal, a trailblazing statistician, was the first woman to get
            a Ph.D. degree in Statistics from the University of Calcutta. With
            an illustrious career spanning almost four decades at Calcutta
            University, she served as the Head of the Statistics Department for
            two terms and as Convener of the Ph.D. Research Advisory Committee
            in Statistics for five years. Post-retirement in 2022, she was
            invited by St. Xavier&apos;s University, Kolkata to join its
            Statistics Department, established the same year, in order to help
            out with its development. She served as a Senior Professor of the
            department for two years, and also as the Head of the Department for
            a year, and is currently an Adjunct Professor. She has visited
            various institutions in India and abroad for delivering invited
            talks, collaborative research and teaching assignments.
          </p>
          <p className="md:text-lg">
            Recognized for her teaching and research excellence, she received
            the International Distinguished Research Excellence Award in
            Statistics from the Center for Professional Advancement, India, and
            the Shiksha-Ratna Award from the West Bengal Government in 2021. Dr.
            Pal is also a recipient of the Young Scientist Award at the Platinum
            Jubilee Celebration of the Calcutta University Colleges of Science &
            Technology in 1989. She is the first female President of the
            Calcutta Statistical Association, a Vice-President of the Society of
            Statistics, Computer and Applications, New Delhi and is an elected
            Fellow of the West Bengal Academy of Science and Technology. She has
            also been an Executive Committee member in various Societies. She is
            an Editor of two academic journals, and has served as an expert in
            recruitment boards for the Government of India.
          </p>
          <p className="md:text-lg">
            Dr. Pal&apos;s research interests lie in the areas of Operations
            Research, Reliability Inference, Mixture Experiments and Sequential
            Estimation. She has published more than 130 research articles in
            national and international journals of repute, as well as two books,
            which have been highly acclaimed.
          </p>
        </div>
        <div className="mt-12 flex justify-end">
          <BackButton />
        </div>
      </div>
    </main>
  );
}
