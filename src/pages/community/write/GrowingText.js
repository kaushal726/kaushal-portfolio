import { forwardRef } from "react";

/** A text box as tall as its text. A hidden copy of the text behind it sets the height, so nothing jumps. */
const GrowingText = forwardRef(({ className, value, ...rest }, ref) => (
  <div className={`growing ${className}`} data-text={`${value} `}>
    <textarea ref={ref} rows={1} value={value} {...rest} />
  </div>
));

export default GrowingText;
