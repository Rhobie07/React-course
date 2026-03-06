import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import { MemoryRouter, useLocation } from "react-router";
import { PaymentSummary } from "./PaymentSummary";

vi.mock("axios");

describe("Payment component", () => {
  let paymentSummary;

  let loadCart;

  let user;

  beforeEach(() => {
    paymentSummary = {
      totalItems: 6,
      productCostCents: 7772,
      shippingCostCents: 499,
      totalCostBeforeTaxCents: 8271,
      taxCents: 827,
      totalCostCents: 9098,
    };

    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it("displays payments correct", () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>,
    );

    const productCost = screen.getByTestId("payment-summary-productCost");
    const shippingCost = screen.getByTestId("payment-summary-shippingCost");
    const totalBeforeTax = screen.getByTestId("payment-summary-totalBeforeTax");
    const tax = screen.getByTestId("payment-summary-tax");
    const totalCost = screen.getByTestId("payment-summary-totalCost");

    expect(productCost).toHaveTextContent("$77.72");
    expect(shippingCost).toHaveTextContent("$4.99");
    expect(totalBeforeTax).toHaveTextContent("$82.71");
    expect(tax).toHaveTextContent("$8.27");
    expect(totalCost).toHaveTextContent("$90.98");
  });

  it("places an order", async () => {
    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>;
    }

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>,
    );
    const placeOrderButton = screen.getByTestId("place-order-button");
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith("/api/orders");
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId("url-path")).toHaveTextContent("/orders");
  });
});
