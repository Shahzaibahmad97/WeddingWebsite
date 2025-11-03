import styles from "./AirportInfo.module.scss";
import weddingConfig from "../../../../wedding.config.js";

const AirportInfo = () => {
  const { nearestAirport } = weddingConfig.weddingInfo.location;
  const isEnabled = weddingConfig.features.airportInfo;

  if (!isEnabled || !nearestAirport) {
    return null;
  }

  return (
    <section className={styles.airportSection}>
      <div className={styles.airportContainer}>
        <div className={styles.airportHeader}>
          <h2 className={styles.airportTitle}>
            <span className={styles.icon}>✈️</span>
            Traveling From Abroad?
          </h2>
          <p className={styles.airportSubtitle}>
            Information for our international guests
          </p>
        </div>

        <div className={styles.airportContent}>
          <div className={styles.airportDetails}>
            <h3 className={styles.airportName}>{nearestAirport.name}</h3>
            <div className={styles.airportCode}>
              Airport Code: <strong>{nearestAirport.code}</strong>
            </div>
            <p className={styles.airportDistance}>{nearestAirport.distanceFromVenue}</p>

            <div className={styles.airportActions}>
              {nearestAirport.googleMapsLink && (
                <a
                  href={nearestAirport.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapButton}
                >
                  <span>📍</span> View on Google Maps
                </a>
              )}
              {nearestAirport.website && (
                <a
                  href={nearestAirport.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.websiteButton}
                >
                  <span>🌐</span> Airport Website
                </a>
              )}
            </div>
          </div>

          <div className={styles.travelTips}>
            <h4 className={styles.tipsTitle}>Travel Tips</h4>
            <ul className={styles.tipsList}>
              <li>Book your flights early for better rates</li>
              <li>Arrange airport pickup or taxi in advance</li>
              <li>Check visa requirements for Pakistan</li>
              <li>Consider arriving a day early to adjust to the timezone</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AirportInfo;
