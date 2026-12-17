import { expect, test } from 'vitest'
import { rollCall, wings } from './wings'

test('Group 5 has five wings', () => {
  expect(wings).toHaveLength(5)
})

test('roll call ignores blanks and duplicates', () => {
  expect(rollCall(['Tarif', ' Tarif ', '', 'Azim'])).toBe('২ জন যোগ দিয়েছেন')
})
