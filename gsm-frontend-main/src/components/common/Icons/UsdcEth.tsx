import React from 'react';
interface Iprops {
  className?: string;
}
const UsdcEth = ({ className }: Iprops) => {
  return (
    <svg
      className={className}
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
    >
      <rect width="21" height="20" fill="url(#pattern0_222_14)" />
      <defs>
        <pattern
          id="pattern0_222_14"
          patternContentUnits="objectBoundingBox"
          width="1"
          height="1"
        >
          <use
            href="#image0_222_14"
            transform="matrix(0.0207039 0 0 0.0217391 0.0165631 0)"
          />
        </pattern>
        <image
          id="image0_222_14"
          width="49"
          height="46"
          preserveAspectRatio="none"
          href="data:image/png;base64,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"
        />
      </defs>
    </svg>
  );
};

export default UsdcEth;
