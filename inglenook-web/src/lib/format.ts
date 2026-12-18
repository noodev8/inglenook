/** "Union St" -> "Union Street" for display; leaves other values alone. */
export const fullStreet = (line: string) => line.replace(/\bSt\.?$/, 'Street')

/** "01938 556146" -> "tel:01938556146" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
