import { cameraFeeds } from "../data/mockData";
import CameraFeed from "./CameraFeed";

export default function Cameras() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-leaf">Centro de cámaras</p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">Finca en vivo, sin video real por ahora.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-moss/65">
          Feeds simulados con estado online, ruido sutil y timestamp, listos para conectar cámaras RTSP o proveedor cloud.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {cameraFeeds.map((feed) => (
          <CameraFeed key={feed.name} feed={feed} />
        ))}
      </div>
    </section>
  );
}
