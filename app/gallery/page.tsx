import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Gallery } from "@/components/Gallery";
import { InstagramFeed } from "@/components/InstagramFeed";
import { ButtonLink } from "@/components/ButtonLink";
import { InstagramIcon } from "@/components/icons";
import { galleryPhotos } from "@/lib/gallery";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `A portfolio of lip and facial aesthetics work by ${site.practitioner}, ${site.city}.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro
        eyebrow="Portfolio"
        title={
          <>
            The <span className="italic">gallery</span>
          </>
        }
      >
        <p>A selection of Klaudia&rsquo;s work, shared with the permission of her clients. Individual results vary.</p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28" aria-label="Photos">
        {galleryPhotos.length > 0 && <Gallery photos={galleryPhotos} priorityCount={3} />}

        <div className={galleryPhotos.length > 0 ? "mt-16" : ""}>
          <InstagramFeed />
        </div>

        <div className="mt-14 flex justify-center">
          <ButtonLink href={site.instagram.url} variant="outline">
            <InstagramIcon className="size-4" /> More on Instagram
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
