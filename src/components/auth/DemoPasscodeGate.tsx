import React, { useState, useRef, useEffect } from 'react';
import { Shield, Lock } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';

export const DemoPasscodeGate: React.FC = () => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '']);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const refs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const login = useAuthStore((s) => s.login);
  const unlockDemo = useAuthStore((s) => s.unlockDemo);

  useEffect(() => {
    refs[0].current?.focus();
  }, []);

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const cleanValue = value.slice(-1);
    const newDigits = [...digits];
    newDigits[index] = cleanValue;
    setDigits(newDigits);

    if (cleanValue && index < 3) {
      refs[index + 1].current?.focus();
    }

    const completedDigits = newDigits.join('');
    if (completedDigits.length === 4) {
      if (completedDigits === '1111') {
        login('system_admin');
        unlockDemo();
        toast.success('Access Granted (Demo Mode)');
      } else {
        setIsShaking(true);
        toast.error('Invalid passcode. Try: 1111');
        setTimeout(() => {
          setDigits(['', '', '', '']);
          setIsShaking(false);
          refs[0].current?.focus();
        }, 600);
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const newDigits = [...digits];
      newDigits[index - 1] = '';
      setDigits(newDigits);
      refs[index - 1].current?.focus();
    }
  };

  return (
    <div className="min-screen w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-primary-950 p-4">
      <div className={`w-full max-w-md p-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl text-center transform transition-transform duration-300 ${isShaking ? 'animate-bounce' : ''}`}>
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-500/20 text-primary-400 mb-6 border border-primary-500/30">
          <Shield size={32} />
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">CARE+ ERP</h1>
        <p className="text-slate-300 font-medium mb-8">Demo Access — Enter Passcode</p>
        
        <div className="flex justify-center gap-4 mb-8">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={refs[idx]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-14 h-14 text-center text-2xl font-bold bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 transition-all shadow-inner"
            />
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 text-slate-400 text-sm bg-black/20 py-2.5 px-4 rounded-xl border border-white/5">
          <Lock size={16} />
          <span>Hint: Enter <strong>1111</strong> to unlock the presentation state</span>
        </div>
      </div>
    </div>
  );
};