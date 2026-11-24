'use client';

import React, { useState } from 'react';
import { sound } from '../lib/audio';

interface RegisterState {
  rax: string;
  rbx: string;
  rcx: string;
  rdx: string;
  rsi: string;
  rdi: string;
  rsp: string;
  rip: string;
  flags: string;
}

const initialInstructions = [
  { addr: '0x401000', mnemonic: 'mov rax, 0x3c', desc: 'sys_exit syscall ID', executed: true },
  { addr: '0x401007', mnemonic: 'xor rdi, rdi', desc: 'exit status 0', executed: false },
  { addr: '0x40100a', mnemonic: 'mov rdx, 0x1337', desc: 'crucible replay seed', executed: false },
  { addr: '0x401011', mnemonic: 'syscall', desc: 'virtual kernel syscall intercept', executed: false },
];

export default function CrucibleEmuWorkbench() {
  const [stepIndex, setStepIndex] = useState(0);
  const [registers, setRegisters] = useState<RegisterState>({
    rax: '0x000000000000003c',
    rbx: '0x0000000000000000',
    rcx: '0x00007fffa9201080',
    rdx: '0x0000000000000000',
    rsi: '0x0000000000408000',
    rdi: '0x0000000000000000',
    rsp: '0x00007fffffffe4b0',
    rip: '0x0000000000401000',
    flags: '[CF=0 ZF=1 SF=0 OF=0]',
  });

  const [memoryDump, setMemoryDump] = useState([
    '0x401000: b8 3c 00 00 00 48 31 ff ba 37 13 00 00 0f 05 90',
    '0x401010: 48 89 e5 48 83 ec 20 e8 05 00 00 00 48 89 ec c3',
    '0x401020: 7f 45 4c 46 02 01 01 00 00 00 00 00 00 00 00 00',
  ]);

  const handleStep = () => {
    sound.playTick();
    const nextStep = (stepIndex + 1) % initialInstructions.length;
    setStepIndex(nextStep);

    if (nextStep === 1) {
      setRegisters(prev => ({ ...prev, rdi: '0x0000000000000000', rip: '0x0000000000401007', flags: '[CF=0 ZF=1 SF=0 OF=0]' }));
    } else if (nextStep === 2) {
      setRegisters(prev => ({ ...prev, rdx: '0x0000000000001337', rip: '0x000000000040100a', flags: '[CF=0 ZF=0 SF=0 OF=0]' }));
    } else if (nextStep === 3) {
      sound.playCommit();
      setRegisters(prev => ({ ...prev, rip: '0x0000000000401011', flags: '[CF=0 ZF=1 SF=0 OF=0]' }));
    } else {
      setRegisters(prev => ({ ...prev, rax: '0x000000000000003c', rip: '0x0000000000401000' }));
    }
  };

  const handleReset = () => {
    sound.playTick();
    setStepIndex(0);
    setRegisters({
      rax: '0x000000000000003c',
      rbx: '0x0000000000000000',
      rcx: '0x00007fffa9201080',
      rdx: '0x0000000000000000',
      rsi: '0x0000000000408000',
      rdi: '0x0000000000000000',
      rsp: '0x00007fffffffe4b0',
      rip: '0x0000000000401000',
      flags: '[CF=0 ZF=1 SF=0 OF=0]',
    });
  };

  return (
    <div style={{ border: '1px solid var(--hairline)', background: 'var(--grey-1)', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: 'var(--acid)', fontWeight: 700 }}>[CRUCIBLE-EMU]</span>
          <span style={{ color: 'var(--white)', fontSize: '13px' }}>USER-MODE X86-64 INSTRUCTION EMULATOR IN RUST</span>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleStep}
            style={{
              background: 'var(--acid)',
              color: 'var(--black)',
              border: 'none',
              padding: '6px 14px',
              fontSize: '11px',
              fontWeight: 700,
              cursor: 'pointer',
              letterSpacing: '0.08em',
            }}
          >
            STEP INSTRUCTION (F7) &rarr;
          </button>
          <button
            onClick={handleReset}
            style={{
              background: 'transparent',
              border: '1px solid var(--hairline-hi)',
              color: 'var(--white)',
              padding: '6px 12px',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            RESET
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '20px' }}>
        {/* Disassembly View */}
        <div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.12em', marginBottom: '8px' }}>
            DISASSEMBLY STREAM (ICED-X86 DECODER)
          </div>
          <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '12px', fontSize: '11px' }}>
            {initialInstructions.map((ins, idx) => {
              const isCurrent = idx === stepIndex;
              return (
                <div
                  key={ins.addr}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '4px 6px',
                    backgroundColor: isCurrent ? 'rgba(229, 254, 64, 0.15)' : 'transparent',
                    borderLeft: isCurrent ? '2px solid var(--acid)' : '2px solid transparent',
                  }}
                >
                  <span style={{ color: 'var(--grey-muted)' }}>{ins.addr}</span>
                  <span style={{ color: isCurrent ? 'var(--acid)' : 'var(--white)', fontWeight: isCurrent ? 700 : 400 }}>
                    {ins.mnemonic}
                  </span>
                  <span style={{ color: 'var(--grey-muted)', fontSize: '10px' }}>// {ins.desc}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Registers & Hex Dump */}
        <div>
          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.12em', marginBottom: '8px' }}>
            CPU REGISTERS (64-BIT GENERAL PURPOSE &amp; FLAGS)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', border: '1px solid var(--hairline)', background: 'var(--black)', padding: '12px', fontSize: '10px', marginBottom: '12px' }}>
            <div>RAX: <span style={{ color: 'var(--acid)' }}>{registers.rax.slice(-8)}</span></div>
            <div>RBX: <span style={{ color: 'var(--white)' }}>{registers.rbx.slice(-8)}</span></div>
            <div>RCX: <span style={{ color: 'var(--white)' }}>{registers.rcx.slice(-8)}</span></div>
            <div>RDX: <span style={{ color: 'var(--mint)' }}>{registers.rdx.slice(-8)}</span></div>
            <div>RSI: <span style={{ color: 'var(--white)' }}>{registers.rsi.slice(-8)}</span></div>
            <div>RDI: <span style={{ color: 'var(--white)' }}>{registers.rdi.slice(-8)}</span></div>
            <div>RSP: <span style={{ color: 'var(--cyan)' }}>{registers.rsp.slice(-8)}</span></div>
            <div>RIP: <span style={{ color: 'var(--acid)' }}>{registers.rip.slice(-8)}</span></div>
            <div>FLAGS: <span style={{ color: 'var(--grey-muted)' }}>{registers.flags}</span></div>
          </div>

          <div style={{ fontSize: '10px', color: 'var(--grey-muted)', letterSpacing: '0.12em', marginBottom: '8px' }}>
            VIRTUAL PAGE MEMORY DUMP
          </div>
          <div style={{ border: '1px solid var(--hairline)', background: 'var(--black)', padding: '10px', fontSize: '10px', color: 'var(--grey-muted)', lineHeight: 1.6 }}>
            {memoryDump.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
