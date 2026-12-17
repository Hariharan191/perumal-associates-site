import { DotLottieReact, type DotLottie } from '@lottiefiles/dotlottie-react'
import { useCallback, useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageProvider'
import type { MessageKeyType } from '../i18n/messages'
import bankLoanAnimation from '../assets/lottie/bank-loan.lottie?url'
import businessLoanAnimation from '../assets/lottie/business-loan.lottie?url'
import mortgageAnimation from '../assets/lottie/mortgage.lottie?url'

function LottieScene({ src }: { src: string }) {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<DotLottie | null>(null)
  const inViewRef = useRef(false)

  const setPlayer = useCallback((player: DotLottie | null) => {
    playerRef.current = player
    if (player && inViewRef.current && !reduce) {
      player.stop()
      player.play()
    }
  }, [reduce])

  useEffect(() => {
    const container = containerRef.current
    if (reduce || !container || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting
      const player = playerRef.current
      if (!player) return

      if (entry.isIntersecting) {
        player.stop()
        player.play()
      } else {
        player.pause()
      }
    }, { threshold: 0.35 })

    observer.observe(container)
    return () => {
      observer.disconnect()
      playerRef.current?.pause()
    }
  }, [reduce])

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <DotLottieReact
        src={src}
        autoplay={false}
        loop={false}
        dotLottieRefCallback={setPlayer}
        className="h-full w-full"
        aria-hidden="true"
      />
    </div>
  )
}

const journeys: {
  titleKey: MessageKeyType
  descriptionKey: MessageKeyType
  animation: string
  creator: string
  creatorUrl: string
  sourceUrl: string
  tone: string
}[] = [
  {
    titleKey: 'journey.bankingTitle',
    descriptionKey: 'journey.bankingText',
    animation: bankLoanAnimation,
    creator: 'Rafif Muhammad M.R',
    creatorUrl: 'https://lottiefiles.com/ajttkhqszd544bi2',
    sourceUrl: 'https://lottiefiles.com/free-animation/bank-loan-BUa8oTefPe',
    tone: 'bg-navy-50',
  },
  {
    titleKey: 'journey.homeTitle',
    descriptionKey: 'journey.homeText',
    animation: mortgageAnimation,
    creator: 'Mahendra Bhunwal',
    creatorUrl: 'https://lottiefiles.com/mahendra',
    sourceUrl: 'https://lottiefiles.com/free-animation/mortgage-6I4CP3lWQO',
    tone: 'bg-gold-50',
  },
  {
    titleKey: 'journey.businessTitle',
    descriptionKey: 'journey.businessText',
    animation: businessLoanAnimation,
    creator: 'Madhu',
    creatorUrl: 'https://lottiefiles.com/madhu',
    sourceUrl: 'https://lottiefiles.com/free-animation/business-loan-ITt46vGsLX',
    tone: 'bg-navy-50',
  },
]

export function JourneyIllustrations() {
  const { t } = useLanguage()
  return (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {journeys.map(({ titleKey, descriptionKey, animation, creator, creatorUrl, sourceUrl, tone }) => (
          <article key={titleKey} className="card card-hover p-5 sm:p-6">
            <div className={`mb-5 h-44 overflow-hidden rounded-xl p-3 sm:h-48 ${tone}`}>
              <LottieScene src={animation} />
            </div>
            <h3 className="text-xl">{t(titleKey)}</h3>
            <p className="mt-2 text-sm text-ink-soft">{t(descriptionKey)}</p>
            <p className="mt-4 text-xs text-ink-soft">
              Animation by <a className="underline underline-offset-2" href={creatorUrl} target="_blank" rel="noopener noreferrer">{creator}</a>
              {' · '}
              <a className="underline underline-offset-2" href={sourceUrl} target="_blank" rel="noopener noreferrer">LottieFiles</a>
            </p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-center text-xs text-ink-soft">
        {t('journey.license')} <a className="underline underline-offset-2" href="https://lottiefiles.com/page/license" target="_blank" rel="noopener noreferrer">Lottie Simple License</a>.
      </p>
    </>
  )
}
