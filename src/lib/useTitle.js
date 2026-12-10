import { useEffect } from "react";
export default function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} · tdc jobs` : "tdc jobs · jobs and internships for students in Pakistan"; }, [title]);
}
