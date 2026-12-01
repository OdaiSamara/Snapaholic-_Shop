import React from 'react'
import Icon from './Icon.jsx'

export default function CartDrawer({ open, items, onClose, onRemove, onNotify }) {
  if (!open) return null
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button className="absolute inset-0 bg-black/50" onClick={onClose} aria-label="Close cart" />
      <aside dir="ltr" className="absolute bottom-0 left-0 top-0 flex w-full max-w-md flex-col bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4"><div><h2 className="text-xl font-bold">Your Cart</h2><p className="mt-1 text-xs text-stone-600">{count} items</p></div><button onClick={onClose} aria-label="Close"><Icon name="close" size={22} /></button></div>
        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? <div className="grid h-full place-items-center text-center"><div><Icon name="bag" size={38} className="mx-auto text-stone-300" /><p className="mt-4 text-base font-bold">Your cart is empty</p><p className="mt-2 text-sm text-stone-600">Start adding your favorite products.</p></div></div> : <div className="space-y-4">{items.map((item) => <div key={item.id} className="flex gap-3 border-b border-stone-100 pb-4"><img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg bg-cream object-cover" /><div className="min-w-0 flex-1"><p className="text-xs font-bold tracking-wider text-stone-500">{item.brand}</p><h3 className="mt-1 text-sm font-bold">{item.name}</h3><p className="mt-2 text-sm font-extrabold">${item.price.toFixed(2)} × {item.quantity}</p></div><button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`} className="self-start text-stone-400 hover:text-red-600"><Icon name="trash" size={17} /></button></div>)}</div>}
        </div>
        <div className="border-t border-stone-200 pt-4"><div className="mb-4 flex justify-between text-base font-extrabold"><span>Subtotal</span><span>${total.toFixed(2)}</span></div><button disabled={!items.length} onClick={() => onNotify('Checkout is a demo. Connect an ordering service to enable purchases.')} className="h-12 w-full rounded-full bg-snap text-sm font-extrabold text-ink transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-40">Proceed to Checkout</button><p className="mt-3 text-center text-xs text-stone-500">Cash on delivery across Lebanon</p></div>
      </aside>
    </div>
  )
}
