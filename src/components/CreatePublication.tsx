import React, { useState } from 'react';
import { useAccount } from '../context/usersContext';

export default function CreatePost() {
    const [message, setMessage] = useState('');
    const { handleCreatePost, loading, profile } = useAccount();

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        const result = await handleCreatePost(message);
        console.log(result)
    };

    return (
        <div className="w-full max-w-2xl mx-auto sticky top-2 bg-gray-800 border border-gray-700 rounded-2xl p-4 shadow-lg mb-6">
            <form onSubmit={onSubmit}>
                <div className="flex gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold">
                        {profile?.alias.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="¿Qué estás pensando?"
                        className="w-full bg-gray-700 border border-gray-600 rounded-xl p-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none h-24 transition-all"
                    />
                </div>
                <div className="flex justify-end mt-3">
                    <button
                        type="submit"
                        disabled={loading || !message.trim()}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-xl transition-colors shadow-lg"
                    >
                        {loading ? 'Publicando...' : 'Publicar'}
                    </button>
                </div>
            </form>
        </div>
    );
}