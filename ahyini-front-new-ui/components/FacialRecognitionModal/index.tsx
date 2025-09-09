import * as faceapi from "face-api.js";
import { useTranslation } from "next-i18next";
import * as React from "react";
import { toast } from "react-toastify";
import { redirectedAfterLogin } from "../../lib/apolloVars";

export default function FacialRecognitionModal({
  setModalState,
}: {
  setModalState: Function;
}) {
  const { t } = useTranslation("common");

  const [modelsLoaded, setModelsLoaded] = React.useState(false);
  const [captureVideo, setCaptureVideo] = React.useState(false);
  const [intervalId, setIntervalId] = React.useState<any>();
  const videoRef: any = React.useRef();
  const videoHeight: any = 480;
  const videoWidth: any = 640;
  const canvasRef: any = React.useRef();

  React.useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";

      Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      ]).then(async () => {
        await setModelsLoaded(true);
        startVideo();
        setTimeout(() => {
          closeWebcam();
          setModalState(false);
          redirectedAfterLogin(false);
          toast.success(t("operationSuccessful"));
        }, 5000);
      });
    };
    if (!modelsLoaded) loadModels();

    return () => {
      clearInterval(intervalId);
    };
  }, [intervalId]);

  const startVideo = () => {
    setCaptureVideo(true);
    navigator.mediaDevices
      .getUserMedia({ video: { width: 300 } })
      .then((stream) => {
        let video: any = videoRef.current;
        video.srcObject = stream;
        video.play();
      })
      .catch((err) => {
        console.error("error:", err);
      });
  };

  const handleVideoOnPlay = () => {
    const detectionInterval = setInterval(async () => {
      if (videoRef.current.readyState !== 4) return;
      if (canvasRef && canvasRef.current) {
        canvasRef.current.innerHTML = faceapi.createCanvasFromMedia(
          videoRef.current
        );
        const displaySize = {
          width: canvasRef.current.offsetWidth,
          height: videoHeight,
        };

        faceapi.matchDimensions(canvasRef.current, displaySize);

        const detections = await faceapi
          .detectAllFaces(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions()
          )
          .withFaceLandmarks();

        const resizedDetections: any = faceapi.resizeResults(
          detections,
          displaySize
        );
        canvasRef &&
          canvasRef.current &&
          canvasRef.current
            .getContext("2d")
            .clearRect(0, 0, videoWidth, videoHeight);
        canvasRef &&
          canvasRef.current &&
          faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
        canvasRef &&
          canvasRef.current &&
          faceapi.draw.drawFaceLandmarks(canvasRef.current, resizedDetections);
        canvasRef && canvasRef.current;
      }
    }, 100);
    setIntervalId(detectionInterval);
  };

  const closeWebcam = () => {
    videoRef.current.pause();
    videoRef.current.srcObject.getTracks()[0].stop();
    setCaptureVideo(false);
  };

  return (
    <div>
      {captureVideo ? (
        modelsLoaded ? (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                padding: "10px",
              }}
            >
              <video
                ref={videoRef}
                height={videoHeight}
                width={videoWidth}
                onPlay={handleVideoOnPlay}
                style={{ borderRadius: "10px", maxWidth: "100%" }}
              />
              <canvas
                ref={canvasRef}
                style={{ position: "absolute", width: "90%" }}
              />
            </div>
          </div>
        ) : (
          <div>loading...</div>
        )
      ) : null}
    </div>
  );
}
