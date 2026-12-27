import { describe, it, expect } from 'vitest'
import { AxiosError, AxiosHeaders } from 'axios'
import { getApiErrorMessage } from '@/services/api'

function makeAxiosError(status?: number, data?: unknown): AxiosError {
  const error = new AxiosError('Request failed')
  if (status !== undefined) {
    error.response = {
      status,
      statusText: 'Error',
      headers: {},
      config: { headers: new AxiosHeaders() },
      data,
    }
  }
  return error
}

describe('getApiErrorMessage', () => {
  it('returns fallback for non-axios errors', () => {
    expect(getApiErrorMessage(new Error('Boom'), 'Fallback')).toBe('Fallback')
  })

  it('returns network error message when response is missing', () => {
    expect(getApiErrorMessage(makeAxiosError())).toContain('Tidak dapat terhubung ke server')
  })

  it('returns first validation field error on 422', () => {
    const err = makeAxiosError(422, {
      message: 'The given data was invalid.',
      errors: {
        title: ['Judul board wajib diisi.'],
      },
    })
    expect(getApiErrorMessage(err)).toBe('Judul board wajib diisi.')
  })

  it('returns friendly rate limit message on 429', () => {
    expect(getApiErrorMessage(makeAxiosError(429, {}))).toContain('Terlalu banyak percobaan')
  })

  it('returns forbidden message on 403', () => {
    expect(getApiErrorMessage(makeAxiosError(403, {}))).toContain('tidak memiliki izin')
  })

  it('returns not found message on 404', () => {
    expect(getApiErrorMessage(makeAxiosError(404, {}))).toContain('tidak ditemukan')
  })

  it('returns server error message on 500+', () => {
    expect(getApiErrorMessage(makeAxiosError(500, {}))).toContain('kesalahan pada server')
  })
})
