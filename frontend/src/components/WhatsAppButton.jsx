import React, { useState } from 'react';
import { MessageCircle, X, Copy, Check } from 'lucide-react';

export const WhatsAppButton = () => {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const phoneNumber = '8009004666';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 z-[9999] w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 group"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={32} className="group-hover:scale-110 transition-transform" />
        <span className="absolute -top-12 right-0 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Enquiry
        </span>
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">WhatsApp Enquiry</h3>
                <p className="text-sm text-gray-600">Contact us directly</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <p className="text-sm text-gray-600 mb-3">
                Save this number and message us on WhatsApp:
              </p>
              <div className="flex items-center justify-between bg-white rounded-lg p-4 border border-gray-200">
                <span className="text-2xl font-bold text-gray-900">{phoneNumber}</span>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={18} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={18} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <p className="font-semibold text-gray-900">How to contact us:</p>
              <ol className="list-decimal list-inside space-y-2">
                <li>Copy the number above</li>
                <li>Open WhatsApp on your phone</li>
                <li>Start a new chat with this number</li>
                <li>Send us your enquiry</li>
              </ol>
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-xl">
              <p className="text-sm text-green-800">
                <span className="font-semibold">Available:</span> Mon-Sat, 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
