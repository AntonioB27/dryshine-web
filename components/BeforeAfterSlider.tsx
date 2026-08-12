"use client";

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
  return (
    <div className="rounded-lg overflow-hidden border border-primary/20">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={beforeSrc} alt={`${alt} — prije`} />}
        itemTwo={<ReactCompareSliderImage src={afterSrc} alt={`${alt} — poslije`} />}
      />
    </div>
  );
}
