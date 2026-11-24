'use client';

import React, { useState } from 'react';
import { sound } from '../lib/audio';

const causalEvents = [
  { step: 1, action: 'IsolateGroup(group_idx: 7, nodes: [36, 37, 38])', desc: 'Isolate partition around voter set 7 during joint consensus transition', state: 'RECONFIGURATION_ACTIVE' },
  { step: 2, action: 'DropHeartbeat(from: 36, to: 40, term: 1)', desc: 'Asymmetric message drop causes Node 40 election timer expiration', state: 'ELECTION_TRIGGERED' },
  { step: 3, action: 'ConcurrentLeaderElection(term: 1, leaders: [36, 40])', desc: 'SAFETY VIOLATION: Nodes 36 and 40 concurrently declare Term 1 leadership!', state: 'SPLIT_BRAIN_VIOLATION' },
];

export default function CrucibleBugWorkbench() {
  const [currentStep, setCurrentStep] = useState(3);

  return (
    <div style={{ border: '1px solid var(--hairline)', background: 'var(--grey-1)', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ background: 'var(--ember)', color: 'var(--white)', padding: '2px 8px', fontSize: '10px', fontWeight: 700 }}>
              SECURITY ADVISORY
            </span>
            <span style={{ color: 'var(--acid)', fontWeight: 700, fontSize: '12px' }}>
              CRUCIBLE-BUG-2026-001
            </span>
            <span style={{ color: 'var(--grey-muted)', fontSize: '11px' }}>// UPSTREAM BUG REPORT: ETCD / TIKV RAFT-RS</span>
          </div>
          <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '20px', color: 'var(--white)', marginTop: '8px' }}>
            Split-Brain Election Safety Violation in Joint Consensus Reconfiguration (§5.4.2)
          </h4>
        </div>

        <div style={{ textAlign: 'right', fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.08em' }}>
          <div>OCHIAI SCORE: <span style={{ color: 'var(--acid)' }}>1.0000</span></div>
          <div>SEED REPLAY: <span style={{ color: 'var(--white)' }}>#1337</span></div>
          <div>MINIMIZED: <span style={{ color: 'var(--mint)' }}>3 CAUSAL STEPS FROM 10</span></div>
        </div>
      </div>

      {/* Causal Step Scrubber */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--grey-muted)', marginBottom: '8px' }}>
          <span>CAUSAL FAULT SCHEDULE STEPPER</span>
          <span style={{ color: currentStep === 3 ? 'var(--ember)' : 'var(--mint)' }}>
            CURRENT: STEP {currentStep} / 3 [{causalEvents[currentStep - 1].state}]
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {causalEvents.map(e => (
            <button
              key={e.step}
              onClick={() => {
                sound.playTick();
                setCurrentStep(e.step);
              }}
              style={{
                flex: 1,
                padding: '10px 14px',
                background: currentStep >= e.step ? (e.step === 3 ? 'rgba(255, 62, 0, 0.2)' : 'rgba(229, 254, 64, 0.15)') : 'var(--black)',
                border: `1px solid ${currentStep === e.step ? (e.step === 3 ? 'var(--ember)' : 'var(--acid)') : 'var(--hairline)'}`,
                color: currentStep >= e.step ? 'var(--white)' : 'var(--grey-muted)',
                textAlign: 'left',
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ fontSize: '10px', color: e.step === 3 ? 'var(--ember)' : 'var(--acid)', fontWeight: 700 }}>
                STEP 0{e.step}
              </div>
              <div style={{ fontSize: '11px', fontWeight: 500, marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {e.action}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Violation Visualizer Box */}
      <div
        style={{
          border: `1px solid ${currentStep === 3 ? 'var(--ember)' : 'var(--hairline)'}`,
          background: 'var(--black)',
          padding: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.1em', marginBottom: '4px' }}>
            CLUSTER VERDICT UNDER SPEC §5.2
          </div>
          <div style={{ fontSize: '13px', color: currentStep === 3 ? 'var(--ember)' : 'var(--white)' }}>
            {currentStep === 3 ? (
              <span className="glitch-text">
                CRITICAL INVARIANT VIOLATION: Simultaneous leaders [Node 36, Node 40] in Term 1!
              </span>
            ) : (
              <span>Causal trace execution in progress. Network isolated.</span>
            )}
          </div>
        </div>

        <a
          href="https://github.com/somiljha/workbench/tree/main/crates/crucible-core"
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: '11px',
            color: 'var(--acid)',
            border: '1px solid var(--acid)',
            padding: '6px 14px',
            letterSpacing: '0.08em',
          }}
        >
          INSPECT ADVISORY SOURCE &rarr;
        </a>
      </div>
    </div>
  );
}
