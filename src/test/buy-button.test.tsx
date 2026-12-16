import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { BuyButton } from "@/components/buy-button";

describe("Inactive ticket purchasing", () => {
  it("does not allow the Buy button to trigger an action", () => {
    const onPurchase = vi.fn();
    render(
      <div onClick={onPurchase}>
        <BuyButton />
      </div>,
    );

    const button = screen.getByRole("button", { name: /^Buy$/ });
    expect(button).toBeDisabled();
    button.click();
    expect(onPurchase).not.toHaveBeenCalled();
  });
});
