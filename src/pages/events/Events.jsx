import React, { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import Seo from "@/components/seo/Seo";
import Loading from "@/components/loading/Loading";
import PageHero from "@/components/ui/PageHero";
import EventAgendaRow from "@/components/events/EventAgendaRow";
import GrowTogetherBanner from "@/components/shared/GrowTogetherBanner";
import { EmptyState, ErrorState } from "@/components/ui/StatusMessage";
import { getEvents } from "@/services/cms/events";
import { useHomepageSection } from "@/hooks/useHomepageSection";
import { useLocale } from "@/context/LocaleContext";
import { useSiteData } from "@/context/SiteDataContext";
import { resolvePageHero } from "@/lib/pageHero";
import { warnMissingMedia } from "@/lib/image";
import { eventDayKey } from "@/lib/time";
import { resolveCompanySocial } from "@/utils/social";
import { t } from "@/lib/i18n";
import { UI } from "@/data/uiCopy";

function sortUpcoming(list) {
  return [...list].sort((a, b) => {
    const byDate = eventDayKey(a.date).localeCompare(eventDayKey(b.date));
    return byDate !== 0 ? byDate : (a.createdAt || 0) - (b.createdAt || 0);
  });
}

function sortPast(list) {
  return [...list].sort((a, b) => {
    const byDate = eventDayKey(b.date).localeCompare(eventDayKey(a.date));
    return byDate !== 0 ? byDate : (b.createdAt || 0) - (a.createdAt || 0);
  });
}

export default function Events() {
  const { locale } = useLocale();
  const { contact } = useSiteData();
  const sectionQuery = useHomepageSection("events");

  const eventsQuery = useQuery({
    queryKey: ["cms", "events"],
    queryFn: getEvents,
    staleTime: 1000 * 60 * 2,
  });

  const events = useMemo(() => eventsQuery.data || [], [eventsQuery.data]);

  const upcomingItems = useMemo(
    () => sortUpcoming(events.filter((item) => item.status === "upcoming")),
    [events],
  );
  const pastItems = useMemo(
    () => sortPast(events.filter((item) => item.status === "ended")),
    [events],
  );

  const eventCovers = events.map((item) => item.imageUrl).filter(Boolean);
  const hero = resolvePageHero({
    section: sectionQuery.data,
    contact,
    locale,
    fallbackTitle: t(UI.nav.events, locale),
    fallbackSubtitle: t(UI.eventsIntro, locale),
    fallbackImage: eventCovers[0] || "",
    imageCandidates: eventCovers,
    videoCandidates: events.map((item) => item.videoUrl),
  });

  const facebook = resolveCompanySocial(contact?.social).find(
    (item) => item.id === "facebook",
  );

  const heroImage = hero.imageUrl || "";
  const heroVideo = hero.videoUrl;
  const heroVideos = hero.videoUrls;
  useEffect(() => {
    warnMissingMedia("homepage/events.imageUrl", sectionQuery.data?.imageUrl);
  }, [sectionQuery.data?.imageUrl]);
  const pending = eventsQuery.isPending || sectionQuery.isPending;
  const error = eventsQuery.isError;

  return (
    <>
      <Seo title={hero.title} description={hero.subtitle} path="/events" />
      {pending ? <Loading /> : null}
      {!pending && error ? (
        <ErrorState
          onRetry={() => {
            eventsQuery.refetch();
            sectionQuery.refetch();
          }}
        />
      ) : null}
      {!pending && !error ? (
        <main className="min-h-screen bg-transparent text-white">
          <PageHero
            title={hero.title}
            description={hero.subtitle}
            imageUrl={heroImage}
            videoUrl={heroVideo}
            videoUrls={heroVideos}
            sideImages={eventCovers.filter((src) => src !== heroImage)}
            size="mid"
            crumbs={[
              { label: t(UI.nav.home, locale), to: "/" },
              { label: t(UI.nav.events, locale) },
            ]}
          />

          <section className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 md:py-14">
            {events.length === 0 ? (
              <EmptyState message={t(UI.noEvents, locale)} />
            ) : (
              <>
                <div className="space-y-8">
                  {upcomingItems.map((item) => (
                    <EventAgendaRow key={item.id} item={item} />
                  ))}
                </div>

                <div className="pt-4">
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <h3 className="font-display text-[22px] font-semibold text-white">
                      {t(UI.pastEventsLabel, locale)}
                    </h3>
                  </div>
                  {pastItems.length > 0 ? (
                    <div className="space-y-8">
                      {pastItems.map((item) => (
                        <EventAgendaRow key={item.id} item={item} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-start justify-between gap-4 bg-[#1B1931] p-6 md:flex-row md:items-center">
                      <p className="text-[15px] text-white/60">
                        {t(UI.noPastEvents, locale)}
                      </p>
                      {facebook?.url ? (
                        <a
                          href={facebook.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-[#292740] px-4 py-2 text-sm font-semibold text-brand-lime transition-colors hover:bg-[#34324C]"
                        >
                          {t(UI.followFacebook, locale)}
                          <span aria-hidden="true">←</span>
                        </a>
                      ) : null}
                    </div>
                  )}
                </div>
              </>
            )}
          </section>

          <GrowTogetherBanner />
        </main>
      ) : null}
    </>
  );
}
