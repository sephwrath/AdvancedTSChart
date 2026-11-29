import * as d3 from "d3";
import type { ChartDataPoint } from "../domain/ChartData";


interface ChartProps {
    data: ChartDataPoint[];
    width: number;
    height: number;
}

export function Chart({ data, width, height }: ChartProps) {

    const margin = {
        top: 20,
        right: 20,
        bottom: 40,
        left: 50
    };

    const x = d3.scaleTime()
        .domain(d3.extent(data, d => d.timestamp) as [Date, Date])
        .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.value) ?? 0])
        .nice()
        .range([height - margin.bottom, margin.top]);

    const line = d3.line<ChartDataPoint>()
        .x(d => x(d.timestamp))
        .y(d => y(d.value));

    return (
        <svg width={width} height={height}>

            <g transform={`translate(0,${height - margin.bottom})`}>
                 {x.ticks(5).map(tick => (
                <g key={tick.getTime()} transform={`translate(${x(tick)},0)`}>
                    <line y2={6} stroke="currentColor" />
                    <text y={20} textAnchor="middle" fontSize={11}>
                        {d3.timeFormat("%d %b")(tick)}
                    </text>
                </g>
            ))}
            </g>
            <g transform={`translate(${margin.left},0)`}>
                {y.ticks(5).map(tick => (
                <g key={tick} transform={`translate(0,${y(tick)})`}>
                    <line x2={-6} stroke="currentColor" />
                    <text x={-10} dy="0.32em" textAnchor="end" fontSize={11}>
                        {tick}
                    </text>
                </g>
            ))}
            </g>

            <path
                d={line(data) ?? ""}
                fill="none"
                stroke="steelblue"
                strokeWidth={2}
                />

        </svg>
    );
}