import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App, { getRoutePaths } from './App'
import { HeadCollectorContext, renderHeadTags, type HeadData } from './components/Seo'
import { config } from './config/site'

export { getRoutePaths, config }

/** Renders one route to static HTML (waits for lazy routes) and returns head tags collected from <Seo>. */
export async function render(url: string): Promise<{ html: string; head: string }> {
  const collector: { data?: HeadData } = {}
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <HeadCollectorContext.Provider value={collector}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HeadCollectorContext.Provider>
    </StrictMode>,
  )
  let html = ''
  for await (const chunk of prelude as unknown as AsyncIterable<{ toString(): string }>) html += chunk.toString()
  return { html, head: collector.data ? renderHeadTags(collector.data) : '' }
}
