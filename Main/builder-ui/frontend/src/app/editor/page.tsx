import type { Metadata } from "next";
import { VisualEditor } from "@/editor/VisualEditor";

export const metadata: Metadata = { title: "Editor · Lumora" };

export default function EditorPage() {
  return <VisualEditor />;
}
