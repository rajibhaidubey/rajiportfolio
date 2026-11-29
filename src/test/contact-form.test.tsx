import { describe, expect, it, vi, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

import { EMAILJS_CONFIG, InterestsAndContact } from "@/components/portfolio/InterestsAndContact";

describe("Contact form EmailJS integration", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sends form fields to EmailJS with configured credentials and resets on success", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("OK", { status: 200 }),
    );

    render(<InterestsAndContact />);

    fireEvent.change(screen.getByLabelText("Your Name"), {
      target: { value: "Alex Recruiter" },
    });
    fireEvent.change(screen.getByLabelText("Your Email"), {
      target: { value: "alex@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Subject"), {
      target: { value: "Android Internship" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Would love to discuss an Android internship opportunity." },
    });

    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe(EMAILJS_CONFIG.endpoint);
    expect(init?.method).toBe("POST");

    const payload = JSON.parse(String(init?.body)) as {
      service_id: string;
      template_id: string;
      user_id: string;
      template_params: Record<string, string>;
    };

    expect(payload.service_id).toBe("service_2cpad5r");
    expect(payload.template_id).toBe("template_rn8tuhs");
    expect(payload.user_id).toBe("ty0y_hs2zkCW0OypG");
    expect(payload.template_params["name"]).toBe("Alex Recruiter");
    expect(payload.template_params["email"]).toBe("alex@example.com");
    expect(payload.template_params["reply_to"]).toBe("alex@example.com");
    expect(payload.template_params["subject"]).toBe("Android Internship");
    expect(payload.template_params["message"]).toBe(
      "Would love to discuss an Android internship opportunity.",
    );

    await waitFor(() => {
      expect(screen.getByText(/message sent!/i)).toBeInTheDocument();
    });
    expect(screen.getByLabelText("Your Name")).toHaveValue("");
  });
});