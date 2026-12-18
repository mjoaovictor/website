// Column edges, so labels, pipes and interfaces line up with the nodes
const UE = { x: 0, width: 70 }
const GNODEB = { x: 240, width: 80 }
const UPF = { x: 500, width: 80 }
const DATA_NETWORK = { x: 650, width: 90 }
const RADIO_PIPE = { x: 78, width: 154 }
const N3_PIPE = { x: 328, width: 164 }
const NODE_TOP = 32
const NODE_HEIGHT = 266

function Node({ x, width, label }: { x: number; width: number; label: string }) {
  return (
    <>
      <rect
        className="fill-muted stroke-border"
        height={NODE_HEIGHT}
        rx={6}
        width={width}
        x={x}
        y={NODE_TOP}
      />
      <text
        className="fill-foreground font-medium"
        textAnchor="middle"
        x={x + width / 2}
        y={NODE_TOP + 20}
      >
        {label}
      </text>
    </>
  )
}

function Span({ x1, x2, label }: { x1: number; x2: number; label: string }) {
  return (
    <>
      <text className="fill-muted-foreground" textAnchor="middle" x={(x1 + x2) / 2} y={12}>
        {label}
      </text>
      <path className="stroke-muted-foreground/60" d={`M${x1} 15v8M${x1} 19H${x2}M${x2} 15v8`} />
    </>
  )
}

function Pipe({
  x,
  width,
  y,
  height,
  label,
}: {
  x: number
  width: number
  y: number
  height: number
  label: string
}) {
  return (
    <>
      <rect
        className="fill-background stroke-muted-foreground/60"
        height={height}
        rx={6}
        width={width}
        x={x}
        y={y}
      />
      <text className="fill-muted-foreground" textAnchor="middle" x={x + width / 2} y={y + 17}>
        {label}
      </text>
    </>
  )
}

// A QoS Flow runs from the UE to the UPF; past the UPF, packets travel over N6 in both directions.
function QosFlow({ y, label }: { y: number; label: string }) {
  const left = UE.x + 36
  const right = UPF.x + UPF.width - 18
  return (
    <>
      <rect
        className="fill-background stroke-accent [fill-opacity:0.9]"
        height={20}
        rx={4}
        width={right - left}
        x={left}
        y={y - 10}
      />
      <text className="fill-foreground font-medium" textAnchor="middle" x={(left + right) / 2} y={y + 4.5}>
        {label}
      </text>
      <line
        className="stroke-muted-foreground"
        markerEnd="url(#qos-model-arrow)"
        markerStart="url(#qos-model-arrow)"
        x1={UPF.x + UPF.width + 8}
        x2={DATA_NETWORK.x - 8}
        y1={y}
        y2={y}
      />
    </>
  )
}

function Interface({ x, label }: { x: number; label: string }) {
  return (
    <>
      <line
        className="stroke-muted-foreground/60"
        strokeDasharray="3 3"
        x1={x}
        x2={x}
        y1={NODE_TOP + NODE_HEIGHT + 4}
        y2={316}
      />
      <text className="fill-muted-foreground" textAnchor="middle" x={x} y={332}>
        {label}
      </text>
    </>
  )
}

export function QosModelDiagram() {
  return (
    <figure className="my-8">
      {/* Scrolls on narrow screens so labels stay readable instead of shrinking */}
      <div className="overflow-x-auto">
        <svg
          aria-labelledby="qos-model-title qos-model-desc"
          className="w-full min-w-150"
          fontSize={13}
          role="img"
          viewBox="0 0 740 338"
        >
          <title id="qos-model-title">PDU Session</title>
          <desc id="qos-model-desc">
            A PDU Session between the UE and the UPF carries three QoS Flows. QoS Flows 1 and 2
            share DRB 1 and QoS Flow 3 uses DRB 2 between the UE and the gNodeB. All three
            flows share one N3 GTP-U tunnel, identified by its TEID, between the gNodeB and the
            UPF. The UPF exchanges their packets with the Data Network over N6.
          </desc>
          <defs>
            <marker
              id="qos-model-arrow"
              markerHeight={8}
              markerWidth={8}
              orient="auto-start-reverse"
              refX={7}
              refY={4}
              viewBox="0 0 8 8"
            >
              <path className="fill-muted-foreground" d="M0 0L8 4L0 8z" />
            </marker>
          </defs>

          <Span label="5G Radio Access Network" x1={UE.x} x2={GNODEB.x + GNODEB.width} />
          <Span label="5G Core" x1={UPF.x} x2={UPF.x + UPF.width} />

          <Node {...UE} label="UE" />
          <Node {...GNODEB} label="gNodeB" />
          <Node {...UPF} label="UPF" />
          <Node {...DATA_NETWORK} label="Data Network" />

          <rect
            className="fill-background/70 stroke-muted-foreground/60"
            height={220}
            rx={6}
            width={UPF.x + UPF.width - 10 - (UE.x + 28)}
            x={UE.x + 28}
            y={66}
          />
          <text
            className="fill-foreground font-medium"
            textAnchor="middle"
            x={GNODEB.x + GNODEB.width / 2}
            y={84}
          >
            PDU Session
          </text>

          <Pipe {...RADIO_PIPE} height={98} label="Data Radio Bearer 1" y={100} />
          <Pipe {...RADIO_PIPE} height={62} label="Data Radio Bearer 2" y={212} />
          <Pipe {...N3_PIPE} height={174} label="GTP-U Tunnel" y={100} />

          <QosFlow label="QoS Flow A (5QI x)" y={140} />
          <QosFlow label="QoS Flow B (5QI y)" y={176} />
          <QosFlow label="QoS Flow C (5QI z)" y={252} />

          <Interface label="Uu" x={(UE.x + UE.width + GNODEB.x) / 2} />
          <Interface label="N3" x={(GNODEB.x + GNODEB.width + UPF.x) / 2} />
          <Interface label="N6" x={(UPF.x + UPF.width + DATA_NETWORK.x) / 2} />
        </svg>
      </div>
      <figcaption>
        One PDU Session with three QoS Flows. All three share one N3 tunnel. QoS Flows A and B
        also share a DRB, while QoS Flow C uses its own.
      </figcaption>
    </figure>
  )
}
