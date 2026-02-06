import React, { useEffect, useRef } from 'react';
import Heading from '../heading/Heading';

const OurVision: React.FC = () => {
  // UseRef to reference the video element
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoElement = videoRef.current;

    // Set up Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoElement?.play(); // Play the video when it comes into view
          } else {
            videoElement?.pause(); // Pause the video when it goes out of view
          }
        });
      },
      {
        threshold: 0.5, // Trigger when 50% of the video is in view
      }
    );

    // Start observing the video element
    if (videoElement) {
      observer.observe(videoElement);
    }

    // Cleanup observer on unmount
    return () => {
      if (videoElement) {
        observer.unobserve(videoElement);
      }
    };
  }, []);

  return (
    <>
      <Heading text={"OUR VISION"} />
      <div className='container'>
        <p className='content_paragraph text-foreground'>
          To help and develop Athletes through our coaching Manual which will ensure that the players grow not just in cricket but also in other aspects of personality development along with awareness of a healthy lifestyle.
        </p>
        
        <div className="video-container">
          <video
            ref={videoRef}
            className="potfolio-video"
            width="100%" // Set video width to 100%
            height="auto"
            controls
            muted
            style={{
              maxHeight: '60vh', // Ensure video height doesn't exceed 60% of viewport height
              objectFit: 'contain' // Optional: Makes sure the video covers the container properly
            }}
          >
            <source src="/assets/video1.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </>
  );
};

export default OurVision;
