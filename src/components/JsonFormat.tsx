import React, { createContext, useContext } from "react"
import { Link } from "react-router-dom"

const JsonCtx = createContext({ depth: 0, pretty: true })

export const JsonKey = ({ children }: { children: string }) => <span className="text-white">"{children}"</span>
export const JsonBool = ({ children }: { children: boolean | string }) => <span className="text-white">{children}</span>
export const JsonStr = ({ children }: { children: string | any }) => <span className="text-white min-w-screen overflow-clip">"{children}"</span>
export const JsonAtrribute = ({ children }: { children: string }) => <span className="text-white">"<a href={children}>{children}</a>"</span>
export const JsonLink = ({ children }: { children: string }) => <span className="text-white"><Link to={children}>"{children}"</Link></span>
export const JsonNum = ({ children }: { children: number | string }) => <span className="text-white">{children}</span>
export const Punct = ({ children }: { children: string }) => <span className="text-neutral-400">{children}</span>

export const RainbowText = ({ children }: { children: string }) => (
  <span className="rainbow-text">"{children}"</span>
)

function Line({ depth, children }: { depth: number; children: React.ReactNode }) {
  const { pretty } = useContext(JsonCtx)
  if (!pretty) return <>{children}</>
  return <>{'\n' + '    '.repeat(depth)}{children}</>
}

export function JsonObject({ children }: { children: React.ReactNode }) {
  const { depth, pretty } = useContext(JsonCtx)
  const entries = React.Children.toArray(children)

  return (
    <>
      <Punct>{'{'}</Punct>
      <JsonCtx.Provider value={{ depth: depth + 1, pretty }}>
        {entries.map((child, i) => (
            <Line key={i} depth={depth + 1}>
            {child}
            {i < entries.length - 1 && <Punct>,</Punct>}
            </Line>
        ))}
      </JsonCtx.Provider>
      <Line depth={depth}><Punct>{'}'}</Punct></Line>
    </>
  )
}

export function JsonEntry({ name, children }: { name: string; children: React.ReactNode }) {
  return <><JsonKey>{name}</JsonKey><span className="text-neutral-400">: </span>{children}</>
}

export function JsonArray({ children }: { children: React.ReactNode }) {
  const { depth, pretty } = useContext(JsonCtx)
  const entries = React.Children.toArray(children)

  return (
    <>
      <Punct>{'['}</Punct>
      <JsonCtx.Provider value={{ depth: depth + 1, pretty }}>
        {entries.map((child, i) => (
            <Line key={i} depth={depth + 1}>
            {child}
            {i < entries.length - 1 && <Punct>,</Punct>}
            </Line>
        ))}
      </JsonCtx.Provider>
      <Line depth={depth}><Punct>{']'}</Punct></Line>
    </>
  )
}
