import LaurelSvg from "./LaurelSvg";

export default function LaurelRow({ text }) {
  return (
    <div className="laurel-row">
      <LaurelSvg />
      <p>{text}</p>
      <LaurelSvg mirrored />
    </div>
  );
}
