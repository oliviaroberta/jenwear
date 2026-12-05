import { Fragment } from "react";

/**
 * Renders text where a word wrapped in *asterisks* is set in the italic caramel accent.
 * Example: "Beauty, *made* plush" -> "Beauty, " + italic "made" + " plush".
 */
export function AccentText({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="accent-word">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
