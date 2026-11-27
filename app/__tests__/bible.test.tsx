import { render, screen, fireEvent, waitFor } from "@/test-utils";
import { mockChapterEndpoint } from "@/mocks/chapter";
import BibleScreen from "../bible";

let mockParams = { book: "genesis", chapter: "1" };

let mockSetOptions = jest.fn();

jest.mock("expo-router", () => ({
  useLocalSearchParams: () => mockParams,
  useNavigation: () => ({ setOptions: mockSetOptions }),
  useRouter: () => ({ setParams: jest.fn() }),
  Link: ({ children }: any) => children,
}));

function setupMockApi() {
  mockChapterEndpoint(
    "     [1] In the beginning God created the heaven and the earth.",
    1
  );
}

describe("BibleScreen", () => {
  beforeEach(() => {
    jest.useRealTimers();
    setupMockApi();
  });

  afterEach(() => {
    jest.useFakeTimers();
  });

  it("shows verse text directly without a toggle", async () => {
    render(<BibleScreen />);

    await waitFor(() => {
      expect(
        screen.getByText(
          "In the beginning God created the heaven and the earth."
        )
      ).toBeTruthy();
    });

    // No grid/text toggle should exist
    expect(screen.queryByText("Grid")).toBeNull();
    expect(screen.queryByText("Text")).toBeNull();
  });

  it("sets header with progress stats", () => {
    render(<BibleScreen />);

    expect(mockSetOptions).toHaveBeenCalledWith(
      expect.objectContaining({ headerTitle: expect.any(Function) })
    );
  });

  it("shows Mark All Read and Clear All buttons", () => {
    render(<BibleScreen />);

    expect(screen.getByText("Mark All Read")).toBeTruthy();
    expect(screen.getByText("Clear All")).toBeTruthy();
  });

  it("shows Previous and Next navigation", () => {
    render(<BibleScreen />);

    expect(screen.getByText("Previous")).toBeTruthy();
    expect(screen.getByText("Next")).toBeTruthy();
  });
});
