export type Customer = 'A' | 'B'
export type Action = Customer | 'pay' | 'duplicate' | 'expire' | 'reset'
type Order = 'Not started' | 'Reserved' | 'Unavailable' | 'Paid' | 'Expired'
export interface Checkout {
	orders: Record<Customer, Order>
	log: string[]
}
export function initial(): Checkout {
	return { orders: { A: 'Not started', B: 'Not started' }, log: [] }
}
export function available(state: Checkout) {
	return !Object.values(state.orders).some(order => order === 'Reserved' || order === 'Paid')
}
export function transition(state: Checkout, action: Action): Checkout {
	if (action === 'reset') return initial()
	const orders = { ...state.orders }
	const customers: Customer[] = ['A', 'B']
	const holder = customers.find(id => orders[id] === 'Reserved')
	let message: string
	if (action === 'A' || action === 'B') {
		if (orders[action] === 'Paid' || orders[action] === 'Reserved') return state
		const free = available(state)
		orders[action] = free ? 'Reserved' : 'Unavailable'
		message = free ? `${action} reserved the last item.` : `${action} could not reserve it. No payment taken.`
	} else if (action === 'duplicate') {
		if (!Object.values(orders).includes('Paid')) return state
		message = 'Payment notification repeated. The order was already paid; stock is unchanged.'
	} else {
		if (!holder) return state
		if (action === 'expire') {
			orders[holder] = 'Expired'
			message = `${holder}’s checkout expired unpaid. The item is available again.`
		} else {
			orders[holder] = 'Paid'
			message = `${holder} paid. The reservation was consumed once.`
		}
	}
	return { orders, log: [...state.log, message] }
}
