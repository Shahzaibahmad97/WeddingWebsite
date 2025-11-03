import Image from "next/image";
import styles from "./embedMap.module.scss";

const EmbeddedMap = ({ mapUrl }) => {
  // If no map URL provided, don't render the map
  if (!mapUrl) return null;
  return (
    <>
      <div className={styles.mapCon}>
        <div className={styles.mapsLocationHeader}>
          <span>Location</span>
          <Image src="/images/bottom-decoration-2-red-color.svg" alt="" width={171} height={35} />
        </div>
        <div className={styles.iframeCon}>
          <iframe
            src={mapUrl}
            // width="600"
            // height="450"
            className={styles.iframe}
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </>
  );
};
export default EmbeddedMap;
