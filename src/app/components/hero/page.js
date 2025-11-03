import Image from "next/image";
import styles from "./hero.module.scss";
import weddingConfig from "../../../../wedding.config.js";

const Hero = ({ eventLabel, eventType }) => {
  const { groom, bride } = weddingConfig.weddingInfo;
  const showBrideName = bride.fullName !== null;

  // Generate invitation text based on event type and available names
  const getInvitationText = () => {
    const groomText = `${groom.fullName}`;
    const brideText = showBrideName ? ` and ${bride.fullName}` : "";
    const eventText = eventLabel || eventType || "wedding";

    return `Invitation for the ${eventText} of ${groomText}${brideText}`;
  };
  return (
    <>
      <section className={styles.heroSection}>
        <div className={styles.heroBismillah}>
          <Image src={"/images/bismillah.svg"} alt="" fill />
        </div>
        {/* <div className={styles.ayatCon}>
          <div className={styles.ayat}>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#000814] via-[#001d3d] to-[#003566]">
              {
                "_“And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.”_ [30:21]"
              }
            </span>
          </div>
        </div> */}
        <div className={styles.welcome}>
          <div className={styles.welcomeText}>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#606c38] to-[#218A66]">
              {"Welcome"}
            </span>
          </div>
          <div className={styles.welcomeDecor}>
            <Image src={"/images/bottom-decoration-1.svg"} alt="" width={171} height={35} />
          </div>
        </div>
        <div className={styles.invitation}>
          <span>{getInvitationText()}</span>
        </div>
      </section>
    </>
  );
};
export default Hero;
