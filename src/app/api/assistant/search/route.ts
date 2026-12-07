import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export interface AssistantSearchResult {
  id: string;
  type: "Service" | "Product" | "Portfolio";
  title: string;
  description: string;
  meta: string | null;
  href: string;
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "any",
  "are",
  "batao",
  "bataiye",
  "build",
  "can",
  "chahiye",
  "dikhao",
  "dikhaiye",
  "do",
  "for",
  "hai",
  "hain",
  "how",
  "i",
  "in",
  "is",
  "ka",
  "ke",
  "ki",
  "ko",
  "kya",
  "me",
  "mein",
  "mujhe",
  "need",
  "of",
  "on",
  "or",
  "please",
  "price",
  "pricing",
  "search",
  "show",
  "tell",
  "the",
  "to",
  "want",
  "what",
  "with",
  "you",
  "your",
]);

function extractKeywords(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 2 && !STOP_WORDS.has(word));
}

function scoreItem(
  item: AssistantSearchResult,
  rawQuery: string,
  keywords: string[]
): number {
  const title = item.title.toLowerCase();
  const desc = item.description.toLowerCase();
  const type = item.type.toLowerCase();
  const full = rawQuery.toLowerCase();

  let score = 0;

  if (full && title.includes(full)) score += 10;
  if (full && desc.includes(full)) score += 5;

  for (const kw of keywords) {
    if (title.includes(kw)) score += 5;
    if (desc.includes(kw)) score += 2;
    if (type.includes(kw)) score += 2;
  }

  return score;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get("q") ?? "").trim().slice(0, 120);
    const category = (searchParams.get("category") ?? "all").toLowerCase();

    const supabase = await createClient();

    const [servicesRes, productsRes, samplesRes] = await Promise.all([
      category === "all" || category === "services"
        ? supabase
            .from("services")
            .select("id, slug, title, short_desc, starting_price")
            .limit(40)
        : Promise.resolve({ data: [], error: null }),
      category === "all" || category === "products"
        ? supabase
            .from("public_products")
            .select("id, slug, title, short_desc, is_free, sale_price, price")
            .limit(40)
        : Promise.resolve({ data: [], error: null }),
      category === "all" || category === "portfolio"
        ? supabase
            .from("samples")
            .select("id, slug, title, description")
            .limit(40)
        : Promise.resolve({ data: [], error: null }),
    ]);

    const allItems: AssistantSearchResult[] = [];

    if (!servicesRes.error && Array.isArray(servicesRes.data)) {
      for (const s of servicesRes.data) {
        allItems.push({
          id: `service-${s.id}`,
          type: "Service",
          title: s.title,
          description: s.short_desc ?? "Custom agency service",
          meta:
            typeof s.starting_price === "number"
              ? `From ₹${s.starting_price.toLocaleString("en-IN")}`
              : "Custom Quote",
          href: `/services/${s.slug}`,
        });
      }
    }

    if (!productsRes.error && Array.isArray(productsRes.data)) {
      for (const p of productsRes.data) {
        const finalPrice = p.is_free ? 0 : (p.sale_price ?? p.price);
        allItems.push({
          id: `product-${p.id}`,
          type: "Product",
          title: p.title,
          description: p.short_desc ?? "Digital product",
          meta: p.is_free
            ? "Free"
            : typeof finalPrice === "number"
              ? `₹${finalPrice.toLocaleString("en-IN")}`
              : "Digital Store",
          href: `/store/${p.slug}`,
        });
      }
    }

    if (!samplesRes.error && Array.isArray(samplesRes.data)) {
      for (const sm of samplesRes.data) {
        allItems.push({
          id: `sample-${sm.id}`,
          type: "Portfolio",
          title: sm.title,
          description: sm.description ?? "Completed client project",
          meta: "Case Study",
          href: `/portfolio/${sm.slug}`,
        });
      }
    }

    if (!q) {
      return NextResponse.json({ results: allItems.slice(0, 6) });
    }

    const keywords = extractKeywords(q);
    const ranked = allItems
      .map((item) => ({ item, score: scoreItem(item, q, keywords) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((entry) => entry.item);

    return NextResponse.json({ results: ranked });
  } catch {
    return NextResponse.json({ results: [] }, { status: 200 });
  }
}