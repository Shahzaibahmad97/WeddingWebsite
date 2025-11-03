const SwipeAnimation = ({}) => {
  return (
    <>
      <svg
        id="swipe-right-gesture"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 70 70"
        style={{
          height: "50px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          position: "absolute",
        }}
      >
        <path d="M 20 7 C 20 15 8 15 8 7 C 8 -1 20 -1 20 7" fill="rgba(255,255,255,0.7)">
          <animate
            attributeName="d"
            values="M 20 7 C 20 15 8 15 8 7 C 8 -1 20 -1 20 7; M 53 7 C 53 15 45 12 20 7 C 45 2 53 -1 53 7; M 53 7 C 53 15 45 12 26 7 C 45 2 53 -1 53 7"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values="1; 0.3; 0" dur="2s" repeatCount="indefinite" />
        </path>
        <path
          d="M 20 7 C 20 15 8 15 8 7 C 8 -1 20 -1 20 7"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="0.5"
        >
          <animate
            attributeName="d"
            values="M 20 7 C 20 15 8 15 8 7 C 8 -1 20 -1 20 7; M 54 7 C 54 16 45 14 17 7 C 45 0 54 -2 54 7; M 54 7 C 54 16 45 13 25 7 C 45 1 54 -2 54 7"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate attributeName="opacity" values="1; 0.3; 0" dur="2s" repeatCount="indefinite" />
        </path>
        <path
          class="hand"
          fill="rgba(0,0,0,0.8)"
          d="M 8 7 L 8 33 C 1 36 0 49 5 57 C 11 65 17 69 27 69 C 49 69 46 34 46 33 C 46 30 43 28 41 28 C 40 28 40 28 39 28 C 39 25 37 23 33 23 C 32 23 30 23 29 25 C 29 22 27 21 24 21 C 23 21 21 21 20 23 L 20 7 C 20 4 17 1 14 1 S 8 4 8 7 Z M 24 50"
        >
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0, 0; 40, -7; 0, 0"
            dur="2s"
            repeatCount="indefinite"
          />
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0; 40; 0"
            dur="2s"
            repeatCount="indefinite"
            additive="sum"
          />
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1; 0.93; 1"
            dur="2s"
            repeatCount="indefinite"
            additive="sum"
          />
        </path>
      </svg>
    </>
  );
};
export default SwipeAnimation;
