import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BrandProServ | Marketing Agency in Chennai for SEO, Hoardings & Digital Ads" },
      { name: "description", content: "BrandProServ is a Chennai marketing agency for SEO, hoarding advertising, autofleet campaigns, social media, paid ads, content creation, and brand growth." },
      { property: "og:title", content: "BrandProServ | Marketing Agency in Chennai" },
      { property: "og:description", content: "SEO, hoarding advertising, autofleet campaigns, paid ads, social media, and content creation for Chennai brands." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/brand.html"
      title="BrandProServ"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100dvh",
        border: 0,
        margin: 0,
        padding: 0,
        display: "block",
      }}
    />
  );
}
