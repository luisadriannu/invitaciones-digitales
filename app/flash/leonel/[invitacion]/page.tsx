export { default, metadata } from "../page";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: 10 }, (_, index) => ({
    invitacion: String(index + 1),
  }));
}
