import { FastifyRequest, FastifyReply } from "fastify"
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib"
import { parseMultipart } from "../utils/parseMultipart.js"

//#region merge — collects ALL "files" parts
export const mergePdfs =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const buffers: Buffer[] = []

        for await (const part of req.parts()) {
            if (part.type === "file" && part.fieldname === "files") {
                buffers.push(await part.toBuffer())
            }
        }

        if (buffers.length < 2) return reply.code(400).send({ error: "At least 2 files required" })

        const pdfDoc = await PDFDocument.create()
        for (const buf of buffers) {
            const src = await PDFDocument.load(buf.toString("base64"))
            const copied = await pdfDoc.copyPages(src, src.getPageIndices())
            copied.forEach((p) => pdfDoc.addPage(p))
        }

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await pdfDoc.save()))
    }
//#endregion

//#region split
export const splitPdf =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const pages: number[] = JSON.parse(fields.get("pages") ?? "[]")
        const src = await PDFDocument.load(buf.toString("base64"))
        const newDoc = await PDFDocument.create()

        for (const p of pages) {
            const [copied] = await newDoc.copyPages(src, [p - 1])
            newDoc.addPage(copied)
        }

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await newDoc.save()))
    }
//#endregion

//#region rotate
export const rotatePdf =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const pages: number[] = JSON.parse(fields.get("pages") ?? "[]")
        const degree = Number(fields.get("degree"))

        const src = await PDFDocument.load(buf.toString("base64"))
        pages.forEach((p) => src.getPage(p - 1).setRotation(degrees(degree)))

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await src.save()))
    }
//#endregion

//#region extract
export const extractPages =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const start = Number(fields.get("start"))
        const end = Number(fields.get("end"))

        const src = await PDFDocument.load(buf.toString("base64"))
        const newDoc = await PDFDocument.create()
        const indices = Array.from({ length: end - start + 1 }, (_, i) => i + start - 1)
        const copied = await newDoc.copyPages(src, indices)
        copied.forEach((p) => newDoc.addPage(p))

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await newDoc.save()))
    }
//#endregion

//#region metadata
export const editMetadata =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const src = await PDFDocument.load(buf.toString("base64"))
        const title = fields.get("title"); if (title) src.setTitle(title)
        const author = fields.get("author"); if (author) src.setAuthor(author)
        const subject = fields.get("subject"); if (subject) src.setSubject(subject)
        const creator = fields.get("creator"); if (creator) src.setCreator(creator)
        const producer = fields.get("producer"); if (producer) src.setProducer(producer)

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await src.save()))
    }
//#endregion

//#region fill-form
export const fillForm =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const formFields: Record<string, string> = JSON.parse(fields.get("fields") ?? "{}")
        const src = await PDFDocument.load(buf.toString("base64"))
        const form = src.getForm()

        Object.entries(formFields).forEach(([name, value]) => {
            try { form.getTextField(name)?.setText(String(value)) } catch {}
        })
        form.flatten()

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await src.save()))
    }
//#endregion

//#region add-text
export const addImageText =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const { files, fields } = await parseMultipart(req)
        const buf = files.get("file")
        if (!buf) return reply.code(400).send({ error: "Missing file" })

        const src = await PDFDocument.load(buf.toString("base64"))
        const pages = src.getPages()
        if (!pages.length) return reply.code(400).send({ error: "No pages" })

        const text = fields.get("text")
        const textX = fields.get("textX")
        const textY = fields.get("textY")
        const textSize = fields.get("textSize")

        if (text && textX && textY) {
            const font = await src.embedFont(StandardFonts.Helvetica)
            pages[0].drawText(text, {
                x: Number(textX),
                y: Number(textY),
                size: textSize ? Number(textSize) : 12,
                font,
                color: rgb(0, 0, 0),
            })
        }

        reply.header("Content-Type", "application/pdf").send(Buffer.from(await src.save()))
    }
//#endregion
