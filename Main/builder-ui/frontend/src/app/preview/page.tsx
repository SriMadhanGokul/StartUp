import type { Metadata } from "next";
import { PreviewMode } from "@/editor/PreviewMode";

export const metadata: Metadata = { title: "Preview · Lumora" };

export default function PreviewPage() {
  return <PreviewMode />;
}
