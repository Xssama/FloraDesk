export function normalizeText(text)
{
    const regex = /[^\p{L}\p{M} '’\s]/gu
    let textNormalized = text.trim()
    textNormalized = textNormalized.replace(regex,'' )
    textNormalized = textNormalized.replace(/\s+/g, ' ')
    return textNormalized
}

