export function isDataImageSrc(src: string) {
  return src.trim().startsWith("data:image/");
}

export function shouldUnoptimizeImage(src: string) {
  const value = src.trim();
  return isDataImageSrc(value) || value.startsWith("http://") || value.startsWith("https://");
}
