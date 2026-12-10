// No sign-up on the web: accounts are made in the tdc app. A computer gets a QR code (made here) and both stores;
// a phone gets its own store's button only.
import { Link } from "react-router-dom";
import { STORE } from "../api";
import QrCode from "../components/QrCode";
import StoreButtons from "../components/StoreButtons";
import { platformOf } from "../lib/device";
import useTitle from "../lib/useTitle";

export default function SignupInApp({ platform = platformOf() }) {
  useTitle("sign up in the tdc app");
  return (
    <div className="narrow center">
      <h1>sign up in the tdc app</h1>
      <p className="lead">Create your account in the app, then log in here with the same email and password.</p>
      {platform === "desktop" && (
        <div className="card qr-card">
          <QrCode value={STORE.app} size={200} label="QR code: open go.gettdc.pk to get the tdc app" />
          <p className="muted small">scan with your phone's camera</p>
        </div>
      )}
      <StoreButtons platform={platform} />
      <p className="small">already have an account? <Link to="/login">log in</Link></p>
    </div>
  );
}
