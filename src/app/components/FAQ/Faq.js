import dayjs from "dayjs";
import PropTypes from "prop-types";

const FAQ = ({ card }) => {
  return (
    <>
      <div class="max-w-[70.5rem] w-[80vw] px-5 bg-white min-h-sceen rounded-2xl">
        <div class="flex flex-col items-center pt-5">
          {/* <h2 class="font-bold text-3xl mt-5 tracking-tight text-[#333335]">FAQ</h2> */}
          <h2 class="font-bold text-xl lg:text-5xl mt-5 tracking-tight text-[#333335]">You might wonder</h2>
          {/* <p class="text-neutral-500 text-xl mt-3">You might wonder</p> */}
        </div>
        <div class="grid divide-y divide-neutral-200 max-w-4xl mx-auto mt-8 lg:pb-10">
          <div class="py-5">
            <details class="group">
              <summary class="text-[#333335] flex justify-between lg:text-3xl items-center font-medium cursor-pointer list-none">
                <span> When and where is the {card.label}?</span>
                <span class="transition group-open:rotate-180">
                  <svg
                    fill="none"
                    height="24"
                    shape-rendering="geometricPrecision"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path d="M6 9l6 6 6-6"></path>
                  </svg>
                </span>
              </summary>
              <p class="text-neutral-600 mt-3 lg:text-3xl group-open:animate-fadeIn">
                The event will take place on {dayjs(card.date).format("DD MMM, YYYY")} at {card.address} إن شاء الله.
              </p>
            </details>
          </div>
          <div class="py-5">
            <details class="group">
              <summary class="flex text-[#333335] lg:text-3xl justify-between items-center font-medium cursor-pointer list-none">
                <span> What time does the ceremony start?</span>
                <span class="transition group-open:rotate-180">
                  <svg
                    fill="none"
                    height="24"
                    shape-rendering="geometricPrecision"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path d="M6 9l6 6 6-6"></path>
                  </svg>
                </span>
              </summary>
              <p class="text-neutral-600 lg:text-3xl mt-3 group-open:animate-fadeIn">
                The ceremony will begin promptly at {card.time}. Please plan to arrive at least 15 minutes
                early to allow time for parking and getting settled.
              </p>
            </details>
          </div>
          <div class="py-5">
            <details class="group">
              <summary class="flex text-[#333335] lg:text-3xl justify-between items-center font-medium cursor-pointer list-none">
                <span> Is there parking available at the venue?</span>
                <span class="transition group-open:rotate-180">
                  <svg
                    fill="none"
                    height="24"
                    shape-rendering="geometricPrecision"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path d="M6 9l6 6 6-6"></path>
                  </svg>
                </span>
              </summary>
              <p class="text-neutral-600 lg:text-3xl mt-3 group-open:animate-fadeIn">
                Yes, parking is available.
              </p>
            </details>
          </div>
          <div class="py-5">
            <details class="group">
              <summary class="flex text-[#333335] lg:text-3xl justify-between items-center font-medium cursor-pointer list-none">
                <span> Is the venue wheelchair accessible?</span>
                <span class="transition group-open:rotate-180">
                  <svg
                    fill="none"
                    height="24"
                    shape-rendering="geometricPrecision"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="24"
                  >
                    <path d="M6 9l6 6 6-6"></path>
                  </svg>
                </span>
              </summary>
              <p class="text-neutral-600 mt-3 lg:text-3xl group-open:animate-fadeIn">
                Yes, the venue and all main areas are accessible to wheelchairs, including the bathrooms.
                Please let us know if you need any special accommodations.
              </p>
            </details>
          </div>
        </div>
      </div>
    </>
  );
};
export default FAQ;
FAQ.propTypes = {
  children: PropTypes.node,
};
