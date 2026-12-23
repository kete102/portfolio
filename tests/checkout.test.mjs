import assert from 'node:assert/strict'
import test from 'node:test'
import { available, initial, transition } from '../src/lib/checkout.ts'

for (const [first, second] of [['A','B'], ['B','A']]) {
	test(`${first} wins the last reservation; ${second} can retry after expiry`, () => {
		const contested = transition(transition(initial(), first), second)
		assert.equal(contested.orders[first], 'Reserved')
		assert.equal(contested.orders[second], 'Unavailable')
		assert.equal(available(contested), false)
		const expired = transition(contested, 'expire')
		assert.equal(available(expired), true)
		assert.equal(transition(expired, 'pay'), expired)
		assert.equal(transition(expired, second).orders[second], 'Reserved')
	})
}
test('duplicate payment and expiry cannot consume or release a sold item', () => {
	const paid = transition(transition(initial(), 'A'), 'pay')
	const repeated = transition(paid, 'duplicate')
	assert.equal(repeated.log.length, paid.log.length + 1)
	assert.deepEqual(repeated.orders, { A: 'Paid', B: 'Not started' })
	assert.equal(available(repeated), false)
	assert.equal(transition(repeated, 'expire'), repeated)
	assert.equal(transition(repeated, 'B').orders.B, 'Unavailable')
	assert.deepEqual(transition(repeated, 'reset'), initial())
})
