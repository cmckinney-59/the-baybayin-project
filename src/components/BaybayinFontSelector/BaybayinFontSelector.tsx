import {
  BAYBAYIN_FONTS,
  type BaybayinFontId,
} from "../../data/BaybayinData/BAYBAYIN_FONTS_DATA";
import FontPicker from "../FontPicker/FontPicker";

type BaybayinFontSelectorProps = {
  selectedFontId: BaybayinFontId;
  onChange: (fontId: BaybayinFontId) => void;
};

export default function BaybayinFontSelector({
  selectedFontId,
  onChange,
}: BaybayinFontSelectorProps) {
  return (
    <div className="baybayin-font-selector">
      <span className="baybayin-font-selector-label">Font</span>
      <FontPicker
        value={selectedFontId}
        onChange={(id) => onChange(id as BaybayinFontId)}
        options={BAYBAYIN_FONTS.map((font) => ({
          id: font.id,
          label: font.label,
          sample: font.sample,
          fontClass: font.outputFontClass,
        }))}
      />
    </div>
  );
}
