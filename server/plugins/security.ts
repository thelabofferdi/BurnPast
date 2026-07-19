import { randomBytes } from 'node:crypto'

const addNonceToTags = (html: string, nonce: string): string => {
  return html
    .replace(/<script(?![^>]*\bnonce=)/gi, `<script nonce="${nonce}"`)
    .replace(/<style(?![^>]*\bnonce=)/gi, `<style nonce="${nonce}"`)
}

const createCsp = (nonce: string): string => {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'`,
    "script-src-attr 'none'",
    "style-src 'self'",
    `style-src-elem 'self' 'nonce-${nonce}'`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests'
  ].join('; ')
}

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (htmlContext, { event }) => {
    const nonce = randomBytes(16).toString('base64')
    event.context.cspNonce = nonce

    htmlContext.head = htmlContext.head.map((chunk) => addNonceToTags(chunk, nonce))
    htmlContext.bodyPrepend = htmlContext.bodyPrepend.map((chunk) => addNonceToTags(chunk, nonce))
    htmlContext.body = htmlContext.body.map((chunk) => addNonceToTags(chunk, nonce))
    htmlContext.bodyAppend = htmlContext.bodyAppend.map((chunk) => addNonceToTags(chunk, nonce))
  })

  nitroApp.hooks.hook('render:response', (response, context) => {
    if (response.headers && !Array.isArray(response.headers)) {
      delete response.headers['x-powered-by']
      delete response.headers['X-Powered-By']

      const nonce = context.event.context.cspNonce
      if (typeof nonce === 'string') {
        response.headers['Content-Security-Policy'] = createCsp(nonce)
      }
    }
  })

  nitroApp.hooks.hook('beforeResponse', (_event, response) => {
    if (response.headers instanceof Headers) {
      response.headers.delete('x-powered-by')
      response.headers.delete('X-Powered-By')
    } else if (response.headers && !Array.isArray(response.headers)) {
      delete response.headers['x-powered-by']
      delete response.headers['X-Powered-By']
    }
  })
})
