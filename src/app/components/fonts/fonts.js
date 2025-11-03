import localFont from "next/font/local";

export const fontCinzel = localFont({
  src: [
    {
      path: "./Cinzel-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Cinzel-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Cinzel-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./Cinzel-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./Cinzel-ExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "./Cinzel-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cinzel",
});

export const fontCinzelDecorative = localFont({
  src: [
    {
      path: "./CinzelDecorative-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./CinzelDecorative-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./CinzelDecorative-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cinzelDecorative",
});

export const fontQuicksand = localFont({
  src: [
    {
      path: "./Quicksand-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./Quicksand-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Quicksand-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Quicksand-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./Quicksand-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-quicksand",
});

export const fontJoshico = localFont({
  src: "./Joshico-Regular.ttf",
  display: "swap",
  variable: "--font-joshico",
});

export const fontGreatVibes = localFont({
  src: "./GreatVibes-Regular.ttf",
  display: "swap",
  variable: "--font-greatvibes",
});
