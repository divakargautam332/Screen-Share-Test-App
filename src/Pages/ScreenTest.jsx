import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useScreenShare from "../Hooks/useScreenShare";
import Button from "../Components/Button";

export default function ScreenTest() {
    const navigate = useNavigate();
    const videoRef = useRef(null);

    const {
        status,
        stream,
        metadata,
        errorMessage,
        startScreenShare,
        stopScreenShare,
        resetState,
    } = useScreenShare();

    const isSupported =
        typeof navigator !== "undefined" &&
        navigator.mediaDevices &&
        navigator.mediaDevices.getDisplayMedia;

    // Attach stream to video
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.srcObject = stream || null;
        }
    }, [stream]);

    // 🔥 Auto-reset after denied/cancelled
    useEffect(() => {
        if (status === "denied" || status === "cancelled") {
            const timer = setTimeout(() => {
                resetState();
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [status, resetState]);

    const handleRetry = () => {
        resetState();
        startScreenShare();
    };

    const showRetry =
        ["ended", "error"].includes(status);

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 text-center">
            <h1 className="text-3xl font-bold mb-6">Screen Test</h1>

            {!isSupported && (
                <p className="text-yellow-400">
                    Screen sharing is not supported on this device/browser.
                </p>
            )}

            <p className="font-semibold mb-2">Status: {status}</p>

            {/* Loading state */}
            {status === "requesting" && (
                <div className="flex flex-col items-center mb-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mb-2"></div>
                    <p className="text-gray-300">
                        Waiting for permission... Please select a screen.
                    </p>
                </div>
            )}

            {/* Cancelled */}
            {status === "cancelled" && (
                <p className="text-yellow-400 mb-4">
                    You cancelled the screen selection.
                </p>
            )}

            {/* Denied */}
            {status === "denied" && (
                <p className="text-red-400 mb-4">
                    Permission denied. Please allow access to continue.
                </p>
            )}

            {/* Error */}
            {status === "error" && (
                <p className="text-red-400 mb-4">
                    {errorMessage}
                </p>
            )}

            {/* Start button */}
            {status === "idle" && isSupported && (
                <Button
                    onClick={startScreenShare}
                    disabled={status === "requesting"}
                >
                    Start Screen Share
                </Button>
            )}

            {/* Live preview */}
            {stream && (
                <>
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full max-w-4xl border rounded mt-6"
                    />

                    <div className="mt-4 text-sm text-gray-300">
                        <p>Resolution: {metadata?.width} x {metadata?.height}</p>
                        <p>Display Type: {metadata?.displaySurface}</p>
                        <p className="text-green-400 mt-2">
                            Screen stream active
                        </p>
                    </div>

                    <div className="mt-4">
                        <Button variant="danger" onClick={stopScreenShare}>
                            Stop Screen Share
                        </Button>
                    </div>
                </>
            )}

            {/* Retry flow only for ended/error */}
            {showRetry && (
                <div className="mt-6 flex flex-wrap gap-4 justify-center">
                    <Button onClick={handleRetry}>
                        Retry Screen Test
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={() => navigate("/")}
                    >
                        Back to Home
                    </Button>
                </div>
            )}
        </div>
    );
}