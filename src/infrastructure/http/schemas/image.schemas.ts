import { type FastifySchema } from "fastify"
import { Type, type Static } from "@sinclair/typebox"

const fileField = { type: "string", format: "binary" }

//#region resize
export const resizeDto = Type.Object({
    width: Type.Number({ minimum: 1 }),
    height: Type.Number({ minimum: 1 }),
})

export type ResizeType = Static<typeof resizeDto>

export const resizeSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...resizeDto.properties },
        required: ["file", "width", "height"],
    },
    response: { 200: { description: "PNG image" } },
}
//#endregion

//#region crop
export const cropDto = Type.Object({
    left: Type.Number({ minimum: 0 }),
    top: Type.Number({ minimum: 0 }),
    width: Type.Number({ minimum: 1 }),
    height: Type.Number({ minimum: 1 }),
})

export type CropType = Static<typeof cropDto>

export const cropSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...cropDto.properties },
        required: ["file", "left", "top", "width", "height"],
    },
    response: { 200: { description: "PNG image" } },
}
//#endregion

//#region compress
export const compressDto = Type.Object({
    quality: Type.Number({ minimum: 1, maximum: 100 }),
})

export type CompressType = Static<typeof compressDto>

export const compressSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...compressDto.properties },
        required: ["file", "quality"],
    },
    response: { 200: { description: "JPEG image" } },
}
//#endregion

//#region rotate
export const rotateDto = Type.Object({
    angle: Type.Number({ enum: [90, 180, 270] }),
})

export type RotateType = Static<typeof rotateDto>

export const rotateSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...rotateDto.properties },
        required: ["file", "angle"],
    },
    response: { 200: { description: "PNG image" } },
}
//#endregion

//#region convert_format
export const formatDto = Type.Object({
    format: Type.Union([
        Type.Literal("jpeg"),
        Type.Literal("png"),
        Type.Literal("webp"),
        Type.Literal("avif"),
    ]),
})

export type FormatType = Static<typeof formatDto>

export const formatSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...formatDto.properties },
        required: ["file", "format"],
    },
    response: { 200: { description: "Converted image" } },
}
//#endregion

//#region mirror
export const mirrorDto = Type.Object({
    direction: Type.String({ enum: ["vertical", "horizontal"] }),
})

export type MirrorType = Static<typeof mirrorDto>

export const mirrorSchema: FastifySchema = {
    consumes: ["multipart/form-data"],
    body: {
        type: "object",
        properties: { file: fileField, ...mirrorDto.properties },
        required: ["file", "direction"],
    },
    response: { 200: { description: "Mirrored image" } },
}
//#endregion
