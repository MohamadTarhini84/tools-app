import { FastifyRequest, FastifyReply } from "fastify"
import {
    PDFDocument,
    StandardFonts,
    degrees,
    rgb,
} from "pdf-lib"
import {
    SplitType,
    RotateType,
    ExtractType,
    MetadataType,
    FillFormType,
    AddImageTextType,
} from "../schemas/pdf.schemas.js"

//#region merge
export const mergePdfs =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const files = await req.files()
        const pdfDoc = await PDFDocument.create()

        for await (const file of files) {
            const bytes = (await file.toBuffer()).toString("base64")
            const src = await PDFDocument.load(bytes)
            const copied = await pdfDoc.copyPages(src, src.getPageIndices())
            copied.forEach((p) => pdfDoc.addPage(p))
        }

        const pdfBytes = await pdfDoc.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion

//#region split
export const splitPdf =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { pages } = req.body as SplitType
        const bytes = (await file.toBuffer()).toString("base64")
        const src = await PDFDocument.load(bytes)
        const newDoc = await PDFDocument.create()

        for (const p of pages) {
            const [copied] = await newDoc.copyPages(src, [p - 1])
            newDoc.addPage(copied)
        }

        const pdfBytes = await newDoc.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion

//#region rotate
export const rotatePdf =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { pages, degree } = req.body as RotateType
        const bytes = (await file.toBuffer()).toString("base64")
        const src = await PDFDocument.load(bytes)

        pages.forEach((p) => src.getPage(p - 1).setRotation(degrees(degree)))

        const pdfBytes = await src.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion

//#region extract
export const extractPages =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { start, end } = req.body as ExtractType
        const bytes = (await file.toBuffer()).toString("base64")
        const src = await PDFDocument.load(bytes)
        const newDoc = await PDFDocument.create()

        const indices = Array.from(
            { length: end - start + 1 },
            (_, i) => i + start - 1
        )
        const copied = await newDoc.copyPages(src, indices)
        copied.forEach((p) => newDoc.addPage(p))

        const pdfBytes = await newDoc.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion

//#region edit metadata
export const editMetadata =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const meta = req.body as MetadataType
        const bytes = (await file.toBuffer()).toString("base64")
        const src = await PDFDocument.load(bytes)

        if (meta.title) src.setTitle(meta.title)
        if (meta.author) src.setAuthor(meta.author)
        if (meta.subject) src.setSubject(meta.subject)
        if (meta.creator) src.setCreator(meta.creator)
        if (meta.producer) src.setProducer(meta.producer)

        const pdfBytes = await src.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion

//#region fill form
export const fillForm =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const { fields } = req.body as FillFormType
        const bytes = (await file.toBuffer()).toString("base64")
        const src = await PDFDocument.load(bytes)
        const form = src.getForm()

        Object.entries(fields).forEach(([name, value]) => {
            try {
                const field = form.getTextField(name) || form.getDropdown(name)
                if (field) field.setText(String(value))
            } catch {}
        })

        form.flatten()
        const pdfBytes = await src.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion

//#region add image & text
export const addImageText =
    () => async (req: FastifyRequest, reply: FastifyReply) => {
        const file = await req.file()
        if (!file) return reply.code(400).send({ error: "Missing file" })

        const {
            text,
            textX,
            textY,
            textSize,
            image,
            imageX,
            imageY,
            imageWidth,
            imageHeight,
        } = req.body as AddImageTextType

        const bytes = (await file.toBuffer()).toString("base64")
        const src = await PDFDocument.load(bytes)
        const pages = src.getPages()
        if (!pages.length) return reply.code(400).send({ error: "No pages" })
        const firstPage = pages[0]

        // ---- text ----
        if (text && textX !== undefined && textY !== undefined) {
            const font = await src.embedFont(StandardFonts.Helvetica)
            firstPage.drawText(text, {
                x: textX,
                y: textY,
                size: textSize || 12,
                font,
                color: rgb(0, 0, 0),
            })
        }

        // ---- image ----
        if (image && imageX !== undefined && imageY !== undefined) {
            const imgFile = await (req as any).file() // second file
            const imgBytes = await imgFile.toBuffer()
            const img = await src.embedPng(imgBytes) // or embedJpg
            firstPage.drawImage(img, {
                x: imageX,
                y: imageY,
                width: imageWidth || 100,
                height: imageHeight || 100,
            })
        }

        const pdfBytes = await src.save()
        reply.header("Content-Type", "application/pdf")
        reply.send(Buffer.from(pdfBytes))
    }
//#endregion
