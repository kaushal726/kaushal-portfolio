import { LARGE, SMALL } from "../../content/photos";

/**
 * One of `photos`, in the file that fits: `sizes` is how wide it is on the page. It loads as the visitor gets near.
 * In a slider pass loading="eager", or the next card arrives without its picture.
 */
const Photo = ({ photo, sizes, alt = "", ...rest }) => (
  <img
    loading="lazy"
    src={photo.large}
    srcSet={`${photo.small} ${SMALL}w, ${photo.large} ${LARGE}w`}
    sizes={sizes}
    alt={alt}
    {...rest}
  />
);

export default Photo;
