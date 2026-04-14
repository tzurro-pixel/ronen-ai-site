import Link from "next/link";
import content from "@/data/content";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold text-[#102a3a]">{content.projects.notFoundTitle}</h1>
      <p className="mt-3 text-[#4f6677]">{content.projects.notFoundText}</p>
      <Link
        href="/#projects"
        className="mt-6 inline-flex rounded-full bg-[#3AAFA9] px-6 py-3 font-semibold text-white hover:bg-[#2f9792]"
      >
        {content.projects.backToProjects}
      </Link>
    </main>
  );
}
