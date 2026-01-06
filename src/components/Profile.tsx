import React from 'react';
import moment from 'moment';
import { useAccount } from '../context/usersContext';

export default function ProfileCard() {
    const { profile } = useAccount();


    const handlerCloseAccount = () => {
        localStorage.clear();
        window.location.href = "/"
    }

    if (!profile) return null;

    return (
        <div className="max-w-2xl mx-auto  h-fit  p-6 bg-gray-800 border border-gray-700 rounded-2xl shadow-xl">
            <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-[#243d56] rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                    {profile.alias.charAt(0).toUpperCase()}
                </div>

                <div className="flex flex-col">
                    <h2 className="text-2xl font-bold text-white">{profile.alias}</h2>
                    <p className="text-gray-400">{profile.email}</p>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
                <div className="p-4 bg-gray-700 rounded-xl border border-gray-600">
                    <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">
                        Fecha de Nacimiento
                    </p>
                    <p className="text-white text-lg">
                        {moment(profile.birth_date).format('LL')}
                        <span className="text-gray-400 text-sm ml-2">
                            ({moment().diff(profile.birth_date, 'years')} años)
                        </span>
                    </p>
                </div>
            </div>
            <button className='bg-red-400 w-[80%] mx-auto p-2 block cursor-pointer  rounded-3xl m-2'
                onClick={handlerCloseAccount}
            >

                Cerrar sessión
            </button>
        </div>
    );
}