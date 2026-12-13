import { initialMenu, formatCoffee } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import {
  listAvailable,
  findCoffee,
  orderTotal,
  addCoffee,
  removeCoffee,
  averagePrice,
} from './menu-functions.ts'
import { CoffeeMenu } from './coffee-menu.ts'

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err)
}

function printOrder(ids: number[], getTotal: () => number): void {
  const label = `ออร์เดอร์ [${ids.join(', ')}]`
  try {
    console.log(`${label}: ${getTotal()} บาท`)
  } catch (err) {
    console.log(`${label}: ไม่สำเร็จ - ${errorMessage(err)}`)
  }
}

function tryAdd(label: string, add: () => void, onSuccess: () => string = () => ''): void {
  try {
    add()
    const extra = onSuccess()
    console.log(`${label}: สำเร็จ${extra === '' ? '' : ' ' + extra}`)
  } catch (err) {
    console.log(`${label}: ไม่สำเร็จ - ${errorMessage(err)}`)
  }
}

const matcha: Coffee = { id: 6, name: 'Matcha', price: 75, type: 'frappe', available: true }

// ===== ส่วนที่ 1: ใช้ฟังก์ชัน =====
console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')
const menu: Coffee[] = [...initialMenu]

console.log('เมนูที่พร้อมขาย:')
for (const c of listAvailable(menu)) console.log(formatCoffee(c))

console.log(`ค้นหา id 2: ${findCoffee(menu, 2)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${findCoffee(menu, 9)?.name ?? 'ไม่พบ'}`)

printOrder([1, 2, 2], () => orderTotal(menu, [1, 2, 2]))
printOrder([3], () => orderTotal(menu, [3]))
printOrder([9], () => orderTotal(menu, [9]))

tryAdd('เพิ่ม Matcha', () => addCoffee(menu, matcha))
tryAdd('เพิ่ม Matcha ซ้ำ', () => addCoffee(menu, matcha))

console.log(`ลบ id 1: ${removeCoffee(menu, 1)} | ลบ id 1 ซ้ำ: ${removeCoffee(menu, 1)}`)

console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
for (const c of menu) console.log(formatCoffee(c))
console.log(`ราคาเฉลี่ย: ${averagePrice(menu).toFixed(2)} บาท`)

// ===== ส่วนที่ 2: ใช้คลาส CoffeeMenu =====
console.log('===== ส่วนที่ 2: คลาส CoffeeMenu =====')
const shop = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
for (const c of shop.listAvailable()) console.log(formatCoffee(c))

console.log('เมนูแบบเย็น:')
for (const c of shop.listByType('iced')) console.log(formatCoffee(c))

console.log(`ค้นหา id 4: ${shop.findById(4)?.name ?? 'ไม่พบ'}`)
console.log(`ค้นหา id 9: ${shop.findById(9)?.name ?? 'ไม่พบ'}`)

printOrder([2, 4, 4], () => shop.orderTotal([2, 4, 4]))
printOrder([3, 9], () => shop.orderTotal([3, 9]))

tryAdd('เพิ่ม Matcha', () => shop.add(matcha), () => `มี ${shop.count} เมนู`)
tryAdd('เพิ่ม Matcha ซ้ำ', () => shop.add(matcha))

const removed = shop.remove(3)
const removedAgain = shop.remove(3)
console.log(`ลบ id 3: ${removed} | ลบ id 3 ซ้ำ: ${removedAgain} | เหลือ ${shop.count} เมนู`)
console.log(`ราคาเฉลี่ย: ${shop.averagePrice().toFixed(2)} บาท`)

console.log(`initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`)
