declare type PngToGifConfig = {
  src: string
  direction?: "H" | "V"
  width?: number
  height?: number
  frame?: number
  duration?: number
  inflation?: boolean
  transform?: string
  title?: string,
  alt?: string
}