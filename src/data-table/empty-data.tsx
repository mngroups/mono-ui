"use client";

import { Inbox } from "lucide-react";

import { DataNotAvailable } from "../data-not-available/data-not-available.js";

interface EmptyDataComponentProps {
  /** Where a click on the illustration navigates to. Default: `/`. */
  backUrl?: string;
  /**
   * Illustration URL from the app's public folder. Omit for the built-in inbox icon, so
   * an app without the file never shows a broken image.
   */
  image?: string;
}

/**
 * Thin wrapper over {@link DataNotAvailable}: an inbox icon (or `image`), no description,
 * and a click on the illustration that navigates to `backUrl`.
 * `DataTable` and `MobileCardList` render it when there are no rows.
 */
const EmptyDataComponent = ({ backUrl = "/", image }: EmptyDataComponentProps) => {
  return (
    <DataNotAvailable
      image={image}
      icon={<Inbox aria-hidden />}
      imageSize={130}
      description={null}
      onImageClick={backUrl ? () => (window.location.href = backUrl) : undefined}
    />
  );
};

export default EmptyDataComponent;
