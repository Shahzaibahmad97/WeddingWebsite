"use client";

import Image from "next/image";
import styles from "./walima.module.scss";
import Svg from "../../svg/svg";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from "@nextui-org/react";
import FlipCountdown from "@rumess/react-flip-countdown";
import { useEffect, useState } from "react";
import weddingConfig from "../../../../../wedding.config.js";

const WalimaCard = ({ size = "", cardDetails }) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isMobile, setIsMobile] = useState(true);

  // Get data from cardDetails or fallback to config
  const groomName = cardDetails?.groomName || weddingConfig.weddingInfo.groom.fullName;
  const groomParents = cardDetails?.groomParents || weddingConfig.weddingInfo.groom.parentsNames;
  const brideName = cardDetails?.brideName || weddingConfig.weddingInfo.bride.fullName;
  const showBrideName = cardDetails?.showBrideName ?? (weddingConfig.weddingInfo.bride.fullName !== null);
  const eventLabel = cardDetails?.label || "Walima";
  const eventDate = cardDetails?.displayDate || cardDetails?.date || "TBD";
  const eventTime = cardDetails?.time || "7:00 PM";
  const venueName = cardDetails?.venueName || "Venue";
  const venueAddress = cardDetails?.address || "Address";
  const googleLocation = cardDetails?.googleLocation || "#";
  // Format countdown time properly for FlipCountdown component
  const countdownEndTime = cardDetails?.countdown?.endDateTime || "2025-12-28 14:00:00";
  // FlipCountdown component expects a string in format 'YYYY-MM-DD HH:mm:ss'
  // Make sure it's in the correct format
  const formattedCountdownTime = countdownEndTime;

  // Debug: log the countdown time to console (remove this after testing)
  if (typeof window !== 'undefined') {
    console.log('Walima Countdown EndTime:', formattedCountdownTime);
  }

  // Parse date for display
  const parseDateDisplay = () => {
    if (cardDetails?.displayDate) return cardDetails.displayDate;
    if (!cardDetails?.date) return { month: "Month", day: "1", year: "2025", dayOfWeek: "Day" };

    const date = new Date(cardDetails.date);
    return {
      month: date.toLocaleDateString('en-US', { month: 'long' }),
      day: date.getDate(),
      year: date.getFullYear(),
      dayOfWeek: date.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase()
    };
  };

  const dateDisplay = typeof parseDateDisplay() === 'string' ? null : parseDateDisplay();

  useEffect(() => {
    window.innerWidth <= 900 ? setIsMobile(true) : setIsMobile(false);
  }, []);
  return (
    <>
      <div className={styles.mainBody} data-size={size}>
        <Image src={"/images/walima_bg.png"} alt={""} fill priority quality={100} />
        <div className={styles.mainBodyOverlay}>
          <div className={styles.borderThin}>
            <div className={styles.borderThick}>
              <div className={styles.mainContent}>
                <div className={styles.header}>
                  <span>{eventLabel}</span>
                  <div className={styles.headerDecorative}>
                    <Image src={"/images/bottom-decoration-2.svg"} alt="" fill />
                  </div>
                </div>
                <div className={styles.invitationText}>
                  <span data-type={"bold"}>{groomParents.toUpperCase()}</span>
                  <br />
                  <span>
                    {`request your company at the ${eventLabel.toLowerCase()} ceremony of their beloved son`}
                  </span>
                </div>
                <div className={styles.names}>
                  <span className={styles.groomName}>{groomName}</span>
                  {showBrideName && brideName && (
                    <>
                      <div className={styles.and}>With</div>
                      <span className={styles.brideName}>{brideName}</span>
                    </>
                  )}
                </div>
                <div className={styles.dateSection}>
                  {dateDisplay && (
                    <>
                      <div className={styles.month}>
                        <span>{dateDisplay.month}</span>
                      </div>
                      <div className={styles.dateSubsection}>
                        <div className={styles.dayofweekTime}>{dateDisplay.dayOfWeek}</div>
                        <div className={styles.dayofmonth}>{dateDisplay.day}</div>
                        <div className={styles.dayofweekTime}>{`AT ${eventTime}`}</div>
                      </div>
                      <div className={styles.year}>
                        <span>{dateDisplay.year}</span>
                      </div>
                    </>
                  )}
                  {!dateDisplay && (
                    <div className={styles.fullDate}>
                      <span>{eventDate} at {eventTime}</span>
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
              </div>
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
export default WalimaCard;
