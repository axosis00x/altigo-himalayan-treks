"use client";

import { useEffect, useState } from "react";

import type { Locale } from "@/lib/locale";

type CurrentWeather = { temperature: number; windspeed: number; weathercode: number };

const weatherCodeLabelEn: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
  99: "Thunderstorm with heavy hail",
};

const weatherCodeLabelZh: Record<number, string> = {
  0: "晴朗",
  1: "大致晴朗",
  2: "局部多云",
  3: "阴天",
  45: "有雾",
  48: "雾凇",
  51: "小毛毛雨",
  53: "中等毛毛雨",
  55: "浓毛毛雨",
  56: "冻毛毛雨",
  57: "强冻毛毛雨",
  61: "小雨",
  63: "中雨",
  65: "大雨",
  66: "冻雨",
  67: "强冻雨",
  71: "小雪",
  73: "中雪",
  75: "大雪",
  77: "冰粒",
  80: "小阵雨",
  81: "中阵雨",
  82: "强阵雨",
  85: "小阵雪",
  86: "强阵雪",
  95: "雷暴",
  96: "伴冰雹雷暴",
  99: "强冰雹雷暴",
};

const weatherCodeLabelEs: Record<number, string> = {
  0: "Cielo despejado",
  1: "Mayormente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla con escarcha",
  51: "Llovizna ligera",
  53: "Llovizna moderada",
  55: "Llovizna intensa",
  56: "Llovizna helada",
  57: "Llovizna helada intensa",
  61: "Lluvia ligera",
  63: "Lluvia moderada",
  65: "Lluvia fuerte",
  66: "Lluvia helada",
  67: "Lluvia helada fuerte",
  71: "Nieve ligera",
  73: "Nieve moderada",
  75: "Nieve fuerte",
  77: "Granizo fino",
  80: "Chubascos ligeros",
  81: "Chubascos moderados",
  82: "Chubascos fuertes",
  85: "Chubascos de nieve ligeros",
  86: "Chubascos de nieve fuertes",
  95: "Tormenta",
  96: "Tormenta con granizo",
  99: "Tormenta con granizo fuerte",
};

const COPY = {
  en: {
    title: "Weather now",
    loading: "Loading…",
    error: "Weather isn't available right now.",
    wind: "wind",
    labels: weatherCodeLabelEn,
  },
  es: {
    title: "Tiempo actual",
    loading: "Cargando…",
    error: "El clima no está disponible por ahora.",
    wind: "viento",
    labels: weatherCodeLabelEs,
  },
  zh: {
    title: "当前天气",
    loading: "加载中…",
    error: "暂时无法获取天气信息。",
    wind: "风速",
    labels: weatherCodeLabelZh,
  },
};

export default function Weather({ lat, lng, locale }: { lat: number; lng: number; locale: Locale }) {
  const copy = COPY[locale];
  const [weather, setWeather] = useState<CurrentWeather | "error" | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true&timezone=auto`,
      { signal: controller.signal },
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => setWeather(data?.current_weather ?? "error"))
      .catch(() => {
        if (!controller.signal.aborted) setWeather("error");
      });
    return () => controller.abort();
  }, [lat, lng]);

  return (
    <div>
      <dt className="text-sm text-muted-foreground">{copy.title}</dt>
      <dd className="mt-1 font-medium">
        {weather === null
          ? copy.loading
          : weather === "error"
            ? copy.error
            : [
                `${weather.temperature}°C`,
                copy.labels[weather.weathercode],
                `${copy.wind} ${weather.windspeed} km/h`,
              ]
                .filter(Boolean)
                .join(", ")}
      </dd>
    </div>
  );
}
