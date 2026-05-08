import type { NextApiRequest, NextApiResponse } from "next"

export interface Doc {
  title: string
  language: string
  body: string
}

const docs: Doc[] = [
  {
    title: "Getting Started with Next.js",
    language: "en",
    body: "Learn how to quickly get up and running with Next.js, a powerful React framework for production-grade sites.",
  },
  {
    title: "Primeros pasos con Next.js",
    language: "es",
    body: "Aprende cómo comenzar rápidamente con Next.js, un potente framework de React para sitios listos para producción.",
  },
  {
    title: "Routing in Next.js",
    language: "en",
    body: "Understand the basics of routing and navigation in Next.js apps, including file-based routing structure and dynamic routes.",
  },
  {
    title: "Enrutamiento en Next.js",
    language: "es",
    body: "Comprende los fundamentos del enrutamiento y la navegación en aplicaciones Next.js, incluida la estructura basada en archivos y rutas dinámicas.",
  },
  {
    title: "Deploying Your Next.js App",
    language: "en",
    body: "Discover different options and best practices for deploying your Next.js applications to production environments.",
  },
]

type ResponseData = {
  docs: Doc[]
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>,
) {
  res.status(200).json({ docs })
}
