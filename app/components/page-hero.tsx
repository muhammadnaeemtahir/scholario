type PageHeroProps = {
  title: string;
  description: string;
};

// Heading scale comes from the base layer (Newsreader, balanced wrapping,
// display tracking); the hero only sets the measure and the rhythm.
export function PageHero({ title, description }: PageHeroProps) {
  return (
    <section>
      <div className="container-page py-12 lg:py-16">
        <h1 className="max-w-3xl text-4xl font-medium text-ink md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-muted md:mt-5 md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
