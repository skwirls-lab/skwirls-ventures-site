import { redirect } from "next/navigation";

export default function WikiRootRedirect() {
  redirect("/archives");
}
