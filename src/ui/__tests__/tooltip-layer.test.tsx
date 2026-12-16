import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip.js";

it("sits on the same layer as popovers and menus, above the sidebar", () => {
  render(
    <Tooltip open>
      <TooltipTrigger>Menu</TooltipTrigger>
      <TooltipContent>Beranda</TooltipContent>
    </Tooltip>
  );
  expect(document.querySelector('[data-slot="tooltip-content"]')).toHaveClass("z-[10000]");
});
