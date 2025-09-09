import html2canvas from "html2canvas";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { CirclePicker, ColorResult, SketchPicker } from "react-color";
import { toast } from "react-toastify";
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import { SUBMIT_COLORING } from "../../graphql/mutations/games";
import { GET_COLORING } from "../../graphql/queries/games";
import extractColorsFromImage from "../../helpers/extractColorsFromImage";
import { coloringSubmitted } from "../../lib/apolloVars";
import eraserIcon from "../../public/img/eraser-icon.png";
import spinner from "../../public/img/spinner.gif";
import trashIcon from "../../public/img/trash-icon.png";
import undoIcon from "../../public/img/undo-icon.png";
import CanvasDraw from "../DrawOnCanvas";
import styles from "./ColoringModal.module.scss";

const ColoringModal = ({
  id,
  setModalState,
}: {
  id: number | null;
  setModalState: any;
}) => {
  const { t } = useTranslation("common");
  const [brushColor, setBrushColor] = useState<any>("rgba(0,0,0,0.7)");
  const [brushSize, setBrushSize] = useState(10);
  const [timeSpent, setTimeSpent] = useState(0);
  const canvasRef = useRef<any>();
  const [saveableCanvas, setSaveableCanvas] = useState<any>(null);
  const [eraser, setEraser] = useState(false);
  const defaultColors = [
    "rgba(0,0,0,0.7)",
    "rgba(250,0,0,0.7)",
    "rgba(0,255,0,0.7)",
    "rgba(0,0,255,0.7)",
    "rgba(255,255,0,0.7)",
  ];
  const [colorPalette, setColorPalette] = useState<any>([]);
  const isColoringSubmitted = useReactiveVar(coloringSubmitted);
  const [submittingColoring, setSubmittingColoring] = useState(false);
  const [submitColoring, { loading: submitLoading }] =
    useMutation(SUBMIT_COLORING);

  const { loading, data } = useQuery(GET_COLORING, {
    variables: { id },
  });

  const onColorChanged = (color: ColorResult) => {
    setEraser(false);
    setBrushColor(
      `rgba(${color.rgb.r},${color.rgb.g},${color.rgb.b},${
        colorPalette.includes(color.hex.toUpperCase()) ? 0.7 : color.rgb.a
      })`
    );
  };
  const handleSubmitColoring = () => {
    setSubmittingColoring(true);
    html2canvas(canvasRef.current, {
      useCORS: true,
    }).then(function (canvas) {
      var url = canvas.toDataURL("image/jpeg");
      fetch(url)
        .then((res) => res.blob())
        .then((blob) => {
          submitColoring({
            variables: {
              coloring_id: data.coloringById.id,
              img_result: blob,
              duration: timeSpent,
            },
            onCompleted: (data) => {
              toast.success(data.playColoring);
              coloringSubmitted(true);
              setModalState(false);
            },
          });
        });
    });
  };
  useEffect(() => {
    coloringSubmitted(false);
    let intervalId = setInterval(() => {
      setTimeSpent((time) => time + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div>
      {loading ? (
        <div className="spinner">
          <Image src={spinner} alt="spinner"></Image>
        </div>
      ) : (
        <div>
          <div className={styles.wrapper}>
            <div className={styles.afterImgWrapper}>
              <div className={styles.afterImg} id="colored-img">
                <Image
                  src={data?.coloringById.img_after}
                  alt="colored_img"
                  layout="fill"
                  objectFit="contain"
                  onLoadingComplete={async () => {
                    const palette: any = await extractColorsFromImage();
                    setColorPalette(palette);
                  }}
                ></Image>
              </div>
              <p className={styles.label}>{t("after")}</p>
            </div>
            <div className={styles.drawArea} ref={canvasRef}>
              <CanvasDraw
                ref={(canvasDraw) => setSaveableCanvas(canvasDraw)}
                brushColor={brushColor}
                brushRadius={brushSize}
                erase={eraser}
                hideGrid={true}
                enablePanAndZoom
                lazyRadius={6}
                imgSrc={data.coloringById.img_before}
              ></CanvasDraw>
              <p className={styles.label}>{t("before")}</p>
            </div>
            <div className={styles.toolbox}>
              <div className={styles.colorPicker}>
                <CirclePicker
                  colors={[...defaultColors, ...colorPalette]}
                  color={brushColor}
                  onChange={onColorChanged}
                  circleSize={40}
                />
              </div>
              <div className={styles.buttonsWrapper}>
                <span
                  className={styles.toolBtn}
                  onClick={() => {
                    saveableCanvas.undo();
                  }}
                >
                  <Image
                    src={undoIcon}
                    width={30}
                    height={30}
                    alt="undo"
                  ></Image>
                </span>
                <span
                  className={styles.toolBtn}
                  onClick={() => {
                    saveableCanvas.clear();
                  }}
                >
                  <Image
                    src={trashIcon}
                    width={30}
                    height={30}
                    alt="undo"
                  ></Image>
                </span>
                <span
                  className={`${styles.toolBtn} ${eraser ? styles.active : ""}`}
                  onClick={() => {
                    setEraser(!eraser);
                  }}
                >
                  <Image
                    src={eraserIcon}
                    width={30}
                    height={30}
                    alt="undo"
                  ></Image>
                </span>
                <input
                  onChange={(e) => setBrushSize(parseInt(e.target.value, 10))}
                  type="range"
                  min="1"
                  max="100"
                  value={brushSize}
                  id="myRange"
                />
              </div>
            </div>
          </div>
          <button
            disabled={
              submitLoading || submittingColoring || isColoringSubmitted
            }
            className={`btn ${styles.submitBtn}`}
            onClick={handleSubmitColoring}
          >
            {t("button.send")}
          </button>
        </div>
      )}
    </div>
  );
};
export default ColoringModal;
