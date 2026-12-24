type BootHudProps = {
  ready: boolean;
  sealed: boolean;
};

const LEFT_DUMP = [
  "0x7F A2 19 C4",
  "0x11 9B E0 3A",
  "0xC4 08 55 D1",
  "0x2E 70 AA 19",
  "0x91 04 F6 7C",
  "0x5B 33 18 E2",
  "0xA0 6D 41 09",
  "0x3C 88 12 F4",
] as const;

const RIGHT_DUMP = [
  "PKT 04 ACK",
  "NODE 0x1A",
  "HASH OK?",
  "TTL 128",
  "SYN 7F",
  "ROUTE 6",
  "KEY SLOT",
  "CRC 19C4",
] as const;

export default function BootHud({ ready, sealed }: BootHudProps) {
  const tone = sealed ? "cipher-hud-sealed" : ready ? "cipher-hud-ready" : "";

  return (
    <div className={`cipher-hud pointer-events-none absolute inset-0 ${tone}`} aria-hidden="true">
      <div className="cipher-hud-frame cipher-hud-frame-tl" />
      <div className="cipher-hud-frame cipher-hud-frame-tr" />
      <div className="cipher-hud-frame cipher-hud-frame-bl" />
      <div className="cipher-hud-frame cipher-hud-frame-br" />

      <div className="cipher-hud-rail cipher-hud-rail-left">
        <p>INGRESS</p>
        <div className="cipher-hud-scroll">
          {[...LEFT_DUMP, ...LEFT_DUMP].map((line, index) => (
            <span key={`${line}-${index}`}>{line}</span>
          ))}
        </div>
      </div>

      <div className="cipher-hud-rail cipher-hud-rail-right">
        <p>TRACE</p>
        <div className="cipher-hud-scroll cipher-hud-scroll-reverse">
          {[...RIGHT_DUMP, ...RIGHT_DUMP].map((line, index) => (
            <span key={`${line}-${index}`}>{line}</span>
          ))}
        </div>
      </div>

      <div className="cipher-hud-reticle cipher-hud-reticle-lg">
        <span />
        <span />
      </div>
      <div className="cipher-hud-reticle cipher-hud-reticle-sm">
        <span />
      </div>

      <div className="cipher-hud-chip cipher-hud-chip-top">ASHEN NODE // 07</div>
      <div className="cipher-hud-chip cipher-hud-chip-bottom">
        {sealed ? "CHANNEL SEALED" : ready ? "UPLINK OPEN" : "INTERCEPT LIVE"}
      </div>

      <div className="cipher-hud-ticker">
        7F A2 19 C4 // SEALED CHANNEL // HASH 9B E0 3A // NODE 07 // KEY SLOT OPEN //
      </div>

      <div className="cipher-hud-packets">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
