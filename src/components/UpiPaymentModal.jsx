import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Download, Share2, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function UpiPaymentModal({ isOpen, onClose, customerName, amount }) {
  const { theme } = useTheme();
  const qrRef = useRef(null);

  if (!isOpen) return null;

  // 📝 CHANGE THIS to your business UPI ID (e.g., yourname@okaxis, shopname@ybl, phone@paytm)
  const MERCHANT_UPI_ID = "piyushkumar@okaxis"; 
  const MERCHANT_NAME = "Udhaar Book Merchant";

  // Build the official NPCI standard UPI deep link URI string
  // pa = Payment Address, pn = Payee Name, am = Amount, cu = Currency, tn = Transaction Note
  const upiUrl = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent(MERCHANT_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(`Settlement for ${customerName}`)}`;

  const downloadQR = () => {
    const svg = document.getElementById('upi-qr-svg');
    if (!svg) return;

    // Convert SVG element into a downloadable image file format blob
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = 300;
      canvas.height = 300;
      // Paint background canvas white for readability across mobile scanner glass layers
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 25, 25, 250, 250);
      
      const a = document.createElement('a');
      a.download = `${customerName}_Settlement_QR.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className={`w-full max-w-sm rounded-3xl p-6 border shadow-2xl relative flex flex-col items-center text-center ${theme.card}`}>
        
        {/* Close Button Trigger Cross */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-400 cursor-pointer"
        >
          <X size={18} />
        </button>

        <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400 px-2.5 py-1 rounded-full mb-3">
          Bhim UPI Smart Pay
        </span>

        <h3 className="text-lg font-black tracking-tight mb-0.5">Collect Outstanding Dues</h3>
        <p className="text-xs text-gray-400 mb-6">Scan to receive payment securely from {customerName}</p>

        {/* The QR Canvas Core Container */}
        <div className="p-4 bg-white rounded-2xl shadow-inner border border-gray-100 mb-4">
          <QRCodeSVG
            id="upi-qr-svg"
            value={upiUrl}
            size={200}
            level="H" // High error correction capacity layout layer
            includeMargin={false}
          />
        </div>

        {/* Requested Amount Banner Box */}
        <div className="w-full bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-700/30 rounded-2xl p-3 mb-6">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Request Amount</span>
          <h2 className="text-3xl font-black text-emerald-600 dark:text-emerald-400">₹{amount}</h2>
        </div>

        {/* Interactive Control Options */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <button
            onClick={downloadQR}
            className="flex items-center justify-center gap-1.5 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer"
          >
            <Download size={14} />
            <span>Save Image</span>
          </button>
          
          <button
            onClick={onClose}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${theme.accent}`}
          >
            <CheckCircle2 size={14} />
            <span>Done</span>
          </button>
        </div>

        <p className="text-[10px] text-gray-400 mt-4 leading-normal">
          Payments automatically process instantly into your linked bank account address directly.
        </p>
      </div>
    </div>
  );
}