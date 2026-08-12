"use client";

import { useSyncExternalStore } from "react";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

// Always returns false during SSR/the initial hydration snapshot, then true
// on the client after mount — without calling setState inside an effect
// (which react-hooks/set-state-in-effect flags). useSyncExternalStore's
// getServerSnapshot/getSnapshot split is the primitive React provides for
// exactly this "differs between server and client" case.
const noopSubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
}: {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
}) {
  // react-compare-slider computes some inline styles differently between the
  // server render and the first client render, which trips React's hydration
  // mismatch warning. Since this widget is inherently interactive/client-only,
  // render a static placeholder on the server and swap in the real slider
  // once mounted on the client to avoid the mismatch entirely.
  const mounted = useIsMounted();

  // The placeholder image and ReactCompareSlider must occupy the same
  // footprint so swapping between them on mount doesn't shift layout (CLS).
  // The source images (public/images/*.jpg) are all 1024x1024, i.e. square.
  if (!mounted) {
    return (
      <div className="rounded-lg overflow-hidden border border-primary/20 aspect-square relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={afterSrc} alt={`${alt} — poslije`} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className="rounded-lg overflow-hidden border border-primary/20 aspect-square">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={beforeSrc} alt={`${alt} — prije`} />}
        itemTwo={<ReactCompareSliderImage src={afterSrc} alt={`${alt} — poslije`} />}
        style={{ height: "100%" }}
      />
    </div>
  );
}
