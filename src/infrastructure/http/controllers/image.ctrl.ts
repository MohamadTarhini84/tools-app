import sharp from "sharp"
import { type FastifyRequest, type FastifyReply } from "fastify"
import { parseMultipart } from "../utils/parseMultipart.js"

//#region resize
export const resizeImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const out = await sharp(buf)
            .resize(Number(fields.get("width")), Number(fields.get("height")))
            .png()
            .toBuffer()

        reply.header("Content-Type", "image/png").send(out)
    }
//#endregion

//#region crop
export const cropImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const out = await sharp(buf)
            .extract({
                left: Number(fields.get("left")),
                top: Number(fields.get("top")),
                width: Number(fields.get("width")),
                height: Number(fields.get("height")),
            })
            .png()
            .toBuffer()

        reply.header("Content-Type", "image/png").send(out)
    }
//#endregion

//#region compress
export const compressImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const out = await sharp(buf)
            .jpeg({ quality: Number(fields.get("quality")) })
            .toBuffer()

        reply.header("Content-Type", "image/jpeg").send(out)
    }
//#endregion

//#region rotate
export const rotateImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const out = await sharp(buf)
            .rotate(Number(fields.get("angle")))
            .png()
            .toBuffer()

        reply.header("Content-Type", "image/png").send(out)
    }
//#endregion

//#region convert_format
export const formatImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const format = (fields.get("format") ?? "png") as "jpeg" | "png" | "webp" | "avif"
        const out = await sharp(buf).toFormat(format).toBuffer()

        reply.header("Content-Type", `image/${format}`).send(out)
    }
//#endregion

//#region mirror
export const mirrorImage =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const direction = (fields.get("direction") ?? "horizontal").toLowerCase()
        const pipeline =
            direction === "vertical"
                ? sharp(buf).flip()
                : direction === "horizontal"
                  ? sharp(buf).flop()
                  : null

        if (!pipeline) return reply.code(400).send({ error: "Invalid direction" })

        const out = await pipeline.toBuffer()
        reply.header("Content-Type", "image/png").send(out)
    }
//#endregion
