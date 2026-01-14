import type { JSX } from "react";
import {
  WiDaySunny,
  WiCloudy,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiNa,
} from "react-icons/wi";

interface Props {
  code?: number;
  size?: number;
}

const weatherIconMap: Record<number, JSX.Element> = {
  0: <WiDaySunny />,
  1: <WiCloudy />,
  2: <WiCloudy />,
  3: <WiCloudy />,
  45: <WiFog />,
  48: <WiFog />,
  51: <WiRain />,
  53: <WiRain />,
  55: <WiRain />,
  61: <WiRain />,
  63: <WiRain />,
  65: <WiRain />,
  71: <WiSnow />,
  73: <WiSnow />,
  75: <WiSnow />,
  95: <WiThunderstorm />,
  96: <WiThunderstorm />,
  97: <WiThunderstorm />,
};

const WeatherBadge = ({ code, size = 32 }: Props) => {
  const icon = weatherIconMap[code ?? -1] || <WiNa />;
  return <span style={{ fontSize: size }}>{icon}</span>;
};

export default WeatherBadge;
