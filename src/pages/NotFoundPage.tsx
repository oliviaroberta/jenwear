import { businessContent } from "@/business";
import { PrimaryButton, SecondaryButton } from "@/components/common/Buttons";

export function NotFoundPage() {
  const page = businessContent.pages.notFound;

  return (
    <section className="container-page flex min-h-[60dvh] items-center py-20">
      <div className="mx-auto max-w-lg text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-4xl leading-tight text-foreground sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          {page.description}
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <PrimaryButton to="/">Back to home</PrimaryButton>
          <SecondaryButton to="/contact">Contact us</SecondaryButton>
        </div>
      </div>
    </section>
  );
}
