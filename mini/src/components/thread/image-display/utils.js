export const getHeight = (data) => {
    const length = data?.length || 0
    if (length === 1 || length === 2 || length === 4) {
        return 260
    }

    if (length === 3) {
        return 256
    }

    if (length === 5) {
        return 241
    }

    return 0
}