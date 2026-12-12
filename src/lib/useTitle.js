import { useEffect } from "react";
export default function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} · tdc` : "tdc · student opportunities in Pakistan"; }, [title]);
}
