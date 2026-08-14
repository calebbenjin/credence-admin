import { ViewTransition } from "react";

// Wraps each page's <main> content (not the header/sidebar chrome) so
// navigating between sidebar sections fades and lifts the new page in
// instead of swapping instantly. `default="none"` keeps it from firing on
// unrelated transitions elsewhere in the tree.
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  );
}
