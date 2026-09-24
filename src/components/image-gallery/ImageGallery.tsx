import React, { useRef, useState } from "react";
import { IoClose } from "react-icons/io5";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

function ProductImageGallery({ productImages }: any) {
  const galleryRef = useRef<ImageGallery | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Function to open popupppppp..
  const handleImageClick = () => {
    if (galleryRef.current) {
      galleryRef.current.fullScreen(); 
      setIsFullScreen(true);
    }
  };
   const handleCloseClick = () => {
    galleryRef.current?.exitFullScreen();
    setIsFullScreen(false);
  };

  

  return (
    <div className="relative cursor-pointer">
    <ImageGallery
      items={productImages}
      showThumbnails={true}
      infinite={true}
      thumbnailPosition={"bottom"}
      showNav={true}
      showPlayButton={false}
      showFullscreenButton={false}
      disableThumbnailScroll={false}
      showBullets={false}
      slideOnThumbnailOver={true}
      useBrowserFullscreen={false}
      onClick={handleImageClick}
      ref={galleryRef}
    />
    {/* Custom Close Button visible only in fullscreen */}
    {isFullScreen && (<button
        onClick={handleCloseClick}
        className=" fixed top-4 right-4 z-[9999] cursor-pointer bg-gray-800 hover:bg-gray-700 text-white px-3 py-2 rounded-md text-sm font-medium "
        id="custom-close-btn"
      >
        <IoClose  className="text-lg" />
      </button>)}
      
    </div>
  );
}

export default ProductImageGallery;
