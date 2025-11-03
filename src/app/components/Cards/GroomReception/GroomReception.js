"use client";

import Image from "next/image";
import styles from "./GroomReception.module.scss";
import Svg from "../../svg/svg";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from "@nextui-org/react";
import FlipCountdown from "@rumess/react-flip-countdown";
import { useEffect, useState } from "react";
import weddingConfig from "../../../../../wedding.config.js";

const GroomReception = ({ size = "", cardDetails }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isMobile, setIsMobile] = useState(true);

  // Get data from cardDetails or fallback to config
  const groomName = cardDetails?.groomName || weddingConfig.weddingInfo.groom.fullName;
  const groomParents = cardDetails?.groomParents || weddingConfig.weddingInfo.groom.parentsNames;
  const brideName = cardDetails?.brideName || weddingConfig.weddingInfo.bride.fullName;
  const brideParents = cardDetails?.brideParents || weddingConfig.weddingInfo.bride.parentsNames;
  const showBrideName = cardDetails?.showBrideName ?? (weddingConfig.weddingInfo.bride.fullName !== null);
  const eventLabel = cardDetails?.label || "Wedding Reception";
  const eventDate = cardDetails?.displayDate || cardDetails?.date || "TBD";
  const eventTime = cardDetails?.time || "7:00 PM";
  const venueName = cardDetails?.venueName || "Venue";
  const venueAddress = cardDetails?.address || "Address";
  const googleLocation = cardDetails?.googleLocation || "#";
  // Format countdown time properly for FlipCountdown component
  const countdownEndTime = cardDetails?.countdown?.endDateTime || "2025-12-27 13:00:00";
  // Convert to proper date format that FlipCountdown expects
  // FlipCountdown expects format: 'YYYY-MM-DD HH:mm:ss' exactly as is
  const formattedCountdownTime = countdownEndTime;

  // Parse date for display
  const parseDateDisplay = () => {
    if (cardDetails?.displayDate) return cardDetails.displayDate;
    if (!cardDetails?.date) return { month: "Month", day: "1", year: "2025", dayOfWeek: "Day" };

    const date = new Date(cardDetails.date);
    return {
      month: date.toLocaleDateString('en-US', { month: 'long' }),
      day: date.getDate().toString().padStart(2, '0'),
      year: date.getFullYear(),
      dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase(),
      monthYear: `${date.toLocaleDateString('en-US', { month: 'long' }).toUpperCase()} ${date.getFullYear()}`
    };
  };

  const dateDisplay = typeof parseDateDisplay() === 'string' ? null : parseDateDisplay();

  useEffect(() => {
    window.innerWidth <= 900 ? setIsMobile(true) : setIsMobile(false);
  }, []);

  return (
    <>
      <div className={styles.mainBody} data-size={size}>
        <Image src={"/images/baraat_bg.png"} alt={""} fill priority quality={100} />
        <div className={styles.mainBodyOverlay}>
          <div className={styles.header}>
            <span>{eventLabel.toUpperCase()}</span>
          </div>
          <div className={styles.declaration}>
            <div className={styles.name}>
              <span>{groomName}</span>
            </div>
            <div className={styles.relation}>
              <span>{`beloved son of ${groomParents}`}</span>
            </div>
            {showBrideName && brideName && (
              <>
                <div className={styles.with}>
                  <span>{"with"}</span>
                </div>
                <div className={styles.name}>
                  <span>{brideName}</span>
                </div>
                {brideParents && (
                  <div className={styles.relation}>
                    <span>{`beloved daughter of ${brideParents}`}</span>
                  </div>
                )}
              </>
            )}
          </div>
          <div className={styles.dateTimeSection}>
            {dateDisplay && (
              <>
                <div className={styles.dateTimeRow}>
                  <div className={styles.dayOfWeek}>
                    <span>{dateDisplay.dayOfWeek}</span>
                  </div>
                  <div className={styles.dayOfMonth}>
                    <span>{dateDisplay.day}</span>
                  </div>
                  <div className={styles.time}>
                    <span>{`AT ${eventTime}`}</span>
                  </div>
                </div>
                <div className={styles.monthYear}>
                  <span>{dateDisplay.monthYear}</span>
                </div>
              </>
            )}
            {!dateDisplay && (
              <div className={styles.monthYear}>
                <span>{`${eventDate} at ${eventTime}`}</span>
              </div>
            )}
            <div className={styles.address}>
              <span>{venueAddress.toUpperCase()}</span>
            </div>
            <div className={styles.detailsBtn} onClick={onOpen}>
              <Svg svgName="info-filled" />
              <span>Click for Details</span>
            </div>
          </div>
          {cardDetails?.countdown?.enabled && (
            <div className={styles.timer}>
              <div className={styles.timerLabel}>Inaugural in </div>
              <FlipCountdown
                endAt={formattedCountdownTime}
                size="extra-small"
                hideYear
                // hideMonth
                endAtZero
              />
            </div>
          )}
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement={"bottom"}
        size={isMobile ? "xl" : "5xl"}
        backdrop="blur"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <span className={styles.modalHeader}>{eventLabel} Details</span>
              </ModalHeader>
              <ModalBody>
                <div className={styles.modalBody}>
                  <div className={styles.modalDateSection}>
                    <div className={styles.modalIcon}>
                      <Svg svgName="calendar-filled" />
                    </div>
                    <div className={styles.modalDetails}>
                      <div className={styles.modalDetailsHeader}>{eventDate}</div>
                      <div className={styles.modalDetailsText}>{dateDisplay?.dayOfWeek || ''}, {eventTime}</div>
                    </div>
                  </div>
                  <div className={styles.modalLocationSection}>
                    <div className={styles.modalIcon}>
                      <Svg svgName="location-pin-with-shadow" />
                    </div>
                    <div className={styles.modalDetails}>
                      <div className={styles.modalDetailsHeader}>{venueName.toUpperCase()}</div>
                      <div className={styles.modalDetailsText}>{venueAddress}</div>
                    </div>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <div className={styles.modalFooter}>
                  <a href={googleLocation} target="_blank" rel="noopener noreferrer">
                    <div className={styles.modalDirectionsBtn}>Directions</div>
                  </a>
                  <div className={styles.modalCloseBtn} onClick={onClose}>
                    Close
                  </div>
                </div>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};

export default GroomReception;
