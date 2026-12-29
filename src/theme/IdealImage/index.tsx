import React from "react";
import IdealImage from "@theme-original/IdealImage";

// Docusaurus 3.8–3.9 drop `style`/`className` on IdealImage in production,
// so constraints such as maxWidth never reach the rendered image.
export default function IdealImageWrapper({ style, className, ...props }) {
  return (
    <div className={className} style={style ? { width: "100%", ...style } : style}>
      <IdealImage {...props} />
    </div>
  );
}
