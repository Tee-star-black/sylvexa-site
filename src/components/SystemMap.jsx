export default function SystemMap() {
  return (
    <div className="alive-right" aria-label="Sylvexa system map">
      <div className="wire w1" />
      <div className="wire w2" />
      <div className="wire w3" />
      <div className="node n1" />
      <div className="node n2" />
      <div className="node n3" />
      <div className="node n4" />
      <div className="node n5" />
      <div className="terminal">
        <div><span>Client inbox</span><b>handled</b></div>
        <div><span>Sales sequence</span><b>rewired</b></div>
        <div><span>Morning brief</span><b>ready</b></div>
        <div><span>Risk monitor</span><b>active</b></div>
      </div>
    </div>
  );
}
