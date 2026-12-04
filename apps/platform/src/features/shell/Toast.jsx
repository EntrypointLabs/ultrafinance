export function Toast({ view: s }) {
  return s.toast?.show ? (
    <>
      <div className="toast" role="status">
        {s.toast?.text}
      </div>
    </>
  ) : null
}
