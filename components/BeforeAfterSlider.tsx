"use client";

import { useEffect, useState } from "react";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="rounded-lg overflow-hidden border border-primary/20 aspect-[3/2] relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={afterSrc} alt={`${alt} — poslije`} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className="rounded-lg overflow-hidden border border-primary/20">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={beforeSrc} alt={`${alt} — prije`} />}
        itemTwo={<ReactCompareSliderImage src={afterSrc} alt={`${alt} — poslije`} />}
      />
    </div>
  );
}
