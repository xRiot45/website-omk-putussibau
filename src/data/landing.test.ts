import { describe, expect, test } from "bun:test";

import { LANDING } from "@/data/landing";
import { ORGANIZATION } from "@/data/organization";
import { STOCK_IMAGES } from "@/data/stock-images";

describe("Visi Misi dan kutipan Alkitab", () => {
  test("uses the official vision and mission", () => {
    expect(LANDING.visionMission.vision).toBe(
      "Menjadi komunitas Orang Muda Katolik yang beriman teguh, berkarakter Kristiani, bersatu dalam persaudaraan, serta aktif mengambil bagian dalam kehidupan Gereja dan masyarakat.",
    );
    expect(LANDING.visionMission.mission).toEqual([
      {
        title: "Bertumbuh dalam Iman",
        body: "Mengembangkan kehidupan rohani melalui doa, pendalaman iman, serta keterlibatan aktif dalam kehidupan menggereja.",
      },
      {
        title: "Membangun Persaudaraan",
        body: "Mempererat hubungan antaranggota melalui kebersamaan, komunikasi, dan semangat saling mendukung.",
      },
      {
        title: "Mengembangkan Potensi",
        body: "Menjadi ruang bagi kaum muda untuk mengembangkan bakat, kreativitas, kepemimpinan, dan kemampuan diri.",
      },
      {
        title: "Menghadirkan Pelayanan",
        body: "Mengambil bagian dalam pelayanan Gereja serta kegiatan sosial yang membawa manfaat bagi sesama.",
      },
      {
        title: "Menjadi Terang bagi Sesama",
        body: "Menghidupi nilai kasih, toleransi, kepedulian, dan persaudaraan dalam kehidupan bermasyarakat.",
      },
    ]);
    expect(JSON.stringify(LANDING).toLowerCase()).not.toContain("contoh");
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

  test("places the portrait source under the image", () => {
    expect(LANDING.saint.imageSource).toEqual({
      label: "Rijksmuseum, CC0",
      href: STOCK_IMAGES.saintBerchmans.source,
    });
    expect("source" in LANDING.saint).toBe(false);
  });
});

describe("Cara bergabung", () => {
  test("lists the three membership requirements", () => {
    expect(LANDING.join.title).toBe("Cara Bergabung ke OMK Putussibau");
    expect(LANDING.join.requirementsLabel).toBe("Persyaratan");
    expect(LANDING.join.requirements).toEqual([
      {
        label: "Umat Katolik",
        body: "Sudah dibaptis atau diterima dalam Gereja Katolik.",
      },
      {
        label: "Status",
        body: "Belum menikah (lajang).",
      },
      {
        label: "Keterlibatan",
        body: "Bersedia mengikuti kegiatan pembinaan, pelayanan, dan kebersamaan di lingkungan, stasi, atau paroki.",
      },
    ]);
  });

  test("lists two alternative ways and the Instagram action", () => {
    expect(LANDING.join.stepsLabel).toBe("Cara bergabung");
    expect(LANDING.join.steps).toEqual([
      {
        title: "Hubungi pengurus OMK",
        body: "Lewat akun Instagram resmi OMK Putussibau.",
      },
      {
        title: "Datang ke pastoran",
        body: "Paroki Hati Santa Maria Perawan Tak Bernoda Putussibau, setiap selesai Misa Sabtu sore.",
      },
    ]);
    expect(LANDING.join.action).toEqual({
      label: "Hubungi lewat Instagram",
      href: ORGANIZATION.instagram.url,
    });
  });
});
