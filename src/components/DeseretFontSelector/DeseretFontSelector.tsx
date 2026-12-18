import {
  DESERET_FONTS,
  type DeseretFontId,
} from "../../data/DeseretData/DESERET_FONTS_DATA";
import { deseretUnicodeToLatin } from "../../data/DeseretData/deseretLatinMap";
import FontPicker from "../FontPicker/FontPicker";

/** A few long vowels, enough to show the face without filling the menu. */
const DESERET_PREVIEW = "𐐀𐐁𐐂𐐄𐐅";

type DeseretFontSelectorProps = {
  selectedFontId: DeseretFontId;
  onChange: (fontId: DeseretFontId) => void;
};

export default function DeseretFontSelector({
  selectedFontId,
  onChange,
}: DeseretFontSelectorProps) {
  return (
    <div className="baybayin-font-selector">
      <span className="baybayin-font-selector-label">Font</span>
      <FontPicker
        value={selectedFontId}
        onChange={(id) => onChange(id as DeseretFontId)}
        options={DESERET_FONTS.map((font) => ({
          id: font.id,
          label: font.label,
          fontClass: font.outputFontClass,
          sample: font.supportsUnicode
            ? DESERET_PREVIEW
            : deseretUnicodeToLatin(DESERET_PREVIEW, font.id),
        }))}
      />
    </div>
  );
}
