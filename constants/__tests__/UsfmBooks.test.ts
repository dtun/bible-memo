import {
  bookNameToUsfm,
  usfmToBookName,
  getChapterId,
  getVerseId,
} from "../UsfmBooks";
import { oTBooks, nTBooks } from "../Books";

describe("bookNameToUsfm", () => {
  it("maps all 39 Old Testament books", () => {
    let otNames = Object.values(oTBooks);
    for (let name of otNames) {
      expect(bookNameToUsfm[name]).toBeDefined();
      expect(typeof bookNameToUsfm[name]).toBe("string");
      expect(bookNameToUsfm[name].length).toBeGreaterThanOrEqual(2);
    }
  });

  it("maps all 27 New Testament books", () => {
    let ntNames = Object.values(nTBooks);
    for (let name of ntNames) {
      expect(bookNameToUsfm[name]).toBeDefined();
      expect(typeof bookNameToUsfm[name]).toBe("string");
      expect(bookNameToUsfm[name].length).toBeGreaterThanOrEqual(2);
    }
  });

  it("maps exactly 66 books", () => {
    expect(Object.keys(bookNameToUsfm)).toHaveLength(66);
  });

  it("maps specific known books correctly", () => {
    expect(bookNameToUsfm["genesis"]).toBe("GEN");
    expect(bookNameToUsfm["exodus"]).toBe("EXO");
    expect(bookNameToUsfm["psalms"]).toBe("PSA");
    expect(bookNameToUsfm["revelation"]).toBe("REV");
  });

  it("maps numbered OT books correctly", () => {
    expect(bookNameToUsfm["1 samuel"]).toBe("1SA");
    expect(bookNameToUsfm["2 samuel"]).toBe("2SA");
    expect(bookNameToUsfm["1 kings"]).toBe("1KI");
    expect(bookNameToUsfm["2 kings"]).toBe("2KI");
    expect(bookNameToUsfm["1 chronicles"]).toBe("1CH");
    expect(bookNameToUsfm["2 chronicles"]).toBe("2CH");
  });

  it("maps numbered NT books correctly (including suffix-style names)", () => {
    expect(bookNameToUsfm["1 corinthians"]).toBe("1CO");
    expect(bookNameToUsfm["2 corinthians"]).toBe("2CO");
    expect(bookNameToUsfm["1 thessalonians"]).toBe("1TH");
    expect(bookNameToUsfm["2 thessalonians"]).toBe("2TH");
    expect(bookNameToUsfm["timothy 1"]).toBe("1TI");
    expect(bookNameToUsfm["timothy 2"]).toBe("2TI");
    expect(bookNameToUsfm["1 peter"]).toBe("1PE");
    expect(bookNameToUsfm["2 peter"]).toBe("2PE");
    expect(bookNameToUsfm["john 1"]).toBe("1JN");
    expect(bookNameToUsfm["john 2"]).toBe("2JN");
    expect(bookNameToUsfm["john 3"]).toBe("3JN");
  });
});

describe("usfmToBookName", () => {
  it("round-trips all book names", () => {
    for (let [name, code] of Object.entries(bookNameToUsfm)) {
      expect(usfmToBookName[code]).toBe(name);
    }
  });

  it("maps exactly 66 API IDs", () => {
    expect(Object.keys(usfmToBookName)).toHaveLength(66);
  });
});

describe("getChapterId", () => {
  it("builds chapter ID from book name and chapter number", () => {
    expect(getChapterId("genesis", 1)).toBe("GEN.1");
    expect(getChapterId("psalms", 119)).toBe("PSA.119");
    expect(getChapterId("revelation", 22)).toBe("REV.22");
  });

  it("handles numbered books", () => {
    expect(getChapterId("1 samuel", 3)).toBe("1SA.3");
    expect(getChapterId("timothy 1", 2)).toBe("1TI.2");
  });
});

describe("getVerseId", () => {
  it("builds verse ID from book name, chapter, and verse", () => {
    expect(getVerseId("genesis", 1, 1)).toBe("GEN.1.1");
    expect(getVerseId("john", 3, 16)).toBe("JHN.3.16");
    expect(getVerseId("revelation", 22, 21)).toBe("REV.22.21");
  });

  it("handles numbered books", () => {
    expect(getVerseId("1 samuel", 3, 10)).toBe("1SA.3.10");
    expect(getVerseId("timothy 1", 2, 5)).toBe("1TI.2.5");
  });
});
