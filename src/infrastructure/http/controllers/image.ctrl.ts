import sharp from "sharp"
import { type FastifyRequest, type FastifyReply } from "fastify"
import {
    ResizeType,
    CropType,
    CompressType,
    RotateType,
    FormatType,
    MirrorType,
} from "../schemas/image.schemas.js"

//#region resize
export const resizeImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { width, height } = req.body as ResizeType
        const buf = await file.toBuffer()
        const out = await sharp(buf).resize(width, height).png().toBuffer()

        reply.header("Content-Type", "image/png")
        reply.send(out)
    }
//#endregion

//#region crop
export const cropImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { left, top, width, height } = req.body as CropType
        const buf = await file.toBuffer()
        const out = await sharp(buf)
            .extract({ left, top, width, height })
            .png()
            .toBuffer()

        reply.header("Content-Type", "image/png")
        reply.send(out)
    }
//#endregion

//#region compress
export const compressImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { quality } = req.body as CompressType
        const buf = await file.toBuffer()
        const out = await sharp(buf).jpeg({ quality }).toBuffer()

        reply.header("Content-Type", "image/jpeg")
        reply.send(out)
    }
//#endregion

//#region rotate
export const rotateImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { angle } = req.body as RotateType
        const buf = await file.toBuffer()
        const out = await sharp(buf).rotate(angle).png().toBuffer()

        reply.header("Content-Type", "image/png")
        reply.send(out)
    }
//#endregion

//#region convert_format
export const formatImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { format } = req.body as FormatType
        const buf = await file.toBuffer()
        const pipeline = sharp(buf).toFormat(format as any)
        const out = await pipeline.toBuffer()

        reply.header("Content-Type", `image/${format}`)
        reply.send(out)
    }
//#endregion

//#region mirror
export const mirrorImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { direction } = req.body as MirrorType
        const buff = await file.toBuffer()
        var pipeline = null
        switch (direction.toLowerCase()) {
            case "vertical":
                pipeline = sharp(buff).flip()
                break
            case "horizontal":
                pipeline = sharp(buff).flop()
                break
            default:
                return reply.code(400).send({ error: "Invalid direction" })
        }
        const out = await pipeline.toBuffer()

        reply.header("Content-Type", "image/png")
        reply.send(out)
    }
//#endregion
