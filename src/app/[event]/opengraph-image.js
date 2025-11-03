import { ImageResponse } from "next/og";
import cardsMapping from "../lib/cardsData";
import SvgWalimaOg from "../components/ogImages/ogWalima";
import SvgGroomOg from "../components/ogImages/ogGroom";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = "Invitation";
export const size = {
  width: 500,
  height: 500,
};

export const contentType = "image/png";

// Image generation
export default async function OGImage({ params }) {
  // Font
  // const interSemiBold = fetch(
  //   new URL('./Inter-SemiBold.ttf', import.meta.url)
  // ).then((res) => res.arrayBuffer())
  const event = params.event;
  // Fallback to first event if event ID not found
  const firstEventId = Object.keys(cardsMapping)[0];
  const eventDetails = cardsMapping[event] || cardsMapping[firstEventId];
  // Use GroomOg for reception events, WalimaOg for all others
  const OGImage =
    eventDetails.name === "reception" ||
    eventDetails.name === "wedding-reception" ||
    eventDetails.name === "groom-reception"
      ? SvgGroomOg
      : SvgWalimaOg;

  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          // fontSize: 128,
          position: "relative",
          background: "white",
          width: "500",
          height: "500",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <OGImage />
      </div>
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
    }
  );
}
