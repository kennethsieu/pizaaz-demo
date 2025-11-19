import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";

const baseStyle: React.CSSProperties = {
  padding: "20px",
  border: "2px dashed #4F86F7",
  backgroundColor: "#f5f8ff",
  borderRadius: "8px",
  textAlign: "center",
  cursor: "pointer",
  marginBottom: "15px",
  height: "20vh",
  fontSize: "2vw"
};

interface FileUploadControllerProps {
  onFileReady: (file: File, url: string) => void;
}

export default function FileUploadController({
  onFileReady,
}: FileUploadControllerProps) {
  const [fileToProcess, setFileToProcess] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);

  // Drop handler
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFileToProcess(acceptedFiles[0]);
      setImagePreviewUrl(null);
    }
  }, []);

  // Process handler
  const handleProcessImage = () => {
    if (!fileToProcess) {
      alert("Please drop an image first.");
      return;
    }

    const url = URL.createObjectURL(fileToProcess);
    setImagePreviewUrl(url);
    onFileReady(fileToProcess, url);
  };

  // Cleanup old previews
  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  // Dropzone config
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: false,
  });

  return (
    <div>
      <div {...getRootProps({ style: baseStyle })}>
        <input {...getInputProps()} />
        <p>🖼️ Drag 'n' drop an image here</p> 
        <p style = {{fontSize: "2vh"}}> Or press design to use default pizaaz logo</p>
        {fileToProcess && (
          <p style={{ color: "#007bff", fontWeight: "bold" }}>
            Ready to process: {fileToProcess.name}
          </p>
        )}
      </div>

      <button
        onClick={handleProcessImage}
        disabled={!fileToProcess}
        style={{
          padding: "10px 20px",
          fontSize: "2vh",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          width: "10vw",
          height: "5vh",
          
        }}
      >
        Upload
      </button>

      {imagePreviewUrl && (
        <div style={{ marginTop: "20px" }}>
          <h4>Local Preview:</h4>
          <img
            src={imagePreviewUrl}
            alt="Processed Preview"
            style={{
              maxWidth: "100%",
              maxHeight: "200px",
              objectFit: "contain",
            }}
          />
        </div>
      )}
    </div>
  );
}
