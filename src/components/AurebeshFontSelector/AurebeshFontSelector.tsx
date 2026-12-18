import {
  AUREBESH_FONTS,
  getAurebeshOutputFontClass,
  type AurebeshFontId,
} from "../../data/AurebeshData/AUREBESH_FONTS_DATA";
import FontPicker from "../FontPicker/FontPicker";

type AurebeshFontSelectorProps = {
  selectedFontId: AurebeshFontId;
  onChange: (fontId: AurebeshFontId) => void;
  useCombinedCharacters?: boolean;
  useTechNumbers?: boolean;
};

export default function AurebeshFontSelector({
  selectedFontId,
  onChange,
  useCombinedCharacters = false,
  useTechNumbers = false,
}: AurebeshFontSelectorProps) {
  return (
    <div className="baybayin-font-selector">
      <span className="baybayin-font-selector-label">Font</span>
      <FontPicker
        value={selectedFontId}
        onChange={(id) => onChange(id as AurebeshFontId)}
        options={AUREBESH_FONTS.map((font) => {
          const notes = [
            font.useScope === "personal" ? "personal use" : null,
            font.webOnly ? "web only" : null,
          ].filter(Boolean);
          return {
            id: font.id,
            label: notes.length
              ? `${font.label} (${notes.join(", ")})`
              : font.label,
            sample: "ABC",
            fontClass: getAurebeshOutputFontClass(
              font.id,
              useCombinedCharacters,
              useTechNumbers,
            ),
          };
        })}
      />
    </div>
  );
}
