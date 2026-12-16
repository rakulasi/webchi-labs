// Каждая метка учитывается отдельно, в том числе повторная.
export function countCrepePrefixes(words, str) {
    const labels = words.values()
    let count = 0
    let label = labels.next()
    while (!label.done) {
        if (str.startsWith(label.value)) count++
        label = labels.next()
    }
    return count
}
