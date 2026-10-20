import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Admissions } from "@/components/Admissions";

const { insert, from } = vi.hoisted(() => ({ insert: vi.fn(), from: vi.fn() }));
vi.mock("@/lib/supabaseClient", () => ({ supabase: { from } }));
vi.mock("@/hooks/useReveal", () => ({ useReveal: () => ({ current: null }) }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

const fill = () => {
  fireEvent.change(screen.getByLabelText(/Student Name/), { target: { value: " Test Student " } });
  fireEvent.change(screen.getByLabelText(/Parent \/ Guardian/), { target: { value: " Test Parent " } });
  fireEvent.change(screen.getByLabelText(/Contact/), { target: { value: "0712345678" } });
  fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "parent@example.com" } });
  fireEvent.change(screen.getByLabelText(/Grade/), { target: { value: "Grade 10" } });
  fireEvent.change(screen.getByLabelText(/Where did you hear/), { target: { value: "School Website" } });
};
const submit = () => fireEvent.submit(screen.getByRole("form", { name: "Student Admission Form" }));

describe("admissions submission using the existing Supabase integration", () => {
  beforeEach(() => { vi.resetAllMocks(); from.mockReturnValue({ insert }); });
  afterEach(cleanup);

  it("associates labels with mandatory controls and retains native email validation", () => {
    render(<Admissions />);
    expect(screen.getByLabelText(/Student Name/)).toBeRequired();
    expect(screen.getByLabelText(/Previous School/)).not.toBeRequired();
    expect(screen.getByRole("form")).toBeInvalid();
    fill();
    expect(screen.getByRole("form")).toBeValid();
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: "invalid-email" } });
    expect(screen.getByLabelText(/Email/)).toBeInvalid();
  });

  it("rejects whitespace without sending any request", () => {
    render(<Admissions />); fill();
    fireEvent.change(screen.getByLabelText(/Student Name/), { target: { value: "   " } });
    submit();
    expect(screen.getByRole("alert")).toHaveTextContent("Please complete all required fields");
    expect(from).not.toHaveBeenCalled();
  });

  it("sends the existing column payload, reports success and resets", async () => {
    insert.mockResolvedValue({ error: null });
    render(<Admissions />); fill(); submit();
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Application received!"));
    expect(from).toHaveBeenCalledWith("admissions");
    expect(insert).toHaveBeenCalledWith({ student_name: "Test Student", parent_name: "Test Parent", contact: "0712345678", email: "parent@example.com", previous_school: null, grade: "Grade 10", pathway: "STEM", heard_about: "School Website" });
    expect(screen.getByLabelText(/Student Name/)).toHaveValue("");
  });

  it.each(["api", "network"])("preserves input and allows retry after %s errors", async (kind) => {
    if (kind === "api") insert.mockResolvedValue({ error: { message: "Denied" } });
    else insert.mockRejectedValue(new Error("Offline"));
    render(<Admissions />); fill(); submit();
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Could not submit"));
    expect(screen.getByLabelText(/Student Name/)).toHaveValue(" Test Student ");
    expect(screen.getByRole("button", { name: /Submit Application/ })).toBeEnabled();
    insert.mockResolvedValue({ error: null }); submit();
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Application received!"));
  });

  it("prevents duplicate requests while submission is pending", async () => {
    let finish: (value: { error: null }) => void;
    insert.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
    render(<Admissions />); fill(); submit(); submit();
    expect(insert).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /Submitting/ })).toBeDisabled();
    finish!({ error: null });
    await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
  });
});
