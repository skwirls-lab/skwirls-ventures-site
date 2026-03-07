import { redirect } from "next/navigation";

export default function WikiRedirect({ params }: { params: { slug: string[] } }) {
  redirect(`/archives/${params.slug.join("/")}`);
}
