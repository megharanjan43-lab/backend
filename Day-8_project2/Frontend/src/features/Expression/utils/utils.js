import {
FaceLandmarker,
FilesetResolver
} from "@mediapipe/tasks-vision";

export const init = async ({landmarkerRef,videoRef,streamRef,setStatus}) => {
try {
if (!navigator.mediaDevices?.getUserMedia) {
throw new Error("Camera access is not supported. Open the app using http://localhost.");
}

setStatus("Waiting for camera permission...");
streamRef.current = await navigator.mediaDevices.getUserMedia({
video: {
facingMode: "user",
width: { ideal: 1280 },
height: { ideal: 720 }
},
audio: false
});

if (!videoRef.current) return;
videoRef.current.srcObject = streamRef.current;
await videoRef.current.play();
setStatus("Loading face detector...");

const vision = await FilesetResolver.forVisionTasks(
"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
);
landmarkerRef.current = await FaceLandmarker.createFromOptions(
vision,
{
baseOptions: {
modelAssetPath:
"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
},
outputFaceBlendshapes: true,
runningMode: "VIDEO",
numFaces: 1
}
);
setStatus("Detecting...");
} catch (error) {
let message = error.message || "Camera could not be opened";
if (error.name === "NotAllowedError") {
message = "Camera permission denied. Allow camera access in Chrome site settings.";
} else if (error.name === "NotFoundError") {
message = "No camera device was found.";
} else if (error.name === "NotReadableError") {
message = "The camera is busy or unavailable.";
}
setStatus(message);
console.error("FaceExpression initialization failed:", error);
}
};
export const detect = ({landmarkerRef,videoRef,setExpression}) => {
if (!landmarkerRef.current || !videoRef.current) return;
const results = landmarkerRef.current.detectForVideo(
videoRef.current,
performance.now()
);
if (results.faceBlendshapes?.length > 0) {
const blendshapes = results.faceBlendshapes[0].categories;
const getScore = (name) =>
blendshapes.find((b) => b.categoryName === name)?.score || 0;
const smileLeft = getScore("mouthSmileLeft");
const smileRight = getScore("mouthSmileRight");
const jawOpen = getScore("jawOpen");
const browUp = getScore("browInnerUp");
const frownLeft = getScore("mouthFrownLeft");
const frownRight = getScore("mouthFrownRight");
let currentExpression = "Neutral";
if (smileLeft > 0.5 && smileRight > 0.5) {
currentExpression = "Happy 😄";
} else if (jawOpen > 0.2 && browUp > 0.2) {
currentExpression = "Surprised 😲";
} else if (frownLeft > 0.001 && frownRight > 0.001) {
currentExpression = "Sad 😢";
}
setExpression(currentExpression);
return currentExpression;
}
setExpression("Neutral");
return "Neutral";
// animationRef.current = requestAnimationFrame(detect);
};