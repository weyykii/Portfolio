import { useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import type fr from './content/fr'
import { LiquidButton, LiquidLink } from './LiquidControl'
import './terminal.css'

const commands = ['help', 'whoami', 'projects', 'skills', 'cv', 'memoire', 'contact', 'theme', 'lang', 'clear'] as const
const completions = [...commands, 'theme light', 'theme dark', 'lang fr', 'lang en']
type Theme = 'light' | 'dark'
export type Language = 'fr' | 'en'
type Reply =
  | { kind: 'help' | 'whoami' | 'projects' | 'skills' | 'cv' | 'memoire' | 'contact' | 'sudo' | 'unknown' }
  | { kind: 'theme'; value: Theme }
  | { kind: 'lang'; value: Language }
  | { kind: 'usage'; command: string }
type Entry = { id: number; line: string; reply: Reply }
type Props = {
  copy: typeof fr
  dark: boolean
  language: Language
  onTheme: (dark: boolean) => void
  onLanguage: (language: Language) => void
}
const syntax: Record<string, string> = { theme: 'theme [light|dark]', lang: 'lang [fr|en]' }

function Output({ copy, reply }: { copy: Props['copy']; reply: Reply }) {
  const { terminal, stations } = copy
  switch (reply.kind) {
    case 'help':
      return <dl className="shell-help">{commands.map(command =>
        <div key={command}><dt>{syntax[command] ?? command}</dt><dd>{terminal.help[command]}</dd></div>
      )}</dl>
    case 'whoami': return <div>{stations.bio}</div>
    case 'projects': return <ul>{stations.items.map(project => <li key={project.title}>{project.title}</li>)}</ul>
    case 'skills': return <div>{stations.tech.join(' · ')}</div>
    case 'cv': return <LiquidLink href="./cv.pdf" download>{stations.cv} ↓</LiquidLink>
    case 'memoire': return <LiquidLink href="./memoire.pdf" download>{stations.download} ↓</LiquidLink>
    case 'contact': return <ul>{stations.channels.map((name, index) => <li key={name}><LiquidLink href={stations.links[index]}>{name} ↗</LiquidLink></li>)}</ul>
    case 'theme': return terminal.themes[reply.value]
    case 'lang': return terminal.languages[reply.value]
    case 'usage': return <>{terminal.usage} · <code>{reply.command}</code></>
    case 'sudo': return terminal.sudo
    case 'unknown': return terminal.unknown
  }
}

export default function Terminal({ copy, dark, language, onTheme, onLanguage }: Props) {
  const { terminal } = copy
  const [line, setLine] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [showWelcome, setShowWelcome] = useState(true)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const nextId = useRef(0)
  const history = useRef<string[]>([])
  const historyIndex = useRef(0)
  const draft = useRef('')
  const output = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useLayoutEffect(() => {
    const log = output.current
    if (log) log.scrollTop = log.scrollHeight
  }, [entries, copy])

  function submit(event: FormEvent) {
    event.preventDefault()
    const typed = line.trim()
    if (!typed) return
    const [command, ...args] = typed.toLowerCase().split(/\s+/)
    const arg = args.at(0)
    history.current.push(typed)
    historyIndex.current = history.current.length
    setLine('')
    setSuggestions([])
    draft.current = ''
    input.current?.focus({ preventScroll: true })
    let reply: Reply

    switch (command) {
      case 'clear':
        if (args.length) { reply = { kind: 'usage', command }; break }
        setEntries([])
        setShowWelcome(false)
        return
      case 'theme':
        if (args.length > 1 || (arg !== undefined && arg !== 'light' && arg !== 'dark')) {
          reply = { kind: 'usage', command: syntax.theme }
          break
        }
        if (arg) onTheme(arg === 'dark')
        reply = { kind: 'theme', value: arg ?? (dark ? 'dark' : 'light') }
        break
      case 'lang':
        if (args.length > 1 || (arg !== undefined && arg !== 'fr' && arg !== 'en')) {
          reply = { kind: 'usage', command: syntax.lang }
          break
        }
        if (arg) onLanguage(arg)
        reply = { kind: 'lang', value: arg ?? language }
        break
      case 'help': case 'whoami': case 'projects': case 'skills':
      case 'cv': case 'memoire': case 'contact':
        reply = args.length ? { kind: 'usage', command } : { kind: command }
        break
      case 'sudo': reply = { kind: 'sudo' }; break
      default: reply = { kind: 'unknown' }
    }

    const id = nextId.current++
    setEntries(previous => [...previous, { id, line: typed, reply }])
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (!history.current.length) return
      event.preventDefault()
      const end = history.current.length
      if (historyIndex.current === end) draft.current = line
      const step = event.key === 'ArrowUp' ? -1 : 1
      historyIndex.current = Math.max(0, Math.min(end, historyIndex.current + step))
      setLine(history.current[historyIndex.current] ?? draft.current)
      setSuggestions([])
    } else if (event.key === 'Tab' && line.trim() && !suggestions.length) {
      const prefix = line.trimStart().toLowerCase().replace(/\s+/g, ' ')
      const matches = completions.filter(option => option.startsWith(prefix) && option !== prefix)
      if (!matches.length) return
      event.preventDefault()
      if (matches.length === 1) setLine(matches[0])
      else setSuggestions(matches)
    }
  }

  return <section className="station shell-station" id="terminal" data-stop aria-labelledby="shell-title">
    <div className="shell-copy">
      <h2 id="shell-title">{terminal.title}</h2>
      <p id="shell-instructions">{terminal.hint}</p>
    </div>
    <div className="shell glass">
      <div className="shell-title"><span className="shell-indicator" aria-hidden="true"/><strong>{copy.brand} / {terminal.title}</strong></div>
      <div ref={output} className="shell-log" role="log" aria-label={terminal.output} tabIndex={0} data-lenis-prevent>
        {showWelcome && <div>{terminal.welcome}</div>}
        {entries.map(entry => <div className="shell-entry" key={entry.id}>
          <div className="shell-command"><span aria-hidden="true">$ </span>{entry.line}</div>
          <div className="shell-reply"><Output copy={copy} reply={entry.reply}/></div>
        </div>)}
      </div>
      {suggestions.length > 0 && <div className="shell-suggestions" role="status">{terminal.suggestions} · {suggestions.join(' / ')}</div>}
      <form className="shell-form" onSubmit={submit}>
        <span aria-hidden="true">$</span>
        <input ref={input} value={line} aria-label={terminal.input} aria-describedby="shell-instructions" placeholder="help"
          autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" maxLength={240}
          onChange={event => {
            setLine(event.target.value)
            historyIndex.current = history.current.length
            setSuggestions([])
          }}
          onKeyDown={handleKey}/>
        <LiquidButton type="submit">{terminal.run} <span aria-hidden="true">↵</span></LiquidButton>
      </form>
    </div>
  </section>
}
