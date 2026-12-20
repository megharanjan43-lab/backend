 import { useEffect, useRef, useState } from "react";
import { detect,init } from "../utils/utils";
export default function FaceExpression() {
const videoRef = useRef(null);
const landmarkerRef = useRef(null);
const animationRef = useRef(null);
const streamRef = useRef(null);
const [expression, setExpression] = useState("Detecting...");


useEffect(() => {
const animation = animationRef;
const landmarker = landmarkerRef;
const video = videoRef;

init({landmarkerRef, videoRef, streamRef});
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
/>
<h2>{expression}</h2>
<button onClick={() => detect({landmarkerRef, videoRef, setExpression})}>
Detect Expression
</button>
</div>
);
}
