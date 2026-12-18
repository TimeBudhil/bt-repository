// R9.4, R9.5, R9.8, D33, D37, D44: seam is the CloudFront Function's handler,
// called with viewer-request events built inline.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'

type CfFields = Record<string, { value: string }>
type Req = { uri: string; headers: CfFields; querystring: CfFields }
type Result = Req & { statusCode?: number }

// The file is plain function-runtime JS that declares `handler` globally.
const source = readFileSync(
  join(root, 'infra/cloudfront/viewer-request.js'),
  'utf8',
)
const handler = new Function(`${source}\nreturn handler`)() as (e: {
  request: Req
}) => Result

const call = (
  host: string,
  uri: string,
  querystring: Req['querystring'] = {},
) =>
  handler({
    request: { uri, headers: { host: { value: host } }, querystring },
  })

describe('CloudFront viewer-request function', () => {
  it('redirects the apex host to the same path on www with a 301', () => {
    const res = call('budhilthijm.com', '/thoughts/a-free-heart')
    expect(res.statusCode).toBe(301)
    expect(res.headers.location.value).toBe(
      'https://www.budhilthijm.com/thoughts/a-free-heart',
    )
  })

  it('keeps the query string on the apex redirect', () => {
    const res = call('budhilthijm.com', '/', { a: { value: '1' } })
    expect(res.headers.location.value).toBe('https://www.budhilthijm.com/?a=1')
  })

  it('serves index.html for the www root and an extensionless path', () => {
    expect(call('www.budhilthijm.com', '/').uri).toBe('/index.html')
    expect(call('www.budhilthijm.com', '/anything').uri).toBe('/index.html')
  })

  it('serves index.html for a nested thought path', () => {
    const res = call('www.budhilthijm.com', '/thoughts/a-free-heart')
    expect(res.statusCode).toBeUndefined()
    expect(res.uri).toBe('/index.html')
  })

  it('passes an asset path through unchanged so a missing file stays a 404', () => {
    const res = call('www.budhilthijm.com', '/assets/nope.js')
    expect(res.statusCode).toBeUndefined()
    expect(res.uri).toBe('/assets/nope.js')
  })

  // R18.3, D44
  it("rewrites a project path to that project's own index.html", () => {
    const res = call('www.budhilthijm.com', '/projects/nexpath')
    expect(res.statusCode).toBeUndefined()
    expect(res.uri).toBe('/projects/nexpath/index.html')
  })

  it('rewrites a project path with a trailing slash the same way', () => {
    expect(call('www.budhilthijm.com', '/projects/nexpath/').uri).toBe(
      '/projects/nexpath/index.html',
    )
  })

  it('leaves /projects and files under a project folder alone', () => {
    expect(call('www.budhilthijm.com', '/projects').uri).toBe('/index.html')
    expect(call('www.budhilthijm.com', '/projects/nexpath/og.png').uri).toBe(
      '/projects/nexpath/og.png',
    )
  })

  it('still redirects the apex host for a project path', () => {
    const res = call('budhilthijm.com', '/projects/nexpath')
    expect(res.statusCode).toBe(301)
    expect(res.headers.location.value).toBe(
      'https://www.budhilthijm.com/projects/nexpath',
    )
  })
})
