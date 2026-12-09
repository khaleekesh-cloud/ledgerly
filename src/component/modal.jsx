export default function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><span className="eyebrow">BOOKKEEPING</span><h2 id="modal-title">{title}</h2></div><button className="icon-button" aria-label="Close" onClick={onClose}>×</button></div>{children}</section></div>
}
