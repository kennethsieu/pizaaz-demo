import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';

// Basic styling (simplified)
const baseStyle = { 
    padding: '20px', 
    border: '2px dashed #4F86F7', 
    backgroundColor: '#f5f8ff',
    borderRadius: '8px',
    textAlign: 'center', 
    cursor: 'pointer',
    marginBottom: '15px' 
};

/**
 * @param {function(File, string): void} onFileReady - Callback function 
 * that receives the original File object and the blob URL.
 */
function FileUploadController({ onFileReady }) {
  const [fileToProcess, setFileToProcess] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);

  // 1. Drop Zone Handler: ONLY saves the file object
  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) {
      setFileToProcess(acceptedFiles[0]);
      setImagePreviewUrl(null); // Clear any old preview
    }
  }, []);

  // 2. Button Handler: Generates the blob URL and passes data to the parent
  const handleProcessImage = () => {
    if (fileToProcess) {
      // 2a. Generate the blob URL
      const url = URL.createObjectURL(fileToProcess);
      setImagePreviewUrl(url); 

      // 2b. Call the parent's callback function with both the File and the URL
      onFileReady(fileToProcess, url);
    } else {
      alert("Please drop an image first.");
    }
  };

  // 3. Cleanup: Revoke the old URL whenever the imagePreviewUrl changes
  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
        // NOTE: This cleanup revokes the *previous* URL, but the *current*
        // URL is passed to the parent, so the parent is responsible for its final cleanup.
      }
    };
  }, [imagePreviewUrl]);

  // Drop zone configuration
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });

  return (
    <div>
      <div {...getRootProps({ style: baseStyle })}>
        <input {...getInputProps()} />
        <p>🖼️ Drag 'n' drop an image here</p>
        {fileToProcess && (
          <p style={{ color: '#007bff', fontWeight: 'bold' }}>
            Ready to process: {fileToProcess.name}
          </p>
        )}
      </div>

      <button 
        onClick={handleProcessImage} 
        disabled={!fileToProcess} 
        style={{ padding: '10px 20px', fontSize: '16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
      >
        Upload
      </button>

      {/* Image Preview (This component still shows the preview for immediate feedback) */}
      {imagePreviewUrl && (
        <div style={{ marginTop: '20px' }}>
          <h4>Local Preview:</h4>
          <img 
            src={imagePreviewUrl} 
            alt="Processed Preview" 
            style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'contain' }}
            // We use onLoad to revoke the URL *after* the image is displayed, 
            // but since the parent also holds this URL, we rely on the parent 
            // for the final cleanup.
          />
        </div>
      )}
    </div>
  );
}

export default FileUploadController;