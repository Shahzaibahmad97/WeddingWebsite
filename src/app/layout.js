import {
  fontCinzel,
  fontCinzelDecorative,
  fontQuicksand,
  fontJoshico,
  fontGreatVibes,
} from "@/app/components/fonts/fonts";
import "./globals.scss";
import styles from "./layout.module.scss";
import weddingConfig from "../../wedding.config.js";

export const metadata = {
  title: "Wedding Invitation",
  description: `${weddingConfig.weddingInfo.family.familyTitle} Wedding Invitation`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${fontCinzel.className} ${fontCinzelDecorative.variable} ${fontQuicksand.variable} ${fontJoshico.variable} ${fontGreatVibes.variable} ${styles.body}`}
      >
        {children}
      </body>
    </html>
  );
}
