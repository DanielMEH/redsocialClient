
export default function Header() {
    return (
        <>
            <div className="  overflow-hidden  w-full">

                <div className="relative  mx-auto p-2   flex justify-between items-center text-center">

                    <div>
                        <h1 className="text-5xl lg:text-3xl font-extrabold tracking-tight text-white mb-6">
                            Interactua con personas del <span></span>
                            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Mundo.
                            </span>
                        </h1>

                    </div>


                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25">
                            Exprolar
                        </button>
                        <button className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all">
                            Publicaciones
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
