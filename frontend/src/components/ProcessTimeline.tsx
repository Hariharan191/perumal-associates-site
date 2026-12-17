import { Reveal } from './Reveal'

export function ProcessTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.06} className="card card-hover relative h-full p-6">
          <span className="font-display text-4xl font-semibold text-gold-500/80" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-3 text-lg">{s.title}</h3>
          <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}
