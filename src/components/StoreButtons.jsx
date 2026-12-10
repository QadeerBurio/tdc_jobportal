import { STORE } from "../api";
import { platformOf } from "../lib/device";

// Android → Google Play, iPhone → the App Store, a computer → both
export default function StoreButtons({ platform = platformOf(), store = STORE }) {
  return (
    <div className="stores">
      {platform !== "ios" && (
        <a className="btn btn-dark store" href={store.android} target="_blank" rel="noopener noreferrer">
          <span className="store-small">get it on</span> Google Play
        </a>
      )}
      {platform !== "android" && (
        <a className="btn btn-dark store" href={store.ios} target="_blank" rel="noopener noreferrer">
          <span className="store-small">download on the</span> App Store
        </a>
      )}
    </div>
  );
}
