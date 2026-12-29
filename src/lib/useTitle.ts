import { useEffect } from "react";
import { appName } from "../brand";

/** Names the browser tab. Without a title, it's just the app's name. */
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${appName}` : appName;
  }, [title]);
}
