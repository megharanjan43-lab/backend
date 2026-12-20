import { useEffect, useRef, useState } from "react";
import { detect, init } from "../utils/utils";
import { useSong } from "../../home/hooks/useSong";

export default function FaceExpression() {
const videoRef = useRef(null);
const landmarkerRef = useRef(null);
const animationRef = useRef(null);
const streamRef = useRef(null);
const [expression, setExpression] = useState("Detecting...");
const [status, setStatus] = useState("Starting...");
const { handleGetSong } = useSong();


useEffect(() => {
const animation = animationRef;
const landmarker = landmarkerRef;
const video = videoRef;

init({landmarkerRef, videoRef, streamRef, setStatus});
return () => {
if (animation.current) {
cancelAnimationFrame(animation.current);
}
if (landmarker.current) {
landmarker.current.close();
}
if (video.current?.srcObject) {
video.current.srcObject
.getTracks()
.forEach((track) => track.stop());
}
};
}, []);
return (
<div style={{ textAlign: "center" }}>
<video
ref={videoRef}
style={{ width: "400px", borderRadius: "12px" }}
playsInline
muted
autoPlay
/>
<h2>{expression}</h2>
<p>{status}</p>
<button onClick={async () => {
const detectedExpression = detect({landmarkerRef, videoRef, setExpression});
if (!detectedExpression) {
  setStatus("Camera or face detector is not ready yet");
  return;
}
const normalizedExpression = detectedExpression.toLowerCase();
const mood = normalizedExpression.includes("sad")
  ? "sad"
  : normalizedExpression.includes("surprised")
    ? "surprised"
    : normalizedExpression.includes("happy")
      ? "happy"
      : null;
if (!mood) {
  setStatus("No mood detected. Try smiling or showing a clear expression.");
  return;
}
try {
  setStatus(`Finding a ${mood} song...`);
  await handleGetSong({ mood });
  setStatus(`Playing a ${mood} song`);
} catch (error) {
  setStatus(error.response?.data?.message || "Could not find a song for this mood");
}
}}>
Detect Expression
</button>
</div>
);
}
