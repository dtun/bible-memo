import { http, HttpResponse } from "msw";
import { server } from "./server";
import { API_BIBLE_BASE_URL } from "@/utils/apiBible";

export let chapterEndpoint = `${API_BIBLE_BASE_URL}/bibles/:bibleId/chapters/:chapterId`;

export function chapterResponse(content: string, verseCount = 2) {
  return {
    data: {
      id: "GEN.1",
      bibleId: "de4e12af7f28f599-02",
      bookId: "GEN",
      number: "1",
      reference: "Genesis 1",
      content,
      verseCount,
    },
    meta: { fums: "", fumsId: "", fumsJsInclude: "", fumsJs: "", fumsNoScript: "" },
  };
}

export function mockChapterEndpoint(content: string, verseCount = 2) {
  server.use(
    http.get(chapterEndpoint, () => HttpResponse.json(chapterResponse(content, verseCount)))
  );
}
