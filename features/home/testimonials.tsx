import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";

const testimonials = [
  {
    tag: "SummerCamp",
    quote:
      "A week after joining the summer class, I was mind blown by the work my nephew showed me because it is precisely what people pay for online even though they often don't get their money's worth. I was happy to see my nephew go through all the user experience processes.",
    name: "Anthony Oyakhilome Justice",
    avatar: "https://i.pravatar.cc/48?u=anthony-oyakhilome",
  },
  {
    tag: "SummerCamp",
    quote:
      "I am impressed and marveled at my daughter's progress in just 2 weeks. She looks happy after every such session and comes home trying to tell me about its highlights. I'm very much interested in her continuing.",
    name: "Engr. Emem Obot",
    avatar: "https://i.pravatar.cc/48?u=emem-obot",
  },
  {
    tag: "Cowork Space",
    quote:
      "RIL provides a great working environment that facilitates growth and expertise. Working as an AI developer has given me a strong emphasis on applied learning where I got to employ my skills in data extraction, data analysis, model development and deployment on real life projects.",
    name: "Olatunji, AI Developer",
    avatar: "https://i.pravatar.cc/48?u=olatunji-ai",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-background">
      <Container>
        <div className="flex flex-col items-center text-center mb-12 space-y-4">
          <SectionLabel>Our community</SectionLabel>
          <h2 className="text-4xl sm:text-[52px] font-semibold tracking-[-2.08px] text-foreground max-w-2xl">
            Our innovators say it better than us.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between gap-8 rounded-3xl border-4 border-[#EBEBEB] bg-white p-7"
            >
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#efefef] px-3 py-1 text-sm text-[#636363]">
                  {t.tag}
                </span>
                <p className="text-sm text-[#565656] ">{t.quote}</p>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
                <span className="text-sm font-semibold text-[#212120]">
                  {t.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
