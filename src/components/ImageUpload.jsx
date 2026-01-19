import { useRef, useState } from "react";

export default function ImageUpload({
  onPickFile,
  onClearFile,
  onAnalyze,
  canAnalyze,
  loading,
  fileName
}) {
  const ref = useRef(null);

  const [imagePreview, setImagePreview] = useState(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });

  const handlePickFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const img = new Image();
      img.onload = () =>
        setImageDimensions({ width: img.width, height: img.height });
      img.src = evt.target.result;
      setImagePreview(evt.target.result);
    };
    reader.readAsDataURL(file);

    onPickFile(e); // ✅ CALL PARENT
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();

    setImagePreview(null);
    setImageDimensions({ width: 0, height: 0 });

    if (ref.current) ref.current.value = "";

    onClearFile?.(); // ✅ CALL PARENT
  };

  const maxWidth = 500;
  let boxHeight = 54;
  if (imageDimensions.width && imageDimensions.height) {
    boxHeight = Math.min(
      maxWidth * (imageDimensions.height / imageDimensions.width),
      600
    );
  }

  return (
    <>
      <input
        ref={ref}
        className="fileHidden"
        type="file"
        accept="image/*,.webp,.tif,.tiff,.bmp,.ico"
        onChange={handlePickFile}
      />

      <button
        type="button"
        className="uploadBox"
        onClick={() => ref.current?.click()}
        style={{
          height: imagePreview ? `${boxHeight}px` : "54px",
          transition: "height 0.3s ease"
        }}
      >
        {imagePreview ? (
          <div className="previewWrapper">
            <img src={imagePreview} className="uploadPreview" alt="Preview" />
            <button
              type="button"
              className="removeImageBtn"
              onClick={handleRemoveImage}
            >
              ✕
            </button>
          </div>
        ) : (
          <span className="uploadText">{fileName || "Choose Image"}</span>
        )}
      </button>

      <button
        className="primaryBtn"
        type="button"
        onClick={onAnalyze}
        disabled={!canAnalyze}
      >
        {loading ? "Analyzing..." : "Analyze Image"}
      </button>
    </>
  );
}
