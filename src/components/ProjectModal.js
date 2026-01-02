import "../styles/Modal.css";

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>{project.title}</h2>
        <p>{project.longDesc}</p>
        <span>{project.tech}</span>
      </div>
    </div>
  );
}

export default ProjectModal;
