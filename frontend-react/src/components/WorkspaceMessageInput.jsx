import React, { useState } from 'react';

const WorkspaceMessageInput = () => {
  const [message, setMessage] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Dispatching message:', message);
      // Add dispatch logic here
      setMessage('');
    }
  };

  return (
    <div className="p-4 bg-white border-t border-gray-200">
      <form onSubmit={handleSend} className="flex items-end gap-2">
        <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
          <textarea
            className="w-full max-h-32 min-h-[44px] p-3 bg-transparent outline-none resize-none text-sm text-gray-800"
            placeholder="Type your message... Type '@' to link an ERP document."
            rows={1}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="h-11 px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition flex items-center justify-center flex-shrink-0"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default WorkspaceMessageInput;