// A QR code made in the page (the qrcode package), never by an outside service
import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function QrCode({ value, size = 200, label }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let live = true;
    QRCode.toDataURL(value, { width: size, margin: 1, color: { dark: "#111111", light: "#FFFFFF" }, errorCorrectionLevel: "M" })
      .then((u) => live && setSrc(u))
      .catch(() => live && setSrc(""));
    return () => { live = false; };
  }, [value, size]);
  return src ? <img className="qr" src={src} width={size} height={size} alt={label || `QR code for ${value}`} /> : <div className="qr qr-wait" style={{ width: size, height: size }} aria-hidden="true" />;
}
