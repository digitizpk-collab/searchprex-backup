// app/guides/ecommerce-indexing-playbook.pdf/route.ts
//
// "The 35,000-Product Indexing Playbook" — the download behind the GuideMagnet
// on the ecommerce pages. Built at build time (force-static) with pdf-lib.
//
// Rules for this document, the same as the site's:
//   - Every figure is one already published on the SMK Store and Michigan
//     Sports & Outdoor case studies, with the period it covers, and each is
//     backed by a screenshot embedded here. Nothing is extrapolated.
//   - The method is what was done on those two stores (STORE_FIXES in
//     app/case-studies/details.ts, MSO_RECOVERY_PHASES in RecoveryStory) plus
//     standard, verifiable Search Console practice. No promised outcomes.
//   - The setback is included. MSO lost ground before it recovered.
// Both clients gave permission for their screenshots to appear in this PDF.

import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";
import { PLAYBOOK_EVIDENCE, PLAYBOOK_STEPS } from "@/lib/ecommerce-indexing-playbook";

export const dynamic = "force-static";

const W = 612;
const HGT = 792;
const M = 54;
const INK = rgb(0.04, 0.06, 0.18);
const BODY = rgb(0.36, 0.39, 0.45);
const PURPLE = rgb(0.33, 0.29, 0.72);
const GREEN = rgb(0.1, 0.49, 0.35);
const LINE = rgb(0.85, 0.87, 0.91);

const REPLACE: Record<string, string> = { "→": "->", "≈": "~", "×": "x", " ": " ", " ": " " };

function clean(font: PDFFont, s: string): string {
  let out = "";
  for (const ch of s) {
    const c = REPLACE[ch] ?? ch;
    try {
      font.widthOfTextAtSize(c, 10);
      out += c;
    } catch {
      // not encodable in WinAnsi
    }
  }
  return out;
}

function wrap(font: PDFFont, text: string, size: number, width: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = w;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// ── Content shared with the HTML companion ────────────────────────────────

// ── Build ──────────────────────────────────────────────────────────────────

export async function GET() {
  const doc = await PDFDocument.create();
  doc.setTitle("The 35,000-Product Indexing Playbook");
  doc.setAuthor("Mubashar Sharif, SearchPrex");
  doc.setSubject("How two WooCommerce stores got their catalogues back into Google");
  doc.setCreator("searchprex.com");

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page: PDFPage = doc.addPage([W, HGT]);
  let y = HGT - M;
  const newPage = () => {
    page = doc.addPage([W, HGT]);
    y = HGT - M;
  };
  const ensure = (h: number) => {
    if (y - h < M + 30) newPage();
  };
  const text = (s: string, o: { font?: PDFFont; size?: number; color?: ReturnType<typeof rgb>; x?: number; gap?: number } = {}) => {
    const font = o.font ?? regular;
    const size = o.size ?? 10;
    const x = o.x ?? M;
    for (const l of wrap(font, clean(font, s), size, W - M - x)) {
      ensure(size + 4);
      page.drawText(l, { x, y: y - size, size, font, color: o.color ?? INK });
      y -= size + (o.gap ?? 4);
    }
  };
  // maxH keeps every screenshot of an evidence block on the same page as its text.
  const image = async (file: string, caption: string, maxW: number, maxH: number, x = M) => {
    const bytes = await readFile(path.join(process.cwd(), "public", file));
    const img: PDFImage = await doc.embedPng(bytes);
    const scale = Math.min(maxW / img.width, maxH / img.height, 1);
    const w = img.width * scale;
    const h = img.height * scale;
    ensure(h + 26);
    page.drawRectangle({ x: x - 1, y: y - h - 1, width: w + 2, height: h + 2, borderColor: LINE, borderWidth: 1 });
    page.drawImage(img, { x, y: y - h, width: w, height: h });
    y -= h + 6;
    page.drawText(clean(bold, caption), { x, y: y - 8, size: 8, font: bold, color: BODY });
    y -= 20;
  };

  // Cover
  text("SEARCHPREX · FREE GUIDE", { font: bold, size: 9, color: PURPLE });
  y -= 6;
  text("The 35,000-Product Indexing Playbook", { font: bold, size: 26, gap: 6 });
  y -= 2;
  text("How two WooCommerce stores got their catalogues back into Google — the steps in order, with the Search Console and dashboard screenshots.", { size: 12, color: BODY, gap: 5 });
  y -= 14;
  text("What happened on the two stores", { font: bold, size: 12 });
  y -= 2;
  for (const line of [
    "SMK Store: monthly net sales $5,832 -> $19,100, April to June 2026 (+227%).",
    "Michigan Sports & Outdoor: ~3,000 -> 11,549 indexed pages, 18 May to 25 July 2026, after a de-indexing setback.",
    "Every figure is on a screenshot at the back of this guide, with its date.",
  ]) {
    text(`•  ${line}`, { size: 10, color: BODY, x: M + 6 });
  }
  y -= 12;
  text("Who this is for", { font: bold, size: 12 });
  text("Store owners and SEOs with thousands of products where Search Console shows large numbers of pages “Discovered” or “Crawled – currently not indexed”. Shopify stores face the same problems; where the steps say WooCommerce, the fix is made in the theme and apps instead.", { size: 10, color: BODY, gap: 5 });
  y -= 12;
  text("What it is not", { font: bold, size: 12 });
  text("A promise. These are two stores' results, reported with their periods; yours depend on your catalogue, your competition and how deep the problems go.", { size: 10, color: BODY, gap: 5 });
  y -= 16;
  text("— Mubashar Sharif, founder, SearchPrex", { font: bold, size: 10, color: INK });

  // Steps
  newPage();
  text("THE STEPS, IN ORDER", { font: bold, size: 9, color: PURPLE });
  y -= 4;
  PLAYBOOK_STEPS.forEach((s, i) => {
    ensure(70);
    y -= 6;
    text(`${i + 1}. ${s.title}`, { font: bold, size: 14, gap: 5 });
    text(s.why, { size: 10, color: BODY, gap: 4 });
    y -= 2;
    for (const d of s.do) text(`•  ${d}`, { size: 10, x: M + 8, gap: 4 });
    y -= 8;
  });

  // Evidence
  for (const block of PLAYBOOK_EVIDENCE) {
    newPage();
    text("THE EVIDENCE", { font: bold, size: 9, color: GREEN });
    y -= 2;
    text(block.heading, { font: bold, size: 15, gap: 5 });
    text(block.text, { size: 10, color: BODY, gap: 5 });
    y -= 10;
    const maxH = block.shots.length > 2 ? 140 : 245;
    for (const s of block.shots) await image(s.file, s.caption, W - M * 2, maxH);
  }

  // Close
  ensure(90);
  y -= 6;
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.5, color: LINE });
  y -= 16;
  text("Want these steps run on your store?", { font: bold, size: 13 });
  text("Send your store to searchprex.com/free-audit. I will check indexing, product copy and speed against the stores above you, and send back what to fix first — free, within 24 hours. — Mubashar Sharif", { size: 10, color: BODY, gap: 5 });

  const pages = doc.getPages();
  pages.forEach((pg, i) => {
    pg.drawText("searchprex.com · The 35,000-Product Indexing Playbook", { x: M, y: 30, size: 8, font: regular, color: BODY });
    const label = `${i + 1} / ${pages.length}`;
    pg.drawText(label, { x: W - M - regular.widthOfTextAtSize(label, 8), y: 30, size: 8, font: regular, color: BODY });
  });

  const bytes = await doc.save();
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="ecommerce-indexing-playbook.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
