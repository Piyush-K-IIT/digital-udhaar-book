import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Eye, EyeOff, RefreshCw } from 'lucide-react';

export default function PinLock({ onUnlock }) {
  const [pin, setPin] = useState(['', '', '', '']);
  const [isSetup, setIsSetup] = useState(false);
  const [confirmPin, setConfirmPin] = useState(['', '', '', '']);
  const [isConfirming, setIsConfirming] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if a PIN has already been configured by the merchant
    const savedPin = localStorage.getItem('udhaar-merchant-pin');
    if (!savedPin) {
      setIsSetup(true);
    }
  }, []);

  const handleInput = (value, index, isConfirmation = false) => {
    if (isNaN(value)) return; // Only allow numerical digits

    const currentPin = isConfirmation ? confirmPin : pin;
    const setTargetPin = isConfirmation ? setConfirmPin : setPin;

    const newPin = [...currentPin];
    newPin[index] = value.substring(value.length - 1); // Keep the last entered character
    setTargetPin(newPin);
    setError('');

    // Automatically shift focus to the next input box
    if (value && index < 3) {
      const nextInput = document.getElementById(
        `${isConfirmation ? 'confirm-' : 'pin-'}input-${index + 1}`
      );
      nextInput?.focus();
    }
  };

  const handleKeyDown = (e, index, isConfirmation = false) => {
    // Shift focus backwards on Backspace
    if (e.key === 'Backspace') {
      const currentPin = isConfirmation ? confirmPin : pin;
      if (!currentPin[index] && index > 0) {
        const prevInput = document.getElementById(
          `${isConfirmation ? 'confirm-' : 'pin-'}input-${index - 1}`
        );
        prevInput?.focus();
      }
    }
  };

  const handleVerifyOrSave = (e) => {
    e.preventDefault();
    const enteredPinStr = pin.join('');

    if (enteredPinStr.length < 4) {
      setError('Please enter a complete 4-digit PIN');
      return;
    }

    if (isSetup) {
      if (!isConfirming) {
        setIsConfirming(true);
        setTimeout(() => document.getElementById('confirm-input-0')?.focus(), 50);
      } else {
        const confirmPinStr = confirmPin.join('');
        if (enteredPinStr !== confirmPinStr) {
          setError('PINs do not match! Try resetting.');
          setConfirmPin(['', '', '', '']);
          setIsConfirming(false);
          setPin(['', '', '', '']);
          setTimeout(() => document.getElementById('pin-input-0')?.focus(), 50);
        } else {
          localStorage.setItem('udhaar-merchant-pin', enteredPinStr);
          onUnlock();
        }
      }
    } else {
      const savedPin = localStorage.getItem('udhaar-merchant-pin');
      if (enteredPinStr === savedPin) {
        onUnlock();
      } else {
        setError('Incorrect security PIN. Please try again.');
        setPin(['', '', '', '']);
        document.getElementById('pin-input-0')?.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6 backdrop-blur-md">
      <div className="w-full max-w-md p-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col items-center text-center">
        
        {/* Animated Security Shield Icon */}
        <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 text-blue-500 mb-6 animate-bounce">
          {isSetup ? <Unlock size={32} /> : <Lock size={32} />}
        </div>

        <h2 className="text-xl font-black tracking-tight mb-2">
          {isSetup 
            ? isConfirming ? 'Confirm Your Security PIN' : 'Set Up Merchant PIN'
            : 'Udhaar Book Locked'}
        </h2>
        <p className="text-xs text-slate-400 max-w-xs mb-6">
          {isSetup 
            ? 'Create a secure 4-digit master key to safeguard your transaction ledgers on this device.'
            : 'Please input your authorization security key credentials to access financial books.'}
        </p>

        <form onSubmit={handleVerifyOrSave} className="w-full space-y-6">
          {/* Digit Inputs Segment */}
          <div className="flex justify-center gap-3">
            {[0, 1, 2, 3].map((index) => (
              <input
                key={index}
                id={`${isConfirming ? 'confirm-' : 'pin-'}input-${index}`}
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                pattern="[0-9]*"
                value={isConfirming ? confirmPin[index] : pin[index]}
                onChange={(e) => handleInput(e.target.value, index, isConfirming)}
                onKeyDown={(e) => handleKeyDown(e, index, isConfirming)}
                className="w-14 h-14 text-center text-xl font-black bg-slate-800/80 border-2 border-slate-700 focus:border-blue-500 rounded-xl focus:outline-none transition-all shadow-inner text-slate-50"
                autoFocus={index === 0}
              />
            ))}
          </div>

          {/* Visibility and Reset Helpers */}
          <div className="flex items-center justify-between px-2 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => setShowPin(!showPin)}
              className="flex items-center gap-1.5 hover:text-slate-200 cursor-pointer"
            >
              {showPin ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showPin ? 'Hide' : 'Show'} PIN</span>
            </button>

            {!isSetup && (
              <button
                type="button"
                onClick={() => {
                  if(window.confirm("Are you sure you want to clear your PIN? This will log you out out for safety.")) {
                    localStorage.removeItem('udhaar-merchant-pin');
                    window.location.reload();
                  }
                }}
                className="flex items-center gap-1 hover:text-red-400 cursor-pointer"
              >
                <RefreshCw size={12} />
                <span>Reset PIN</span>
              </button>
            )}
          </div>

          {error && <p className="text-xs font-semibold text-red-400 tracking-wide animate-pulse">{error}</p>}

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 active:scale-[0.98] transition cursor-pointer text-sm"
          >
            {isSetup ? isConfirming ? 'Activate Lock' : 'Continue' : 'Unlock Ledger'}
          </button>
        </form>
      </div>
    </div>
  );
}