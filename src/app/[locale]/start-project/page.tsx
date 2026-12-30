import StartProjectForm from "./StartProjectForm";
import { pageMetadata } from "@/content/seo";

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = ({ params }: Props) => pageMetadata(params, "startProject");

export default function StartProjectPage({ params }: Props) {
  return <StartProjectForm params={params} />;
}
