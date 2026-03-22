import * as d3 from "d3";

type DataPoint = {
  categoria: string;
  frecuencia: number;
};

type BarPlotProps = {
  data: DataPoint[];
  width?: number;
  height?: number;
  title?: string;
  subtitle?: string;
  source?: string;
  xLabel?: string;
  yLabel?: string;
};

const MARGIN = { top: 70, right: 30, bottom: 120, left: 60 };

export function BarPlot({
  data,
  width = 800,
  height = 550,
  title,
  subtitle,
  source,
  xLabel,
  yLabel = "Frecuencia",
}: BarPlotProps) {
  const innerWidth = width - MARGIN.left - MARGIN.right;
  const innerHeight = height - MARGIN.top - MARGIN.bottom;

  const xScale = d3
    .scaleBand<string>()
    .domain(data.map((d) => d.categoria))
    .range([0, innerWidth])
    .padding(0.2);

  const yScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.frecuencia) ?? 0])
    .nice()
    .range([innerHeight, 0]);

  const yTicks = yScale.ticks(6);

  return (
    <svg width={width} height={height} style={{ fontFamily: "sans-serif" }}>
      {/* Title */}
      {title && (
        <text
          x={width / 2}
          y={22}
          textAnchor="middle"
          fontSize={18}
          fontWeight="bold"
          fill="#1a1a2e"
        >
          {title}
        </text>
      )}

      {/* Subtitle */}
      {subtitle && (
        <text
          x={width / 2}
          y={42}
          textAnchor="middle"
          fontSize={13}
          fill="#555"
        >
          {subtitle}
        </text>
      )}

      {/* Source */}
      {source && (
        <text
          x={width / 2}
          y={height - 8}
          textAnchor="middle"
          fontSize={11}
          fill="#888"
          fontStyle="italic"
        >
          {source}
        </text>
      )}

      <g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
        {/* Horizontal grid lines */}
        {yTicks.map((tick) => (
          <line
            key={tick}
            x1={0}
            x2={innerWidth}
            y1={yScale(tick)}
            y2={yScale(tick)}
            stroke="#e0e0e0"
            strokeDasharray="4 2"
          />
        ))}

        {/* Bars */}
        {data.map((d) => (
          <rect
            key={d.categoria}
            x={xScale(d.categoria)}
            y={yScale(d.frecuencia)}
            width={xScale.bandwidth()}
            height={innerHeight - yScale(d.frecuencia)}
            fill="#e94560"
            rx={4}
          />
        ))}

        {/* Frequency labels on top of bars */}
        {data.map((d) => (
          <text
            key={`label-${d.categoria}`}
            x={(xScale(d.categoria) ?? 0) + xScale.bandwidth() / 2}
            y={yScale(d.frecuencia) - 6}
            textAnchor="middle"
            fontSize={12}
            fill="#333"
          >
            {d.frecuencia}
          </text>
        ))}

        {/* X axis */}
        <line x1={0} x2={innerWidth} y1={innerHeight} y2={innerHeight} stroke="#333" />
        {data.map((d) => (
          <text
            key={`x-${d.categoria}`}
            x={(xScale(d.categoria) ?? 0) + xScale.bandwidth() / 2}
            y={innerHeight + 14}
            textAnchor="end"
            fontSize={12}
            fill="#333"
            transform={`rotate(-45, ${(xScale(d.categoria) ?? 0) + xScale.bandwidth() / 2}, ${innerHeight + 14})`}
          >
            ${d.categoria}
          </text>
        ))}

        {/* Y axis */}
        <line x1={0} x2={0} y1={0} y2={innerHeight} stroke="#333" />
        {yTicks.map((tick) => (
          <text
            key={`y-${tick}`}
            x={-10}
            y={yScale(tick)}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize={12}
            fill="#333"
          >
            {tick}
          </text>
        ))}

        {/* Y axis label */}
        <text
          transform={`rotate(-90)`}
          x={-innerHeight / 2}
          y={-45}
          textAnchor="middle"
          fontSize={13}
          fill="#333"
        >
          {yLabel}
        </text>

        {/* X axis label */}
        {xLabel && (
          <text
            x={innerWidth / 2}
            y={innerHeight + 90}
            textAnchor="middle"
            fontSize={13}
            fill="#333"
          >
            {xLabel}
          </text>
        )}
      </g>
    </svg>
  );
}
