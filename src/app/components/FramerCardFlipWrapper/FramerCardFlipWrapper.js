import { motion, useSpring } from "framer-motion";
import React, { useState, useRef, useEffect } from "react";
import styles from "./FramerCardFlipWrapper.module.scss";

// Learn more: https://www.framer.com/docs/guides/overrides/

//Spring animation parameters
const spring = {
  type: "spring",
  stiffness: 300,
  damping: 40,
};

/**
 * 3D Flip
 * Created By Joshua Guo
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */

export default function CardFlipWrapper({ Component }) {
  // return (props) => {
  const [isMobile, setIsMobile] = useState(false);

  const [isFlipped, setIsFlipped] = useState(false);
  const [rotateXaxis, setRotateXaxis] = useState(0);
  const [rotateYaxis, setRotateYaxis] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 600);
  }, []);

  useEffect(() => {
    const handleDeviceOrientation = (event) => {
      let accelerationX = event.accelerationIncludingGravity.x;
      let accelerationY = event.accelerationIncludingGravity.y;
      let accelerationZ = event.accelerationIncludingGravity.z;
      // console.log(`${accelerationX},${accelerationY},${accelerationZ}`)
      let xdeg = accelerationX / 8;
      let ydeg = accelerationY / 8;
      setRotateXaxis(ydeg * 20);
      setRotateYaxis(-xdeg * 20);
    };

    window.addEventListener("devicemotion", handleDeviceOrientation);

    return () => {
      window.removeEventListener("devicemotion", handleDeviceOrientation);
    };
  }, []);

  const handleClick = () => {
    setIsFlipped((prevState) => !prevState);
  };

  const handleMouseMove = (event) => {
    const element = ref.current;
    const elementRect = element.getBoundingClientRect();
    const elementWidth = elementRect.width;
    const elementHeight = elementRect.height;
    const elementCenterX = elementWidth / 2;
    const elementCenterY = elementHeight / 2;
    const mouseX = event.clientY - elementRect.y - elementCenterY;
    const mouseY = event.clientX - elementRect.x - elementCenterX;
    const degreeX = (mouseX / elementWidth) * 20; //The number is the rotation factor
    const degreeY = (mouseY / elementHeight) * 20; //The number is the rotation factor
    setRotateXaxis(degreeX);
    setRotateYaxis(degreeY);
  };

  const handleMouseEnd = () => {
    setRotateXaxis(0);
    setRotateYaxis(0);
  };

  const dx = useSpring(0, spring);
  const dy = useSpring(0, spring);

  useEffect(() => {
    dx.set(-rotateXaxis);
    dy.set(rotateYaxis);
  }, [rotateXaxis, rotateYaxis]);

  return (
    <motion.div
      // onClick={handleClick}
      transition={spring}
      className={styles.mainWrapper}
      style={{
        perspective: "1200px",
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        ref={ref}
        // whileHover={{ scale: 1.1 }} //Change the scale of zooming in when hovering
        onMouseMove={!isMobile ? handleMouseMove : null}
        onMouseLeave={handleMouseEnd}
        transition={spring}
        style={{
          width: "100%",
          height: "100%",
          rotateX: dx,
          rotateY: dy,
        }}
      >
        <div
          style={{
            perspective: "1200px",
            transformStyle: "preserve-3d",
            width: "100%",
            height: "100%",
          }}
        >
          <motion.div
            animate={{ rotateY: isFlipped ? -180 : 0 }}
            transition={spring}
            style={{
              width: "100%",
              height: "100%",
              zIndex: isFlipped ? 0 : 1,
              backfaceVisibility: "hidden",
              position: "absolute",
            }}
          >
            <Component
              // {...props}
              variant="Front"
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          </motion.div>
          <motion.div
            initial={{ rotateY: 180 }}
            animate={{ rotateY: isFlipped ? 0 : 180 }}
            transition={spring}
            style={{
              width: "100%",
              height: "100%",
              zIndex: isFlipped ? 1 : 0,
              backfaceVisibility: "hidden",
              position: "absolute",
            }}
          >
            <Component
              // {...props}
              variant="Back"
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
  // };
}
