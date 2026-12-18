// CloudFront Function (JS 2.0 runtime), viewer-request event (D33, D44).
// Paste this whole file into the console; changing it means pasting it again.
//
// - Apex host -> 301 to the same path and query on https://www.budhilthijm.com
// - /projects/<slug> (optional trailing slash) -> /projects/<slug>/index.html,
//   the page the post-build script wrote with that project's own tags (D63)
// - Last path segment without a file extension -> rewritten to /index.html
// - Anything else passes through unchanged, so a missing asset gets a 404 (D37)

/* exported handler */

var APEX_HOST = 'budhilthijm.com'
var WWW_ORIGIN = 'https://www.budhilthijm.com'

function buildQuery(querystring) {
  var parts = []
  Object.keys(querystring || {}).forEach(function (key) {
    var param = querystring[key]
    if (param.multiValue) {
      param.multiValue.forEach(function (item) {
        parts.push(key + '=' + item.value)
      })
    } else {
      parts.push(key + '=' + param.value)
    }
  })
  return parts.length ? '?' + parts.join('&') : ''
}

function handler(event) {
  var request = event.request
  var host = request.headers.host && request.headers.host.value

  if (host === APEX_HOST) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: {
          value: WWW_ORIGIN + request.uri + buildQuery(request.querystring),
        },
      },
    }
  }

  var project = /^\/projects\/([^/.]+)\/?$/.exec(request.uri)
  if (project) {
    request.uri = '/projects/' + project[1] + '/index.html'
    return request
  }

  var lastSegment = request.uri.split('/').pop()
  if (lastSegment.indexOf('.') === -1) {
    request.uri = '/index.html'
  }

  return request
}
