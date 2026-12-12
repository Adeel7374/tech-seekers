import webImg from '../assets/web-img.png'
import techseekersPdfImg from '../assets/pdf.png'

export const websiteImageMap = {
  'web-img': webImg,
  'techseekers-pdf': techseekersPdfImg,
}

export function getWebsiteImage(website) {
  return websiteImageMap[website.image]
}
