import "../styles/SectionHeader.css";

function SectionHeader({ title }) {
  return (
    <div className="section-header">
      <span className="section-line" />
      <span className="section-title">{title}</span>
      <span className="section-line" />
    </div>
  );
}

export default SectionHeader;
