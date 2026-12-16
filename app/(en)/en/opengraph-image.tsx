import { OG_ALT, OG_CONTENT_TYPE, OG_SIZE, renderOpengraphImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOpengraphImage("en");
}
