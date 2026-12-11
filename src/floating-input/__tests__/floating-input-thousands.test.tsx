import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import { Form } from "../../ui/form.js";
import { FloatingInput, formatThousands } from "../floating-input.js";

type Values = { price: string };
let latest: Values = { price: "" };

function Harness({ initial = "" }: { initial?: string | undefined }) {
  const form = useForm<Values>({ defaultValues: initial === undefined ? {} : { price: initial } });
  latest = form.watch();
  return (
    <Form {...form}>
      <form>
        <FloatingInput control={form.control} name="price" label="Harga" thousands />
      </form>
    </Form>
  );
}

describe("formatThousands", () => {
  it("groups the digits with dots and drops everything else", () => {
    expect(formatThousands("1500000")).toBe("1.500.000");
    expect(formatThousands("Rp 1.500.000")).toBe("1.500.000");
    expect(formatThousands("12a3")).toBe("123");
    expect(formatThousands("007")).toBe("7");
    expect(formatThousands("0")).toBe("0");
    expect(formatThousands("")).toBe("");
  });
});

describe("FloatingInput thousands", () => {
  it("formats as the seller types and keeps the formatted text as the value", async () => {
    render(<Harness />);
    const input = screen.getByLabelText("Harga") as HTMLInputElement;
    expect(input).toHaveAttribute("inputmode", "numeric");
    await userEvent.type(input, "1500000");
    expect(input.value).toBe("1.500.000");
    expect(latest.price).toBe("1.500.000");
  });

  it("shows an unformatted initial value with separators", () => {
    render(<Harness initial="150000" />);
    expect((screen.getByLabelText("Harga") as HTMLInputElement).value).toBe("150.000");
  });

  it("keeps the caret after the same digit when a separator is added", async () => {
    render(<Harness initial="999.999" />);
    const input = screen.getByLabelText("Harga") as HTMLInputElement;
    input.focus();
    act(() => input.setSelectionRange(1, 1)); // after the first "9"
    await userEvent.keyboard("1");
    expect(input.value).toBe("9.199.999");
    expect(input.selectionStart).toBe(3); // right after the typed "1": "9.1|99.999"
  });

  it("drops a leading zero and keeps the caret after the typed digit", async () => {
    render(<Harness />);
    const input = screen.getByLabelText("Harga") as HTMLInputElement;
    await userEvent.type(input, "05");
    expect(input.value).toBe("5");
    expect(input.selectionStart).toBe(1);
  });

  it("is empty when the form has no value for the field", () => {
    render(<Harness initial={undefined} />);
    expect((screen.getByLabelText("Harga") as HTMLInputElement).value).toBe("");
  });

  it("ignores letters", async () => {
    render(<Harness />);
    const input = screen.getByLabelText("Harga") as HTMLInputElement;
    await userEvent.type(input, "abc");
    expect(input.value).toBe("");
  });
});
