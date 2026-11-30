export default function ProjectCover({ slug }: { slug: string }) {
  if (slug === 'tessera') {
    return (
      <div className="cover cover-tessera" aria-hidden="true">
        <div className="raster-terrain" />
        <div className="raster-cells">
          {Array.from({ length: 16 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
        <span className="cover-caption">
          Tessera <small>Raster inference planner</small>
        </span>
      </div>
    );
  }
  if (slug === 'crucible') {
    return (
      <div className="cover investigation-cover" role="img" aria-label="Crucible process illustration. Record a failure, reduce the event schedule and replay it from the same seed.">
        <div className="investigation-header"><span>Crucible / failure lab</span><span>↶</span></div>
        <strong className="investigation-title">Some bugs vanish.<br /><em>Keep the evidence.</em></strong>
        <div className="trace-sheet" aria-hidden="true">
          <div className="trace-ruler"><span>EVENT SCHEDULE</span><span>seed / 1337</span></div>
          <div className="trace-track"><span>record</span><div>{Array.from({length: 14}, (_, i) => <i key={i} className={[3, 8, 11].includes(i) ? 'causal-event' : ''} />)}</div><b>!</b></div>
          <div className="trace-track"><span>reduce</span><div>{Array.from({length: 14}, (_, i) => <i key={i} className={[3, 8, 11].includes(i) ? 'causal-event' : 'discarded-event'} />)}</div><b>!</b></div>
          <div className="trace-replay"><span>↶ SAME SEED</span><span>SAME SCHEDULE</span><span>SAME FAILURE</span></div>
        </div>
        <span className="diagram-note">Process illustration · deterministic replay</span>
      </div>
    );
  }
  if (slug === 'genmol') {
    return (
      <div className="cover molecule-cover" role="img" aria-label="GenMol process illustration. Fill masked molecular tokens, then check whether the resulting string describes a valid chemical structure.">
        <div className="molecule-header"><span>GenMol</span><span>RESEARCH NOTE / 02</span></div>
        <strong className="molecule-question">Can a model learn<br />the language of <em>molecules?</em></strong>
        <div className="molecule-study" aria-hidden="true">
          <div className="token-study"><span>01 / FILL THE GAPS</span><div className="token-row"><b>C</b><b>C</b><b className="masked-token">?</b><b className="resolved-token">O</b></div><small>masked tokens → candidate</small></div>
          <svg className="molecule-drawing" viewBox="0 0 190 135" fill="none"><path d="M30 48 67 27 104 48 104 90 67 111 30 90Z M37 53 67 36 M96 53V85 M67 102 38 85 M104 48 140 27 M140 27 166 42 M104 90 137 110" stroke="currentColor" strokeWidth="2"/><text x="129" y="24">O</text><text x="136" y="128">OH</text><text x="166" y="52">H</text><circle cx="67" cy="69" r="23" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4"/></svg>
        </div>
        <div className="molecule-validation"><span>02 / CHECK THE CHEMISTRY</span><strong>Generate → parse → evaluate</strong></div>
        <span className="diagram-note">Concept illustration · academic replication</span>
      </div>
    );
  }
  if (slug === 'echoes') {
    return (
      <div className="cover cover-echoes">
        <img
          src="/portfolio/echoes.webp"
          width="1000"
          height="563"
          alt="Sunlit stone arches in the library environment for Echoes of the Forgotten"
          loading="lazy"
        />
      </div>
    );
  }
  if (slug === 'ignite') {
    return (
      <div className="cover cover-ignite" aria-hidden="true">
        <span className="ignite-rays" />
        <span className="ignite-lettering">
          IGNITE<span>TECHFEST 2026</span>
        </span>
      </div>
    );
  }
  return (
    <div className="cover cover-needle" aria-hidden="true">
      <div className="needle-grid" />
      <div className="needle-mark" />
      <span className="needle-word">
        Needle<span>Local code search</span>
      </span>
    </div>
  );
}
