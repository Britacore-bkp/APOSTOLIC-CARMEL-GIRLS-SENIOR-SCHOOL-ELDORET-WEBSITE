import { cleanup, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PublishedDocuments } from "@/components/PublishedDocuments";
import { DOCUMENT_CATEGORIES } from "@/lib/publishedDocuments";

const { from, select, eq, order } = vi.hoisted(() => ({ from: vi.fn(), select: vi.fn(), eq: vi.fn(), order: vi.fn() }));
vi.mock("@/lib/supabaseClient", () => ({ supabase: { from } }));
const show = (category = DOCUMENT_CATEGORIES.teaching) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, retryDelay: 0 } } });
  render(<QueryClientProvider client={client}><PublishedDocuments category={category} title="Vacancy notices" emptyText="No notices published." /></QueryClientProvider>);
};

describe("published school documents", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    const query = { select, eq, order };
    from.mockReturnValue(query); select.mockReturnValue(query); eq.mockReturnValue(query);
  });
  afterEach(cleanup);

  it("reads only the selected published category and links its real documents", async () => {
    order.mockResolvedValue({ data: [{ id: "notice", name: "Teaching vacancy details", file_url: "https://school.example/notice.pdf" }], error: null });
    show();
    expect(await screen.findByRole("link", { name: /Teaching vacancy details/ })).toHaveAttribute("href", "https://school.example/notice.pdf");
    expect(from).toHaveBeenCalledWith("downloads");
    expect(eq).toHaveBeenCalledWith("published", true);
    expect(eq).toHaveBeenCalledWith("category", "Teaching Vacancies");
  });

  it("does not render missing files or executable links", async () => {
    order.mockResolvedValue({ data: [{ id: "empty", name: "Missing file", file_url: null }, { id: "bad", name: "Bad file", file_url: "javascript:alert(1)" }], error: null });
    show();
    expect(await screen.findByText("No notices published.")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("provides a school contact on request failure rather than claiming no vacancies", async () => {
    order.mockResolvedValue({ data: null, error: { message: "Unavailable" } });
    show();
    expect(await screen.findByText(/Documents could not be loaded/)).toBeInTheDocument();
    expect(screen.queryByText("No notices published.")).not.toBeInTheDocument();
  });

  it("loads the co-curricular calendar through the same existing backend", async () => {
    order.mockResolvedValue({ data: [], error: null });
    show(DOCUMENT_CATEGORIES.calendar);
    await screen.findByText("No notices published.");
    expect(eq).toHaveBeenCalledWith("category", "Co-curricular Calendar");
  });
});
