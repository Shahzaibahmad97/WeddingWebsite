import styles from "./FramerStackedCardsThree.module.scss";
import { useState } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import WalimaCard from "../Cards/Walima/Walima";
import GroomReception from "../Cards/GroomReception/GroomReception";
import SwipeAnimation from "../SwipeAnimation/SwipeAnimation";

const CustomCard = ({ index }) => {
  if (index === 0) return <GroomReception />;
  if (index === 1) return <WalimaCard />;
  // Cycle back to start
  return <GroomReception />;
};

function Card(props) {
  const x = useMotionValue(0);
  const scale = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5]);
  const rotate = useTransform(x, [-150, 0, 150], [-45, 0, 45], {
    clamp: false,
  });

  function handleDragEnd(event, info) {
    if (info.offset.x < -50) {
      props.setExitX(-250);
      props.setIndex(props.index + 1);
    }
    if (info.offset.x > 50) {
      props.setExitX(250);
      props.setIndex(props.index + 1);
    }
  }

  return (
    <motion.div
      style={{
        // width: 150,
        // height: 150,
        position: "absolute",
        top: 0,
        x: x,
        rotate: rotate,
        cursor: "grab",
      }}
      className={styles.defaultCardDimensions}
      whileTap={{ cursor: "grabbing" }}
      drag={props.drag}
      dragConstraints={{
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      }}
      onDragEnd={handleDragEnd}
      initial={props.initial}
      animate={props.animate}
      transition={props.transition}
      exit={{
        x: props.exitX,
        opacity: 0,
        scale: 0.5,
        transition: { duration: 0.2 },
      }}
    >
      <motion.div
        style={{
          background: "transparent",
          borderRadius: "1.5rem",
          scale: scale,
          position: "relative",
        }}
        className={styles.defaultCardDimensions}
      >
        {props.children}
        {props.type === "main" ? (
          <div className={styles.swipeSVG}>
            <SwipeAnimation />
          </div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}

export default function FramerStackedCardsThree() {
  const [index, setIndex] = useState(0);
  const [exitX, setExitX] = useState("100%");

  return (
    <motion.div
      style={{
        // width: 150,
        // height: 150,
        position: "relative",
      }}
      className={styles.defaultCardDimensions}
    >
      <AnimatePresence initial={false}>
        <Card
          key={index + 2}
          initial={{ scale: 0, y: 105, opacity: 0 }}
          animate={{ scale: 0.7, y: 190, opacity: 0.7 }}
          transition={{
            scale: { duration: 0.2 },
            opacity: { duration: 0.4 },
          }}
          type="sub"
        >
          <CustomCard index={(index + 2) % 3} />
        </Card>
        <Card
          key={index + 1}
          initial={{ scale: 0, y: 105, opacity: 0 }}
          animate={{ scale: 0.85, y: 100, opacity: 0.8 }}
          transition={{
            scale: { duration: 0.2 },
            opacity: { duration: 0.4 },
          }}
          type="sub"
        >
          <CustomCard index={(index + 1) % 3} />
        </Card>
        <Card
          key={index}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            opacity: { duration: 0.2 },
          }}
          exitX={exitX}
          setExitX={setExitX}
          index={index}
          setIndex={setIndex}
          drag="x"
          type="main"
        >
          <CustomCard index={index % 3} />
        </Card>
      </AnimatePresence>
    </motion.div>
  );
}
