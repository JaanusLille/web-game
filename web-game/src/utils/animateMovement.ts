export function animateMovement(
    element: HTMLDivElement,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    duration: number = 300
) {
    const start = performance.now()

    function animate(time: number) {
        const elapsed = time - start
        const progress = Math.min(elapsed / duration, 1)

        const currentX = fromX +(toX - fromX) * progress
        const currentY = fromY +(toY - fromY) * progress

        element.style.left = `${currentX}px`;
        element.style.top = `${currentY}px`;

        if (progress < 1) {
            requestAnimationFrame(animate)
        }
    }

    requestAnimationFrame(animate)
}