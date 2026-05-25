import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

export const Sparkline = ({
  data,
  height = 36,
  positive = true,
}: {
  data: number[];
  height?: number;
  positive?: boolean;
}) => {
  const series = data.map((v, i) => ({ i, v }));
  const color = positive ? "hsl(var(--primary))" : "hsl(var(--destructive))";
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`sg-${positive}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.45} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            cursor={false}
            contentStyle={{
              background: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 6,
              fontSize: 11,
              padding: "4px 8px",
            }}
            labelFormatter={() => ""}
            formatter={(v: any) => [v, ""]}
          />
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#sg-${positive})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
