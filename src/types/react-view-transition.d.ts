import type { ReactNode } from "react";

// @types/react doesn't declare this yet — Next.js's App Router vendors a
// React canary build with `ViewTransition` at runtime regardless of the
// public react version in package.json. Remove once @types/react catches up.
declare module "react" {
  type ViewTransitionClass = string | Record<string, string>;

  export function ViewTransition(props: {
    children?: ReactNode;
    name?: string;
    default?: ViewTransitionClass;
    enter?: ViewTransitionClass;
    exit?: ViewTransitionClass;
    update?: ViewTransitionClass;
    share?: ViewTransitionClass;
    layout?: ViewTransitionClass;
  }): ReactNode;
}
