import { useState, Fragment } from 'react';
import FileUploadController from './Upload'; // Assuming your controller is here
import Gallery from './Gallery'; 
import DEFAULT_IMAGE_URL from '../assets/logo.png'; 

function ParentApp() {
  // State to hold the URL passed to the Gallery component. 
  // It starts with the default image.
  const [galleryImageUrl, setGalleryImageUrl] = useState(DEFAULT_IMAGE_URL);
  
  // State to control the visibility of the upload area
  const [isUploadVisible, setIsUploadVisible] = useState(true);

  // We don't need to track the File object separately unless you need to upload it later.
  // We'll focus on the URL for the gallery.
  
  // This is the callback function passed to the FileUploadController
  const handleFileReady = (_file: File, blobUrl: string) => {
    // When a file is successfully processed, update the state with the new blob URL
    setGalleryImageUrl(blobUrl);
    console.log('Using uploaded image blob URL:', blobUrl);
  };

  // The custom "Next" button logic
  const handleNextStep = () => {
    // This button can now ALWAYS be pressed!
    console.log(`Moving to next step with URL: ${galleryImageUrl}`);
    
    // Example logic for the next step:
    // 1. You could hide the upload area if it's visible
    setIsUploadVisible(false);

    // 2. You would likely navigate, show a new section, or open a modal here.
    
  };

  return (
    <div>

      {isUploadVisible && (
        <FileUploadController onFileReady={handleFileReady} />
      )}
      
      {/* Button to hide the upload area and revert to the default image */}
      {isUploadVisible && galleryImageUrl !== DEFAULT_IMAGE_URL && (
        <button 
            onClick={() => {
                setGalleryImageUrl(DEFAULT_IMAGE_URL); // Revert to default
                setIsUploadVisible(false); // Hide the dropzone
            }}
            style={{ margin: '10px 0', padding: '8px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
            Skip/Remove Upload
        </button>
      )}
    
      {isUploadVisible && (
      <Fragment>
        <div style={{ fontSize: "3vh" }}>
          <p>
            Current Image Source: 
            <strong>{galleryImageUrl === DEFAULT_IMAGE_URL ? 'Default Logo' : 'User Upload'}</strong>
          </p>
        </div>
        <button 
            onClick={handleNextStep} 
            style={{ 
                padding: '12px 25px', 
                fontSize: '3vh', 
                background: '#28a745', 
                color: 'white', 
                border: 'none', 
                borderRadius: '5px', 
                cursor: 'pointer', 
                width: "20vw",
                height: "10vh"
            }}
        >
            Design
        </button>
      </Fragment>
      )}

    
        {!isUploadVisible && (
            <Gallery logo={galleryImageUrl} />
        )}

    </div>
  );
}

export default ParentApp;