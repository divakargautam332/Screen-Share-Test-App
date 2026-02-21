import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
    const [unsupported, setUnsupported] = useState(false);

    const handleStart = () => {
        if (
            !navigator.mediaDevices ||
            !navigator.mediaDevices.getDisplayMedia
        ) {
            setUnsupported(true);
            return;
        }

        navigate("/screen-test");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
            <div className="text-center max-w-md w-full">
                <h1 className="text-3xl font-bold mb-6">
                    Screen Share Test App
                </h1>

                <button
                    onClick={handleStart}
                    className="w-full bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg font-semibold"
                >
                    Start Screen Test
                </button>

                {unsupported && (
                    <p className="mt-4 text-red-400">
                        Your browser does not support screen sharing.
                        Please use Chrome or Edge.
                    </p>
                )}
            </div>
        </div>
    );
}

export default Home;