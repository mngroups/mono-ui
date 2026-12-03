import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DataNotAvailable } from "../data-not-available.js";

describe("DataNotAvailable", () => {
  it("renders the default copy without an image", () => {
    const { container } = render(<DataNotAvailable />);
    expect(screen.getByText("Data belum tersedia")).toBeInTheDocument();
    expect(screen.getByText(/belum diperbarui/)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders a clickable image and hides the description", () => {
    const onImageClick = vi.fn();
    const { container } = render(
      <DataNotAvailable
        image="/empty.png"
        imageSize={80}
        title="Kosong"
        description={null}
        onImageClick={onImageClick}
      />
    );
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img).toHaveAttribute("src", "/empty.png");
    expect(img).toHaveAttribute("width", "80");
    expect(img).toHaveClass("cursor-pointer");
    fireEvent.click(img);
    expect(onImageClick).toHaveBeenCalled();
    expect(screen.queryByText(/belum diperbarui/)).not.toBeInTheDocument();
  });

  it("renders the icon in a tile when there is no image", () => {
    const { container } = render(<DataNotAvailable icon={<svg data-testid="icon" />} />);
    const tile = container.querySelector('[data-slot="empty-illustration"]');
    expect(tile).toContainElement(screen.getByTestId("icon"));
    expect(tile).not.toHaveClass("cursor-pointer");
  });

  it("prefers the image over the icon", () => {
    const { container } = render(
      <DataNotAvailable image="/empty.png" icon={<svg data-testid="icon" />} />
    );
    expect(container.querySelector("img")).not.toBeNull();
    expect(screen.queryByTestId("icon")).not.toBeInTheDocument();
  });

  it("renders a static image without the pointer cursor", () => {
    const { container } = render(<DataNotAvailable image="/empty.png" />);
    expect(container.querySelector("img")).not.toHaveClass("cursor-pointer");
  });
});
