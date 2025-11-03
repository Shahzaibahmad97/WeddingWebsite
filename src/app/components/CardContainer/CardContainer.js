"use client";
import Image from "next/image";
import CardFlipWrapper from "../FramerCardFlipWrapper/FramerCardFlipWrapper";
import styles from "./CArdContainer.module.scss";
import { NextUIProvider } from "@nextui-org/react";
import WalimaCard from "../Cards/Walima/Walima";
import GroomReception from "../Cards/GroomReception/GroomReception";
import "add-to-calendar-button";
import { useState, useMemo } from "react";
import Toggle from "../Toggle/Toggle";
import weddingConfig from "../../../../wedding.config.js";

const CardContainer = ({ cardName, cardDetails }) => {
  const [enable3d, setEnable3d] = useState(false);
  const { features, weddingInfo } = weddingConfig;

  // Parse time from event data (e.g., "01:00 PM" -> "13:00")
  const parseEventTime = useMemo(() => {
    if (!cardDetails.time) return { start: "19:00", end: "22:00" };

    const timeStr = cardDetails.time.trim();
    const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);

    if (match) {
      let hours = parseInt(match[1]);
      const minutes = match[2];
      const period = match[3].toUpperCase();

      // Convert to 24-hour format
      if (period === 'PM' && hours !== 12) {
        hours += 12;
      } else if (period === 'AM' && hours === 12) {
        hours = 0;
      }

      const startTime = `${hours.toString().padStart(2, '0')}:${minutes}`;
      // Add 3 hours for end time
      const endHours = (hours + 3) % 24;
      const endTime = `${endHours.toString().padStart(2, '0')}:${minutes}`;

      return { start: startTime, end: endTime };
    }

    return { start: "19:00", end: "22:00" };
  }, [cardDetails.time]);

  let SelectedCard = (props) => {
    if (cardName === "reception" || cardName === "wedding-reception" || cardName === "groom-reception") {
      return <GroomReception {...props} cardDetails={cardDetails} />;
    } else {
      // Default to WalimaCard for all other events (walima, wedding, etc.)
      return <WalimaCard {...props} cardDetails={cardDetails} />;
    }
  };

  return (
    <>
      <div className={styles.upperDivider}>
        <Image src={"images/upper-divider.svg"} alt="" fill />
      </div>
      <NextUIProvider>
        {enable3d ? <CardFlipWrapper Component={SelectedCard} /> : <SelectedCard size={"predifined"} />}
      </NextUIProvider>
      <div className={styles.lowerDivider}>
        <Image src={"images/upper-divider.svg"} alt="" fill />
      </div>
      <div className={styles.toggleCon}>
        <div className={styles.toggleBody}>
          <span>Enable 3D Tilt</span>
          <Toggle isChecked={enable3d} setIsChecked={setEnable3d} />
        </div>
      </div>
      {features.addToCalendar && (
        <div className="mt-10">
          <add-to-calendar-button
            name={cardDetails.metaTitle}
            description={`${cardDetails.description}. Location: ${cardDetails.venueName}. Google Maps: ${cardDetails.googleLocation}`}
            startDate={cardDetails.date}
            startTime={parseEventTime.start}
            endTime={parseEventTime.end}
            timeZone={weddingInfo.location.timezone}
            location={cardDetails.address}
            options="'Apple','Google','iCal','Outlook.com','Yahoo','Microsoft365'"
            buttonStyle="neumorphism"
            trigger="click"
          />
        </div>
      )}
    </>
  );
};
export default CardContainer;
