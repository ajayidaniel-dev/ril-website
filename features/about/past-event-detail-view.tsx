"use client";

import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { PAST_EVENT_DETAILS } from "@/constants/events";
import type { WorkshopEvent } from "@/types/workshop-event";
import { StepTimeline } from "@/components/ui/step-timeline";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

export function PastEventDetailView({ event }: { event: WorkshopEvent }) {
  const detail = PAST_EVENT_DETAILS[event.id];
  const [galleryTab, setGalleryTab] = useState<"photos" | "videos">("photos");
  const goals =
    detail?.goals.map((goal, index) => ({
      number: index + 1,
      title: goal.title,
      description: goal.description,
    })) ?? [];
  const photos = detail?.gallery.photos ?? [];
  const videos = detail?.gallery.videos ?? [];

  return (
    <>
      <section className="border-b border-muted-border bg-background pb-14 pt-[calc(84px+3rem)] sm:pb-16 sm:pt-[calc(84px+3.5rem)] lg:pb-20 lg:pt-[calc(84px+4rem)]">
        <Container className="max-w-[980px] text-center">
          <div className="mb-6 flex justify-start"></div>
          <SectionLabel className="border-brand bg-card">
            {event.categoryLabel ?? "Workshop Series"}
          </SectionLabel>
          <h1 className="mx-auto mt-5 max-w-3xl text-[40px] font-bold leading-[1.06] tracking-[-0.04em] text-black sm:text-[56px] lg:text-[64px]">
            {event.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {detail?.summary ?? event.summary}
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Link
              href="/about/events"
              className="inline-flex items-center gap-2 rounded-full border border-muted-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/40"
            >
              <ArrowLeftIcon className="size-4" />
              Back to Events
            </Link>
            <BrandButton href="#event-gallery">Explore Gallery</BrandButton>
          </div>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="bg-[#161717] px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
          <Container className="max-w-[560px] px-0">
            <SectionLabel className="border-brand/40 [&>span:last-child]:text-white">
              Summary
            </SectionLabel>
            <h2 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              {detail?.aimTitle ?? "Event Overview"}
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-white/60 sm:text-lg">
              A practical deep dive into responsible AI product development.
            </p>
          </Container>
        </div>
        <div className="bg-white px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
          <Container className="max-w-[760px] px-0">
            <p className="whitespace-pre-line text-base leading-relaxed text-foreground sm:text-lg">
              {detail?.aimBody}
            </p>
          </Container>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
            <div>
              <SectionLabel className="border-brand bg-card">Aims</SectionLabel>
              <h2 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[44px]">
                Event Goals
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {detail?.goalsIntro}
              </p>
            </div>
            <StepTimeline
              steps={goals}
              activeStepIndex={0}
              activationMode="single"
              muteInactiveContent={false}
              className="max-w-[860px]"
            />
          </div>
        </Container>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="bg-[#161717] px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
          <Container className="max-w-[560px] px-0">
            <SectionLabel className="border-brand/40 [&>span:last-child]:text-white">
              Event Objectives
            </SectionLabel>
            <h2 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
              {detail?.objectivesTitle}
            </h2>
          </Container>
        </div>
        <div className="bg-white px-6 py-14 sm:px-10 lg:px-12 lg:py-16">
          <Container className="max-w-[760px] px-0">
            <p className="whitespace-pre-line text-base leading-relaxed text-foreground sm:text-lg">
              {detail?.objectivesBody}
            </p>
          </Container>
        </div>
      </section>

      <section id="event-gallery" className="bg-white py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <div className="mb-8 flex items-center gap-4 sm:gap-6">
            <h2 className="text-4xl font-bold leading-none tracking-[-0.03em] text-foreground sm:text-5xl">
              Gallery
            </h2>
            <div className="inline-flex rounded-full bg-muted p-1">
              <button
                type="button"
                onClick={() => setGalleryTab("photos")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  galleryTab === "photos"
                    ? "bg-brand text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Photos
              </button>
              <button
                type="button"
                onClick={() => setGalleryTab("videos")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  galleryTab === "videos"
                    ? "bg-brand text-white"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Videos
              </button>
            </div>
          </div>
          {galleryTab === "photos" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-square overflow-hidden rounded-2xl bg-muted"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-muted-border px-6 py-12 text-center text-muted-foreground">
              {videos.length > 0
                ? "Video highlights coming soon."
                : "No videos yet for this event."}
            </div>
          )}
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-12">
            <div className="max-w-[260px]">
              <SectionLabel className="border-brand bg-card">
                Our Keynote
              </SectionLabel>
              <h2 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[44px]">
                Keynote Speakers
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {detail?.keynote.intro}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-10">
              {detail?.keynote.speakers.map((speaker) => (
                <article key={speaker.name} className="max-w-[420px]">
                  <div className="rounded-[34px] bg-[#177AE5] pb-8 p-2.5">
                    <div className="relative aspect-square overflow-hidden rounded-[28px] bg-muted">
                      <Image
                        src={speaker.imageSrc}
                        alt={speaker.imageAlt}
                        fill
                        className="object-cover object-center "
                        sizes="(min-width: 1024px) 360px, 100vw"
                      />
                    </div>
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-[24px] lg:text-[32px]">
                    {speaker.name}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-base leading-snug text-muted-foreground sm:text-lg">
                    {speaker.role.replace(/,\s*/g, ",\n")}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#E8F2FC] py-14 sm:py-16 lg:py-20">
        <Container className="max-w-[1280px]">
          <SectionLabel className="border-brand ">
            Industry Leaders
          </SectionLabel>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground sm:text-[44px]">
              Experts/Judges
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {detail?.leaders.intro}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {detail?.leaders.people[0] ? (
              <article className="grid grid-cols-1 gap-4 lg:grid-cols-[360px_1fr]">
                <div className="relative aspect-square overflow-hidden rounded-[28px] ">
                  <Image
                    src={detail.leaders.people[0].imageSrc}
                    alt={detail.leaders.people[0].imageAlt}
                    fill
                    className="object-cover grayscale"
                  />
                </div>
                <div className="rounded-[30px] border border-[#d2deea] bg-white p-8">
                  <h3 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                    {detail.leaders.people[0].name}
                  </h3>
                  <p className="mt-2 text-base leading-snug text-muted-foreground sm:text-lg">
                    {detail.leaders.people[0].role}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {detail.leaders.people[0].bio}
                  </p>
                </div>
              </article>
            ) : null}

            {detail?.leaders.people[1] ? (
              <article className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
                <div className="rounded-[30px] border border-[#d2deea] bg-white p-8">
                  <h3 className="text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                    {detail.leaders.people[1].name}
                  </h3>
                  <p className="mt-2 text-base leading-snug text-muted-foreground sm:text-lg">
                    {detail.leaders.people[1].role}
                  </p>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {detail.leaders.people[1].bio}
                  </p>
                </div>
                <div className="relative aspect-square overflow-hidden rounded-[28px] ">
                  <Image
                    src={detail.leaders.people[1].imageSrc}
                    alt={detail.leaders.people[1].imageAlt}
                    fill
                    className="object-cover grayscale"
                  />
                </div>
              </article>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="border-t border-muted-border bg-white py-14 sm:py-16">
        <Container className="max-w-[1280px] text-center">
          <h2 className="text-4xl font-bold leading-none tracking-[-0.03em] text-foreground sm:text-5xl">
            Our <span className="text-brand">Partners</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-lg font-semibold text-muted-foreground grayscale sm:text-xl">
            {detail?.partners.map((partner) => (
              <span key={partner}>{partner}</span>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
