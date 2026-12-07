import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Slideshow } from "@/components/Slideshow";
import { portraitItems } from "@/lib/portraits";

export const Route = createFileRoute("/project/$id")({
  loader: ({ params }) => {
    const item = portraitItems.find((i) => i.id === params.id && i.project);
    if (!item || !item.project) throw notFound();
    return { item, project: item.project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.item.title} — jarvisgötz.co` },
          { name: "description", content: loaderData.project.description || loaderData.item.caption },
          { property: "og:title", content: `${loaderData.item.title} — jarvisgötz.co` },
          { property: "og:description", content: loaderData.project.description || loaderData.item.caption },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "project — jarvisgötz.co" }, { name: "robots", content: "noindex" }],
  }),
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
});

function ProjectPage() {
  const { item, project } = Route.useLoaderData();
  return (
    <main className="min-h-screen px-6 md:px-12 pt-10 md:pt-14 pb-24">
      <Link to="/" className="label-uppercase text-muted-foreground hover:text-foreground transition-colors">
        &larr; back
      </Link>

      <header className="mx-auto max-w-3xl text-center mt-16 md:mt-24">
        <h1 className="heading-display text-foreground">{item.title}</h1>
        <p className="label-uppercase mt-4">{item.caption}</p>
        {project.description && (
          <p className="mt-10 text-muted-foreground leading-relaxed">{project.description}</p>
        )}
      </header>

      {project.slideshow ? (
        <figure className="mx-auto w-full max-w-[min(46rem,52vh)] mt-12 md:mt-16">
          <Slideshow
            images={project.gallery.map((image) => image.src)}
            alt={`${item.title} — work in progress`}
            className="w-full aspect-[2/3]"
            imageClassName="object-contain"
            interval={4500}
            loading="eager"
            width={1280}
            height={1920}
          />
          <figcaption className="label-uppercase mt-4 text-center">work in progress</figcaption>
        </figure>
      ) : (
        <div className="mx-auto max-w-5xl mt-16 md:mt-24 space-y-16 md:space-y-24">
          {project.gallery.map((g, i) => (
            <figure key={g.src + i}>
              <img src={g.src} alt={`${item.title} — ${g.caption}`} loading={i === 0 ? "eager" : "lazy"} className="w-full h-auto" />
              <figcaption className="label-uppercase mt-4 text-center">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </main>
  );
}

function ProjectNotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="heading-display text-foreground">not found</h1>
      <Link to="/" className="label-uppercase text-muted-foreground hover:text-foreground transition-colors">
        &larr; back home
      </Link>
    </div>
  );
}
