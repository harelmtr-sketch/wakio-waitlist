"use client";

import { useSyncExternalStore } from "react";
import { BlurFade } from "@/components/ui/blur-fade";

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getSnapshot() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerSnapshot() {
  return false;
}

export function FadeIn({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const animate = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!animate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <BlurFade className={className} duration={0.4} offset={0} blur="0px">
      {children}
    </BlurFade>
  );
}
