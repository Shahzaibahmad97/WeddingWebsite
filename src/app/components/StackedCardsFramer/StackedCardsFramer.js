import React, { useState } from "react";
import { motion, useMotionValue, useTransform, useMotionTemplate } from "framer-motion";
import WalimaCard from "../Cards/Walima/Walima";
import GroomReception from "../Cards/GroomReception/GroomReception";
import styles from "./StackedCardsFramer.module.scss";

// const colors = ["#FFBE0B", "#FB5607", "#FF006E", "#8338EC", "#3A86FF"];
// const randomColor = (current) => {
//   while (true) {
//     const index = Math.floor(Math.random() * colors.length);
//     if (current != colors[index]) {
//       return colors[index];
//     }
//   }
// };

const Card = ({ CardComponent, style, onDirectionLock, onDragStart, onDragEnd, animate }) => (
  <motion.div
    className={styles.card}
    drag
    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
    dragDirectionLock
    onDirectionLock={onDirectionLock}
    onDragEnd={onDragEnd}
    animate={animate}
    style={{ ...style, filter: "opacity(1)" }}
    transition={{ ease: [0.6, 0.05, -0.01, 0.9] }}
    whileTap={{ scale: 0.85 }}
  >
    <CardComponent />
  </motion.div>
);
const StackedCardsFramer = () => {
  const [cards, setCards] = useState([WalimaCard, GroomReception]);
  const [dragStart, setDragStart] = useState({
    axis: null,
    animation: { x: 0, y: 0 },
  });
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useTransform(dragStart.axis === "x" ? x : y, [-175, 0, 175], [1, 0.5, 1]);
  const shadowBlur = useTransform(dragStart.axis === "x" ? x : y, [-175, 0, 175], [0, 25, 0]);
  const shadowOpacity = useTransform(dragStart.axis === "x" ? x : y, [-175, 0, 175], [0, 0.2, 0]);
  const boxShadow = useMotionTemplate`0 ${shadowBlur}px 25px -5px rgba(0, 0, 0, ${shadowOpacity})`;
  const onDirectionLock = (axis) => setDragStart({ ...dragStart, axis: axis });
  const animateCardSwipe = (animation) => {
    setDragStart({ ...dragStart, animation });

    setTimeout(() => {
      setDragStart({ axis: null, animation: { x: 0, y: 0 } });
      x.set(0);
      y.set(0);
      let tempCards = cards;
      tempCards.unshift(tempCards.pop());
      setCards([...tempCards]);
    }, 200);
  };
  const onDragEnd = (info) => {
    if (dragStart.axis === "x") {
      if (info.offset.x >= 50) animateCardSwipe({ x: 175, y: 0 });
      else if (info.offset.x <= -50) animateCardSwipe({ x: -175, y: 0 });
    } else {
      if (info.offset.y >= 50) animateCardSwipe({ x: 0, y: 175 });
      else if (info.offset.y <= -50) animateCardSwipe({ x: 0, y: -175 });
    }
  };
  const renderCards = () => {
    return cards.map((card, index) => {
      if (index === cards.length - 1) {
        return (
          <Card
            CardComponent={card}
            key={index}
            style={{ x, y, zIndex: index }}
            onDirectionLock={(axis) => onDirectionLock(axis)}
            onDragEnd={(e, info) => onDragEnd(info)}
            animate={dragStart.animation}
          />
        );
      } else
        return (
          <Card
            CardComponent={card}
            key={index}
            style={{
              scale,
              boxShadow,
              zIndex: index,
            }}
          />
        );
    });
  };
  return <div className={styles["infinite-cards"]}>{renderCards()}</div>;
};
export default StackedCardsFramer;
