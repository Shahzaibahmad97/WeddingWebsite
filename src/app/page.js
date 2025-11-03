import { redirect } from "next/navigation";
import weddingConfig from "../../wedding.config.js";

/**
 * Homepage - Automatically redirects to the primary event
 * The primary event is configured in wedding.config.js under theme.primaryEvent
 */
export default function Home() {
  // Get the first event from config (or use primaryEvent if specified)
  const primaryEventId = weddingConfig.theme.primaryEvent || Object.keys(weddingConfig.events)[0];

  // Redirect to the primary event page
  redirect(`/${primaryEventId}`);

  return null;
}
