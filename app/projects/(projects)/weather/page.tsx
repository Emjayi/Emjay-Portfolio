"use client"

import { useLocale } from "@/app/components/locale-provider"

import type React from "react"

import { useState, useEffect } from "react"
import { getWeatherData } from "./actions"
import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import { Loader2 } from "lucide-react"

const conditionsFa: Record<string, string> = {
  "Clear": "صاف", "Clear sky": "آسمان صاف", "Mainly Clear": "اغلب صاف",
  "Mainly clear": "اغلب صاف", "Partly Cloudy": "کمی ابری", "Partly cloudy": "کمی ابری",
  "Cloudy": "ابری", "Overcast": "تمام‌ابری", "Fog": "مه", "Depositing rime fog": "مه یخ‌زن",
  "Drizzle": "ریزباران", "Light drizzle": "ریزباران سبک", "Moderate drizzle": "ریزباران متوسط",
  "Dense drizzle": "ریزباران شدید", "Freezing Drizzle": "ریزباران یخ‌زن",
  "Light freezing drizzle": "ریزباران یخ‌زن سبک", "Dense freezing drizzle": "ریزباران یخ‌زن شدید",
  "Rain": "باران", "Slight rain": "باران سبک", "Moderate rain": "باران متوسط", "Heavy rain": "باران شدید",
  "Freezing Rain": "باران یخ‌زن", "Light freezing rain": "باران یخ‌زن سبک",
  "Heavy freezing rain": "باران یخ‌زن شدید", "Snow": "برف", "Slight snow fall": "برف سبک",
  "Moderate snow fall": "برف متوسط", "Heavy snow fall": "برف شدید", "Snow Grains": "دانه‌های برف",
  "Snow grains": "دانه‌های برف", "Rain Showers": "رگبار باران", "Slight rain showers": "رگبار سبک",
  "Moderate rain showers": "رگبار متوسط", "Violent rain showers": "رگبار شدید", "Snow Showers": "رگبار برف",
  "Slight snow showers": "رگبار سبک برف", "Heavy snow showers": "رگبار شدید برف",
  "Thunderstorm": "رعدوبرق", "Thunderstorm with slight hail": "رعدوبرق همراه با تگرگ سبک",
  "Thunderstorm with heavy hail": "رعدوبرق همراه با تگرگ شدید", "Unknown": "نامشخص",
  "Unknown weather condition": "وضعیت هوا نامشخص است.",
  "City not found. Please check the spelling and try again.": "شهر پیدا نشد. املای نام را بررسی کنید و دوباره امتحان کنید.",
  "Failed to geocode city": "پیدا کردن موقعیت شهر ممکن نشد.",
  "Failed to fetch weather data": "دریافت اطلاعات هواشناسی ممکن نشد.",
}

export default function WeatherApp() {
  const locale = useLocale()
  const tr = (en: string, fa: string) => locale === "fa" ? fa : en

  const defaultCity = locale === "fa" ? "Tehran" : "Dubai"
  const weatherLabel = (label: string) => locale === "fa" ? conditionsFa[label] ?? label : label
  const [city, setCity] = useState(defaultCity)
  const [weatherData, setWeatherData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Fetch Dubai weather on component mount
    const fetchInitialWeather = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await getWeatherData(defaultCity)
        setWeatherData(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : tr("Failed to fetch weather data", "دریافت اطلاعات هواشناسی ممکن نشد"))
        setWeatherData(null)
      } finally {
        setLoading(false)
      }
    }

    fetchInitialWeather()
  }, [defaultCity])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!city.trim()) return

    setLoading(true)
    setError(null)

    try {
      const data = await getWeatherData(city)
      setWeatherData(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : tr("Failed to fetch weather data", "دریافت اطلاعات هواشناسی ممکن نشد"))
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-[24rem] flex-col justify-center max-w-3xl mx-auto px-4 py-8 sm:px-7 md:py-12">


      <h2 className="mb-6 text-3xl font-bold">{tr("Weather","وضعیت هوا")}</h2>
      <form onSubmit={handleSubmit} className="mb-8 flex flex-col md:flex-row gap-4">
        <Input
          type="text"
          value={city === defaultCity ? "" : city}
          dir="auto"
          aria-label={tr("City","شهر")}
          onChange={(e) => setCity(e.target.value)}
          placeholder={tr("ENTER CITY NAME", "نام شهر را وارد کنید")}
          className="flex-1 border-4 border-zinc-700 rounded-none h-14 text-lg uppercase placeholder:text-gray-500"
        />
        <Button
          type="submit"
          disabled={loading || !city.trim()}
          className="bg-black text-white border-4 border-zinc-700 rounded-none h-14 px-8 hover:bg-zinc-800 hover:text-white transition-none text-lg"
        >
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : tr("GET WEATHER", "نمایش وضعیت هوا")}
        </Button>
      </form>

      {error && (
        <div className="border-4 border-zinc-700 p-6 mb-8 bg-zinc-900">
          <h2 className="text-2xl font-bold mb-4 uppercase">{tr("ERROR", "خطا")}</h2>
          <p className="text-lg">{weatherLabel(error)}</p>
        </div>
      )}

      {weatherData && (
        <div className="border-4 border-zinc-700 p-6 bg-zinc-900">
          <h2 className="text-2xl font-bold mb-4 uppercase border-b-4 border-zinc-700 pb-2">
            <bdi>{locale === "fa" && weatherData.name === "Tehran" ? "تهران" : weatherData.name}</bdi> <bdi>{weatherData.sys.country}</bdi>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-4 border-zinc-700 p-4">
              <h3 className="text-xl font-bold mb-2 uppercase">{tr("CURRENT CONDITIONS", "وضعیت فعلی")}</h3>
              <p className="text-5xl font-bold mb-4">{Math.round(weatherData.main.temp)}{tr("°C"," درجهٔ سانتی‌گراد")}</p>
              <p className="text-xl uppercase">{weatherLabel(weatherData.weather[0].main)}</p>
              <p className="text-lg">{weatherLabel(weatherData.weather[0].description)}</p>
            </div>

            <div className="border-4 border-zinc-700 p-4">
              <h3 className="text-xl font-bold mb-2 uppercase">{tr("DETAILS", "جزئیات")}</h3>
              <ul className="space-y-2 text-lg">
                <li className="flex justify-between">
                  <span>{tr("FEELS LIKE:", "دمای احساسی:")}</span>
                  <span>{Math.round(weatherData.main.feels_like)}{tr("°C"," درجهٔ سانتی‌گراد")}</span>
                </li>
                <li className="flex justify-between">
                  <span>{tr("HUMIDITY:", "رطوبت:")}</span>
                  <span>{weatherData.main.humidity}%</span>
                </li>
                <li className="flex justify-between">
                  <span>{tr("WIND:", "باد:")}</span>
                  <span>{Math.round(weatherData.wind.speed * 3.6)} {tr("km/h","کیلومتر بر ساعت")}</span>
                </li>
                <li className="flex justify-between">
                  <span>{tr("PRESSURE:", "فشار هوا:")}</span>
                  <span>{weatherData.main.pressure} hPa</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 border-4 border-zinc-700 p-4">
            <h3 className="text-xl font-bold mb-2 uppercase">{tr("MIN / MAX", "کمینه و بیشینه")}</h3>
            <div className="flex justify-between text-lg">
              <span>{tr("MIN:", "کمینه:")} {Math.round(weatherData.main.temp_min)}{tr("°C"," درجهٔ سانتی‌گراد")}</span>
              <span>{tr("MAX:", "بیشینه:")} {Math.round(weatherData.main.temp_max)}{tr("°C"," درجهٔ سانتی‌گراد")}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
