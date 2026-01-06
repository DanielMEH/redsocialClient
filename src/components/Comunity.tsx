import React, { useEffect } from 'react';
import moment from 'moment';
import 'moment/locale/es';
import NumberFlow from '@number-flow/react';
import { useAccount } from '../context/usersContext';
import ProfileCard from './Profile';
import CreatePost from './CreatePublication';

export default function Comunity() {
    const { posts, getPosts, handleLike, getProfile, loading } = useAccount();


    useEffect(() => {
        getPosts();
        getProfile();

    }, []);

    if (loading && posts.length === 0) {
        return <div className="text-center p-10">Cargando publicaciones...</div>;
    }

    return (
        <>
            <div className="flex w-full max-w-4xl gap-2 mx-auto ">




                <div className="flex overflow-auto flex-col gap-4 p-4 bg-gray-900 min-h-screen">

                    {posts.map((post) => (
                        <div key={post.post_id} className="container  border bg-gray-700 rounded-2xl p-2 shadow-sm">
                            <div className="flex items-center mb-2">
                                <div className="w-12 h-12 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    {post.author.alias.charAt(0).toUpperCase()}
                                </div>
                                <div className='ml-3 flex flex-col'>
                                    <span className='font-bold text-white-800'>{post.author.alias}</span>
                                    <span className='text-xs text-white-500'>
                                        {moment(post.created_at).fromNow()}
                                    </span>
                                </div>
                            </div>

                            <div className="mb-3">
                                <p className='text-white-700 text-lg leading-relaxed'>
                                    {post.message}
                                </p>
                            </div>

                            <button
                                onClick={() => handleLike(post.post_id, post.author.user_id)}
                                className='flex items-center space-x-2 bg-gray-700 border border-gray-600 rounded-full px-4 py-1.5 cursor-pointer hover:bg-gray-600 transition-all active:scale-90 group'
                            >
                                <span className='font-bold text-blue-400'>
                                    <NumberFlow
                                        value={post.likes_count}
                                        format={{ notation: 'compact' }}
                                    />
                                </span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.8"
                                    stroke="currentColor"
                                    className="w-5 h-5 text-blue-500 group-hover:fill-blue-500 transition-all"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V2.75a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
                <div className='gap-3 flex flex-col '>
                    <ProfileCard />
                    <CreatePost />
                </div>
            </div>
        </>
    );
}