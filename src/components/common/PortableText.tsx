import { Fragment, type ReactNode } from "react";
import type { PortableTextBlock } from "@/lib/sanity/siteContent";

/**
 * Draws the rich text written in Sanity (Delivery & returns). Supports paragraphs, two heading
 * levels, bullet and numbered lists, bold, italic and links. Anything else is shown as plain text.
 */
function renderSpans(block: PortableTextBlock) {
  return (block.children || []).map((span, index) => {
    let node: ReactNode = span.text ?? "";

    for (const mark of span.marks || []) {
      if (mark === "strong") {
        node = <strong className="font-semibold text-foreground">{node}</strong>;
      } else if (mark === "em") {
        node = <em>{node}</em>;
      } else {
        const definition = block.markDefs?.find((def) => def._key === mark);
        if (definition?.href) {
          node = (
            <a
              href={definition.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 transition-colors hover:text-accent-text"
            >
              {node}
            </a>
          );
        }
      }
    }

    return <Fragment key={index}>{node}</Fragment>;
  });
}

export function PortableText({ blocks }: { blocks: PortableTextBlock[] }) {
  const output: ReactNode[] = [];
  let listItems: ReactNode[] = [];
  let listType: "bullet" | "number" | null = null;

  const flushList = () => {
    if (listItems.length === 0 || !listType) return;
    const items = listItems;
    output.push(
      listType === "number" ? (
        <ol key={`list-${output.length}`} className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          {items}
        </ol>
      ) : (
        <ul key={`list-${output.length}`} className="list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground">
          {items}
        </ul>
      ),
    );
    listItems = [];
    listType = null;
  };

  blocks.forEach((block, index) => {
    if (block._type !== "block") return;
    const content = renderSpans(block);

    if (block.listItem === "bullet" || block.listItem === "number") {
      if (listType && listType !== block.listItem) flushList();
      listType = block.listItem;
      listItems.push(<li key={block._key ?? index}>{content}</li>);
      return;
    }

    flushList();

    if (block.style === "h2") {
      output.push(
        <h2 key={block._key ?? index} className="mt-10 font-heading text-[1.75rem] font-semibold leading-tight text-foreground first:mt-0">
          {content}
        </h2>,
      );
    } else if (block.style === "h3") {
      output.push(
        <h3 key={block._key ?? index} className="mt-8 font-heading text-xl font-semibold leading-snug text-foreground first:mt-0">
          {content}
        </h3>,
      );
    } else {
      output.push(
        <p key={block._key ?? index} className="text-base leading-relaxed text-muted-foreground">
          {content}
        </p>,
      );
    }
  });

  flushList();

  return <div className="space-y-4">{output}</div>;
}
