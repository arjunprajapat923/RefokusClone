import { groq } from "next-sanity";
import { sanityFetch } from "@/lib/sanity";
import { ServiceCard } from "@/lib/definitons";
import SubServiceCard from "@/components/ui/sub-service-card";

// image is not added initially in ui

async function getCoachingAndTrainingServices() {
  const query = groq`
  *[_type == 'coaching'] | order(_createdAt desc) {
  title,
    smallDescription,
    "currentSlug": slug.current,
    titleImage
  }
  `;
  const data = await sanityFetch({ query, tags: ["coaching"] });
  return data;
}

export default async function CoachingAndTrainingCards() {
  const data =
    (await getCoachingAndTrainingServices()) as unknown as ServiceCard[];
  const coachingServices = [
    {
      currentSlug: "executive-coaching-for-managers",
      title: "Executive coaching for managers",
      smallDescription:
        "Managers and team leaders adopting a coaching style demonstrate an attitude of helpfulness, empathy in dealing with others, openness to personal learning and receiving feedback, less reliance on command & control and a belief that most people do want to learn. ",
    },
    {
      currentSlug: "leadership-coaching",
      title: "Leadership coaching",
      smallDescription:
        "Making the shift from manager to leader, from relying on an operational perspective to employing a strategic one, from a mindset of controlling events to a mindset of enabling others, and achieving a better understanding of the organization as a whole, are just some of the reasons why leaders seek coaching. ",
    },
    {
      currentSlug: "coaching-culture-for-organizational-practice",
      title: "Coaching Culture for organizational practice",
      smallDescription:
        "In today's business landscape characterised by unpredictable future, change as constant, and competition from the unknown, the only way to be sustainable is to remain in a continuous change and learning mode. Coaching culture, an enabler of continuous learning, is something an organisation should strategically develop as an organisational strength. ",
    },
    {
      currentSlug: "coaching-for-professionals",
      title: "Coaching for professionals",
      smallDescription:
        "Professionals need to take charge of their own development. They need to engage in an ongoing learning and development as a professional and develop a habit of  engaging in a continuous reflective practice to enhance one's professional acumen.",
    },
    {
      currentSlug: "emotional-intelligence-consultation-and-coaching",
      title: "Emotional Intelligence consultation & coaching",
      smallDescription:
        "Employees work without experiencing stress and pressure in companies where conflict is less; relations are strong; there is a supportive climate, emotions are valued and empathy is demonstrated. Emotionally intelligent leaders, partners and managers can create such an environment.",
    },
    {
      currentSlug: "mentoring",
      title: "Mentoring",
      smallDescription:
        "In today's constantly changing, hypercompetitive environment, organisations that embrace a culture of mentorship and commit to sharing expert knowledge vertically between individuals at all stages of their careers can potentially reduce the learning curve and help revitalize the strategic workforce. ",
    },
    {
      currentSlug: "soft-skill-training",
      title: "Soft Skill Training",
      smallDescription:
        "People with soft skill capabilities in organisations are strategic asset for the business and it is prudent for the management to recognise and grow this attribute of its workforce. ",
    },
    {
      currentSlug: "hr-for-non-hr-training",
      title: "HR for Non-HR Training",
      smallDescription:
        "Even if HR practices are effectively designed, HRM may still be ineffective if they are not implemented effectively on the work floor and the line managers play a key role. ",
    },
    {
      currentSlug: "art-of-giving-feedback",
      title: "Art of Giving Feedback",
      smallDescription:
        "Managers and employees need to develop effective feedback skills to maximize the benefits and avoid the negative consequences of ineffective feedback.",
    },

    {
      currentSlug: "change-management",
      title: "Change Management",
      smallDescription: "Towards an Enterprises Change Management system",
    },
  ];

  return (
    <div>
      <div className=" p-5 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 gap-6 xl:grid-cols-3">
          {coachingServices.map((service) => (
            <SubServiceCard
              key={service.title}
              service={service}
              link="coaching-training"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
