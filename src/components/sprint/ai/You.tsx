/** The empty place beside the board: everybody else's name is on it. Red, because it is the one that matters here. */
export default function You() {
  return <span className="av-you on" aria-hidden="true"><i className="mv-red mv-slide" style={{ "--from": "90px" } as React.CSSProperties} /><b>you?</b></span>;
}
