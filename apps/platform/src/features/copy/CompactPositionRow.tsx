interface CompactPositionRowProps {
  logo: string
  venueLogo: string
  symbol: string
  leverage: string
  side: string
  sideClass: string
  pnl: string
  pnlClass: string
  returnText: string
  onOpen: () => void
}

export function CompactPositionRow(props: CompactPositionRowProps) {
  return (
    <button type="button" className="hm-row" aria-haspopup="dialog" onClick={props.onOpen}>
      <span className="av">
        <img className="logo" src={props.logo} alt="" />
        <img className="av-badge" src={props.venueLogo} data-venue="1" alt="" />
      </span>
      <span className="hm-id">
        <b className="hm-t2">
          <span className="hm-tk">{props.symbol}-PERP</span>
          <span className="lev">{props.leverage}</span>
        </b>
        <small>
          <span className={`dir ${props.sideClass}`}>{props.side}</span>
        </small>
      </span>
      <span className="hm-px num">
        <b className={props.pnlClass}>{props.pnl}</b>
        <small className={props.pnlClass}>{props.returnText}</small>
      </span>
    </button>
  )
}
