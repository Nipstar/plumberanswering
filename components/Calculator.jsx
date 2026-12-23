'use client';
import { useState } from 'react';
import { PRICE, usd } from '../lib/site';

// Same sum as the JobsLocked calculator: misses a week x 52/12, x win rate, x job value.
export default function Calculator() {
  const [miss, setMiss] = useState(4);
  const [job, setJob] = useState(450);
  const [win, setWin] = useState(40);
  const calls = Math.round((miss * 52) / 12);
  const jobs = Math.round((calls * win) / 100);
  const need = Math.ceil(PRICE.monthly / job);
  const verdict = jobs >= need
    ? `We cost ${usd(PRICE.monthly)} a month. At your numbers, ${need === 1 ? 'one saved job covers it.' : need + ' saved jobs cover it.'}`
    : 'At these numbers you may not need us yet. We would rather tell you now.';
  return (
    <div className="calc">
      <div className="in">
        <div className="stack" style={{ gap: 8 }}>
          <label htmlFor="c-miss">Calls you miss a week <b>{miss}</b></label>
          <input id="c-miss" type="range" min="0" max="40" step="1" value={miss} onChange={(e) => setMiss(+e.target.value)} />
        </div>
        <div className="stack" style={{ gap: 8 }}>
          <label htmlFor="c-job">Your average job <b>{usd(job)}</b></label>
          <input id="c-job" type="range" min="100" max="5000" step="50" value={job} onChange={(e) => setJob(+e.target.value)} />
        </div>
        <div className="stack" style={{ gap: 8 }}>
          <label htmlFor="c-win">Callers you would have won <b>{win}%</b></label>
          <input id="c-win" type="range" min="10" max="80" step="5" value={win} onChange={(e) => setWin(+e.target.value)} />
        </div>
      </div>
      <div className="out" aria-live="polite">
        <div className="row"><span>Missed calls a month</span><b>{calls}</b></div>
        <div className="row"><span>Jobs lost a month</span><b>{jobs}</b></div>
        <div><span>Revenue gone every month</span><strong className="big">{usd(jobs * job)}</strong></div>
        <p style={{ fontSize: 20 }}>{verdict}</p>
        <p className="small soft">Illustrative, based on the numbers you enter. Revenue, not profit. Setup fee not included.</p>
      </div>
    </div>
  );
}
