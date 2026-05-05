import { type FastifySchema } from 'fastify'
import { Type, type Static } from '@sinclair/typebox'

export const Item = Type.Object({
  name:Type.String(),
  price:Type.Number(),
  description:Type.String()
})

export const Barcode = Type.Object({
  barcode:Type.String()
})

export type ItemType = Static<typeof Item>

export type BarcodeType = Static<typeof Barcode>

export const postBarcodeSchema: FastifySchema = {
  body: Barcode,
  response: {
    201: { ...Item, description: 'Success' }
  }
}
