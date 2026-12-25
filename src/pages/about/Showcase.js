import Film from "../../components/ui/Film";
import { clips } from "../../content/clips";
import { photos } from "../../content/photos";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { NARROW } from "../../lib/media";
import { demos } from "./work/demos";

/** What a project shows on its stage: a film of the real thing, a picture that explains it, or something small to play with. */
const Showcase = ({ demo, clip, photo }) => {
  const isNarrow = useMediaQuery(NARROW);

  if (clip) {
    const { onPhone, ...film } = clips[clip];
    return <Film film={isNarrow && onPhone ? onPhone : film} />;
  }
  if (photo) return <img className="stage-photo" src={photos[photo]} alt="" width="1400" height="933" />;

  const Demo = demos[demo];
  return (
    <div className="work">
      <Demo />
    </div>
  );
};

export default Showcase;
