import { GentlemanMark } from "./GentlemanMark";

type Props = {
  className?: string;
  showHindi?: boolean;
  light?: boolean;
};

export function Wordmark({ className = "", showHindi = true, light = false }: Props) {
  const titleColor = light ? "text-ivory" : "text-oxblood";
  const subColor = light ? "text-ivory/75" : "text-ink/65";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <GentlemanMark size={42} className={light ? "[&_*]:!stroke-ivory [&_path]:!fill-ivory [&_rect]:!fill-ivory [&_line]:!stroke-ivory" : ""} />
      <div className="leading-none">
        <div className={`font-display text-2xl font-semibold tracking-wide ${titleColor}`}>
          Niocon Optics
        </div>
        {showHindi && (
          <div className={`mt-1 font-deva text-[13px] ${subColor}`} lang="hi">
            नियोकॉन ऑप्टिक्स
          </div>
        )}
      </div>
    </div>
  );
}
