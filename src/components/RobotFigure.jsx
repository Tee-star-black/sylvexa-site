export default function RobotFigure() {
  return (
    <div className="robot-zone" aria-label="Animated Sylvexa robot figure">
      <div className="orbit" />
      <div className="orbit two" />
      <div className="signal s1">Forecast</div>
      <div className="signal s2">Follow-up</div>
      <div className="signal s3">Decision ready</div>
      <div className="bot">
        <div className="antenna" />
        <div className="bot-head"><div className="mouth" /></div>
        <div className="arm left" />
        <div className="arm right" />
        <div className="bot-body" />
      </div>
    </div>
  );
}
