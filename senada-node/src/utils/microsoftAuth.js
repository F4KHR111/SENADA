'use strict'

const jwt = require('jsonwebtoken')
const jwksRsa = require('jwks-rsa')
const env = require('../config/env')

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const jwksClient = jwksRsa({
  jwksUri: 'https://login.microsoftonline.com/common/discovery/v2.0/keys',
  cache: true,
  cacheMaxAge: 60 * 60 * 1000,
  rateLimit: true,
  jwksRequestsPerMinute: 10,
})

function getSigningKey(kid) {
  return new Promise((resolve, reject) => {
    jwksClient.getSigningKey(kid, (err, key) => {
      if (err) return reject(err)
      resolve(key.getPublicKey())
    })
  })
}

/**
 * Verifikasi Microsoft Entra ID / MSA v2.0 ID Token secara kriptografis melalui JWKS resmi Microsoft.
 */
async function verifyMicrosoftIdToken(idToken) {
  if (!env.microsoft.clientId) {
    const err = new Error('Konfigurasi AZURE_CLIENT_ID belum diatur di server.')
    err.statusCode = 500
    throw err
  }

  const decoded = jwt.decode(idToken, { complete: true })
  if (!decoded || !decoded.header?.kid || !decoded.payload) {
    const err = new Error('Token verifikasi Microsoft tidak valid.')
    err.statusCode = 401
    throw err
  }

  const { tid } = decoded.payload
  if (!tid || !UUID_REGEX.test(tid)) {
    const err = new Error('Tenant ID pada token Microsoft tidak valid.')
    err.statusCode = 401
    throw err
  }

  let signingKey
  try {
    signingKey = await getSigningKey(decoded.header.kid)
  } catch {
    const err = new Error('Gagal mengambil kunci publik verifikasi Microsoft.')
    err.statusCode = 401
    throw err
  }

  let verified
  try {
    verified = jwt.verify(idToken, signingKey, {
      algorithms: ['RS256'],
      audience: env.microsoft.clientId,
      issuer: `https://login.microsoftonline.com/${tid}/v2.0`,
    })
  } catch {
    const err = new Error('Verifikasi token Microsoft gagal atau sudah kadaluarsa.')
    err.statusCode = 401
    throw err
  }

  const msEmail = (verified.email || verified.preferred_username || '').trim().toLowerCase()
  const msOid = (verified.oid || verified.sub || '').trim()

  if (!msEmail || !msOid) {
    const err = new Error('Token Microsoft tidak menyertakan email atau identitas akun.')
    err.statusCode = 401
    throw err
  }

  return {
    msEmail,
    msOid,
    tid,
    name: verified.name || msEmail,
  }
}

module.exports = { verifyMicrosoftIdToken }
