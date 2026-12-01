import { describe, expect, test } from "bun:test";

import { LANDING } from "@/data/landing";

describe("Visi Misi dan kutipan Alkitab", () => {
  test("labels Visi Misi as sample content", () => {
    expect(LANDING.visionMission.badge).toBe("Konten contoh");
    expect(LANDING.visionMission.note).toContain("Contoh");
    expect(LANDING.visionMission.mission).toHaveLength(3);
  });

  test("uses Kolose 3:23 in Tentang", () => {
    expect(LANDING.about.pullQuoteReference).toBe("Kolose 3:23");
    expect(LANDING.about.pullQuote).toBe(
      "Apa pun juga yang kamu perbuat, perbuatlah dengan segenap hatimu seperti untuk Tuhan dan bukan untuk manusia.",
    );
  });

  test("uses 1 Timotius 4:12 with Catholic Bible attribution", () => {
    expect(LANDING.quote.reference).toBe("1 Timotius 4:12");
    expect(LANDING.quote.text).toBe(
      "Jangan seorangpun menganggap engkau rendah karena engkau muda. Jadilah teladan bagi orang-orang percaya, dalam perkataanmu, dalam tingkah lakumu, dalam kasihmu, dalam kesetiaanmu dan dalam kesucianmu.",
    );
    expect(LANDING.quote.attribution).toBe(
      "Alkitab Deuterokanonika (TB), © Lembaga Alkitab Indonesia",
    );
  });
});

describe("Santo Yohanes Berchmans", () => {
  test("has the verified timeline", () => {
    expect(LANDING.saint.title).toBe("Santo Yohanes Berchmans");
    expect(LANDING.saint.timeline.map((item) => item.year)).toEqual([
      "1599",
      "1616",
      "1621",
      "1865",
      "1888",
    ]);
    expect(
      LANDING.saint.timeline.find((item) => item.year === "1865")?.body,
    ).toBe("Oleh Paus Pius IX.");
    expect(LANDING.saint.feast).toBe("Pesta 26 November");
  });

  test("credits the public-domain portrait", () => {
    expect(LANDING.saint.source).toContain("Rijksmuseum");
    expect(LANDING.saint.source).toContain("CC0");
  });
});
