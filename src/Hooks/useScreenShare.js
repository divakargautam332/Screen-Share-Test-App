import { useState, useCallback, useEffect } from "react";

export default function useScreenShare() {
    const [status, setStatus] = useState("idle");
    const [stream, setStream] = useState(null);
    const [metadata, setMetadata] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    // Cleanup helper
    const cleanup = useCallback((activeStream) => {
        const target = activeStream || stream;

        if (target && typeof target.getTracks === "function") {
            target.getTracks().forEach((track) => track.stop());
        }
    }, [stream]);

    const stopScreenShare = useCallback(() => {
        cleanup();
        setStream(null);
        setMetadata(null);
        setStatus("ended");
    }, [cleanup]);

    const resetState = useCallback(() => {
        setStatus("idle");
        setStream(null);
        setMetadata(null);
        setErrorMessage("");
    }, []);

    const startScreenShare = useCallback(async () => {
        try {
            setStatus("requesting");
            setErrorMessage("");

            const mediaStream = await navigator.mediaDevices.getDisplayMedia({
                video: { frameRate: { ideal: 30 } },
                audio: false,
            });

            const videoTrack = mediaStream.getVideoTracks()[0];
            const settings = videoTrack.getSettings();

            setMetadata({
                width: settings.width,
                height: settings.height,
                displaySurface: settings.displaySurface || "Not available",
            });

            // Detect manual stop
            videoTrack.onended = () => {
                cleanup(mediaStream);
                setStream(null);
                setMetadata(null);
                setStatus("ended");
            };

            setStream(mediaStream);
            setStatus("granted");

        } catch (error) {
            if (error.name === "AbortError") {
                setStatus("cancelled");
            } else if (error.name === "NotAllowedError") {
                setStatus("denied");
            } else {
                setStatus("error");
                setErrorMessage("Unexpected error occurred.");
            }
        }
    }, [cleanup]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            cleanup();
        };
    }, [cleanup]);

    return {
        status,
        stream,
        metadata,
        errorMessage,
        startScreenShare,
        stopScreenShare,
        resetState,
    };
}