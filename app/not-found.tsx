import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-28 text-center sm:py-40">
      <p className="eyebrow">404</p>
      <h1 className="mt-5 font-display text-5xl sm:text-6xl">
        This page <span className="italic">isn&rsquo;t here.</span>
      </h1>
      <p className="mt-6 text-muted">The page may have moved. Head back to the homepage to continue.</p>
      <ButtonLink href="/" className="mt-10">
        Back to home
      </ButtonLink>
    </section>
  );
}
