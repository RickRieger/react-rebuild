import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

afterEach(cleanup);

describe("Counter", () => {
  it("starts at 0, and + and - change the count", async () => {
    const user = userEvent.setup();
    render(<App />);
    const count = () => screen.getByText(/^Count:/).textContent;
    expect(count()).toBe("Count: 0");
    await user.click(screen.getByRole("button", { name: "Plus one" }));
    await user.click(screen.getByRole("button", { name: "Plus one" }));
    expect(count()).toBe("Count: 2");
    await user.click(screen.getByRole("button", { name: "Minus one" }));
    await user.click(screen.getByRole("button", { name: "Minus one" }));
    await user.click(screen.getByRole("button", { name: "Minus one" }));
    expect(count()).toBe("Count: -1");
  });
});
