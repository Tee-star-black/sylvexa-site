import { useState } from 'react';

const modes = [
  {
    id: '01',
    name: 'Operator',
    label: 'Turns daily admin into finished motion.',
    text: 'I’ll protect your calendar, clean the follow-ups, and bring you only the decisions that deserve your attention.'
  },
  {
    id: '02',
    name: 'Strategist',
    label: 'Finds leverage, timing, and the move after the move.',
    text: 'The market is moving faster than your current system. I mapped the weak points and prepared the next three plays.'
  },
  {
    id: '03',
    name: 'Partner',
    label: 'Talks like a calm business friend with sharp instincts.',
    text: 'Your team does not need more tools. They need fewer handoffs. I can become the connective tissue.'
  }
];

export default function PersonaModes() {
  const [active, setActive] = useState(modes[0]);

  return (
    <>
      <div className="persona">
        {modes.map((mode) => (
          <button className={active.id === mode.id ? 'active' : ''} key={mode.id} onClick={() => setActive(mode)}>
            <small>Mode {mode.id}</small>
            <strong>{mode.name}</strong>
            <span>{mode.label}</span>
          </button>
        ))}
      </div>
      <div className="persona-output"><b>Sylvexa:</b> {active.text}</div>
    </>
  );
}
