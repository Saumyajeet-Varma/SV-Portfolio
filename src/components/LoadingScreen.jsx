import { useEffect } from "react";

const LoadingScreen = ({ onFinish }) => {

    useEffect(() => {

        const timer = setTimeout(() => {
            onFinish();
        }, 3000);

        return () => clearTimeout(timer);

    }, [onFinish]);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-black">

            <div className="backdrop-blur-xl bg-white/30 dark:bg-white/5 
                            border border-white/20 rounded-3xl 
                            px-10 py-8 shadow-2xl text-center">

                <h1 className="text-3xl font-semibold text-black dark:text-white">
                    Samm.dev
                </h1>

                <div className="mt-4 flex justify-center">
                    <div className="w-10 h-10 border-4 border-orange-500 
                                    border-t-transparent rounded-full animate-spin" />
                </div>

                <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                    Loading Portfolio...
                </p>

            </div>

        </div>
    );
};

export default LoadingScreen;