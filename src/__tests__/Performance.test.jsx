import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'
import MenuList from '../components/MenuList.jsx'
import { CartProvider } from '../context/CartProvider.jsx'
import { useCart } from '../hooks/useCart.js'

const items = [
  {
    id: 'x1',
    name: 'Nasi Lemak Ayam',
    description: 'Coconut rice',
    price: 7.5,
    category: 'Rice',
    available: true,
    vendorId: 'vendor-1',
    vendorName: 'Vendor',
    vendorOwnerUid: null,
  },
  {
    id: 'x2',
    name: 'Teh Tarik',
    description: 'Pulled tea',
    price: 2.5,
    category: 'Drinks',
    available: true,
    vendorId: 'vendor-1',
    vendorName: 'Vendor',
    vendorOwnerUid: null,
  },
]

function AddItemButton() {
  const { addToCart } = useCart()
  return <button type="button" onClick={() => addToCart(items[0])}>Add test item</button>
}

function CartBadge() {
  const { count } = useCart()
  return <span data-testid="cart-count">{count}</span>
}

describe('memoized menu rendering', () => {
  let originalRender
  let renderSpy

  afterEach(() => {
    if (originalRender) MenuItemCard.type = originalRender
    vi.restoreAllMocks()
  })

  it('skips unchanged cards when an unrelated cart update re-renders MenuList', async () => {
    originalRender = MenuItemCard.type
    renderSpy = vi.fn(originalRender)
    MenuItemCard.type = renderSpy

    render(
      <CartProvider>
        <AddItemButton />
        <CartBadge />
        <MenuList items={items} />
      </CartProvider>,
    )

    expect(renderSpy).toHaveBeenCalledTimes(items.length)
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0')

    renderSpy.mockClear()
    await userEvent.click(screen.getByRole('button', { name: 'Add test item' }))

    expect(screen.getByTestId('cart-count')).toHaveTextContent('1')
    expect(renderSpy).not.toHaveBeenCalled()
  })
})
