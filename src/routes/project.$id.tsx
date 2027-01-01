import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { GalleryBackLink } from "@/components/GalleryBackLink";
import { Slideshow } from "@/components/Slideshow";
import { findPortrait } from "@/lib/portraits";

export const Route = createFileRoute("/project/$id")({
  loader: ({ params }) => {
    const item = findPortrait(params.id);
    if (!item || !item.project) throw notFound();
    if (params.id !== item.slug) {
      throw redirect({ to: "/project/$id", params: { id: item.slug }, statusCode: 301 });
    }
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
      <GalleryBackLink className="label-uppercase text-muted-foreground hover:text-foreground transition-colors" />

      <header className="mx-auto max-w-3xl text-center mt-16 md:mt-24">
        <h1 className="heading-display text-foreground">{item.title}</h1>
        <p className="label-uppercase mt-4">{item.caption}</p>
        {project.description && (
          <p className="mt-10 text-muted-foreground leading-relaxed">{project.description}</p>
        )}
      </header>

      {project.miniGallery && (
        <>
          {project.miniGalleryNote && (
            <p className="mx-auto max-w-2xl mt-12 md:mt-16 text-muted-foreground leading-relaxed text-justify hyphens-auto">
              {project.miniGalleryNote}
            </p>
          )}
          {project.miniGalleryLayout === "flow" ? (
            <div className={`mx-auto max-w-4xl ${project.miniGallery.length === 2 || project.miniGalleryColumns === 2 ? "lg:max-w-[608px]" : ""} ${project.miniGalleryNote ? "mt-8 md:mt-10" : "mt-12 md:mt-16"}`}>
              {(project.miniGallery.length === 2 || project.miniGalleryColumns === 2 ? [2] : [2, 3]).map((count) => (
                <div key={count} className={`${project.miniGalleryColumns === 2 ? "grid grid-cols-2" : project.miniGallery?.length === 2 ? "flex" : count === 2 ? "flex lg:hidden" : "hidden lg:flex"} gap-6 md:gap-8`}>
                  {Array.from({ length: project.miniGalleryColumns === 2 ? 1 : count }, (_, column) => (
                    <div key={column} className={project.miniGalleryColumns === 2 ? "contents" : "min-w-0 flex-1 space-y-6 md:space-y-8"}>
                      {project.miniGallery
                        ?.filter((_, index) => project.miniGalleryColumns === 2 || index % count === column)
                        .map((photo) => (
                          <figure key={photo.src}>
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="eager"
                            className={photo.width === photo.height ? "block w-full aspect-square object-cover" : "block w-full h-auto"}
                          />
                          {photo.caption && (
                            <figcaption className="mt-4 text-muted-foreground leading-relaxed">
                              {photo.caption}
                            </figcaption>
                          )}
                          </figure>
                        ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ) : (
          <div
            className={`mx-auto max-w-2xl grid ${
              (project.miniGalleryColumns ?? (project.miniGallery.length === 2 ? 2 : 3)) === 2
                ? "grid-cols-2"
                : "grid-cols-3"
            } gap-3 md:gap-5 items-start ${
              project.miniGalleryNote ? "mt-8 md:mt-10" : "mt-12 md:mt-16"
            }`}
          >
          {project.miniGallery.map((photo) => (
            <figure key={photo.src}>
              {photo.video ? (
                <video
                  src={photo.video}
                  poster={photo.src}
                  aria-label={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="block w-full aspect-square object-cover"
                />
              ) : (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="eager"
                  className="block w-full aspect-square object-cover"
                />
              )}
              {photo.caption && (
                <figcaption className="mt-4 text-muted-foreground leading-relaxed">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          ))}
          </div>
          )}
        </>
      )}

      {project.layout === "mosaic" ? (
        <div className="mx-auto max-w-6xl mt-16 md:mt-24 grid gap-6 md:grid-cols-2 md:gap-8">
          {project.gallery.map((g, i) => (
            <figure key={g.src} className={i >= 2 ? "md:col-span-2" : undefined}>
              <img
                src={g.src}
                alt={g.caption ? `${item.title} — ${g.caption}` : item.title}
                loading={i === 0 ? "eager" : "lazy"}
                className="block w-full h-auto"
              />
              {g.caption && (
                <figcaption className="label-uppercase mt-4 text-center">{g.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      ) : project.slideshow ? (
        <figure className={`mx-auto w-full mt-12 md:mt-16 ${project.maxWidth ? "max-w-5xl" : "max-w-3xl"}`}>
          <div className="mx-auto" style={project.maxWidth ? { maxWidth: `${project.maxWidth}%` } : undefined}>
          <Slideshow
            images={project.gallery.map((image) => image.src)}
            alt={item.title}
            pausable={item.slug === "thirsty"}
            className={`w-full ${item.aspect === "square" ? "aspect-square" : "aspect-[2/3]"}`}
            imageClassName="object-contain"
            interval={4500}
            fadeDuration={2000}
            loading="eager"
            width={item.aspect === "square" ? 1920 : 1280}
            height={1920}
          />
          </div>
        </figure>
      ) : (
        <div className="mx-auto max-w-5xl mt-16 md:mt-24 space-y-16 md:space-y-24">
          {project.gallery.map((g, i) => (
            <figure key={g.src + i}>
              <img
                src={g.src}
                alt={`${item.title} — ${g.caption}`}
                loading={i === 0 ? "eager" : "lazy"}
                className="mx-auto block w-full h-auto"
                style={project.maxWidth ? { maxWidth: `${project.maxWidth}%` } : undefined}
              />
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
