import { useEffect, useState } from "react"
import { JsonStr } from "./JsonFormat"

export default function LiveTimestamp() {
  const [now, setNow] = useState(() => new Date().toISOString())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date().toISOString()), 100) // 100ms = ดูกระตุก/ผิดปกติ
    return () => clearInterval(id)
  }, [])
  return <JsonStr>{now}</JsonStr>
}