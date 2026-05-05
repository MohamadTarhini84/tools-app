import { Type, Static } from "@sinclair/typebox"
import { FastifySchema } from "fastify"

const fileField = { type: "string", format: "binary" }

//#region merge
export const mergeSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { files: { type: "array", items: fileField, minItems: 2 } },
        required: ["files"],
    },
    response: { 200: { description: "Merged PDF" } },
}
//#endregion

//#region split
export const splitDto = Type.Object({
    pages: Type.Array(Type.Integer({ minimum: 1 })),
})

export type SplitType = Static<typeof splitDto>

export const splitSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...splitDto.properties },
        required: ["file", "pages"],
    },
    response: { 200: { description: "Split PDF" } },
}
//#endregion

//#region rotate
export const rotateDto = Type.Object({
    pages: Type.Array(Type.Integer({ minimum: 1 })),
    degree: Type.Union([
        Type.Literal(90),
        Type.Literal(180),
        Type.Literal(270),
    ]),
})

export type RotateType = Static<typeof rotateDto>

export const rotateSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...rotateDto.properties },
        required: ["file", "pages", "degree"],
    },
    response: { 200: { description: "Rotated PDF" } },
}
//#endregion

//#region extract
export const extractDto = Type.Object({
    start: Type.Integer({ minimum: 1 }),
    end: Type.Integer({ minimum: 1 }),
})

export type ExtractType = Static<typeof extractDto>

export const extractSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...extractDto.properties },
        required: ["file", "start", "end"],
    },
    response: { 200: { description: "Extracted PDF" } },
}
//#endregion

//#region metadata
export const metadataDto = Type.Object({
    title: Type.Optional(Type.String()),
    author: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    creator: Type.Optional(Type.String()),
    producer: Type.Optional(Type.String()),
})

export type MetadataType = Static<typeof metadataDto>

export const metadataSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...metadataDto.properties },
        required: ["file"],
    },
    response: { 200: { description: "Updated-metadata PDF" } },
}
//#endregion

//#region fill-form
export const fillFormDto = Type.Object({
    fields: Type.Record(
        Type.String(),
        Type.Union([Type.String(), Type.Number()])
    ),
})

export type FillFormType = Static<typeof fillFormDto>

export const fillFormSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...fillFormDto.properties },
        required: ["file", "fields"],
    },
    response: { 200: { description: "Filled-form PDF" } },
}
//#endregion

//#region add-image/text
export const addImageTextDto = Type.Object({
    text: Type.Optional(Type.String()),
    textX: Type.Optional(Type.Number()),
    textY: Type.Optional(Type.Number()),
    textSize: Type.Optional(Type.Number()),
    image: Type.Optional(Type.Any()),
    imageX: Type.Optional(Type.Number()),
    imageY: Type.Optional(Type.Number()),
    imageWidth: Type.Optional(Type.Number()),
    imageHeight: Type.Optional(Type.Number()),
})

export type AddImageTextType = Static<typeof addImageTextDto>

export const addImageTextSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: {
            file: fileField,
            ...addImageTextDto.properties,
        },
        required: ["file"],
    },
    response: { 200: { description: "Modified PDF" } },
}
//#endregion
