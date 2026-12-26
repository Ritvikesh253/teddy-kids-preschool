import { useEffect, useRef } from 'react';

const TeddyCursor = () => {
    const cursorRef = useRef(null);
    const leftPupilRef = useRef(null);
    const rightPupilRef = useRef(null);
    const prevPos = useRef({ x: 0, y: 0 });
    const latestPos = useRef({ x: -100, y: -100 });
    const rafId = useRef(null);
    const visibleRef = useRef(false);

    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const updateDOM = () => {
            rafId.current = null;
            const el = cursorRef.current;
            if (!el) return;

            const { x, y } = latestPos.current;
            el.style.transform = `translate3d(${x}px, ${y}px, 0)`;

            if (!visibleRef.current) {
                visibleRef.current = true;
                el.style.opacity = '1';
            }

            const dx = x - prevPos.current.x;
            const dy = y - prevPos.current.y;
            const distance = Math.hypot(dx, dy);

            if (distance > 0.5 && leftPupilRef.current && rightPupilRef.current) {
                const maxShift = 1.6;
                const shiftX = Math.max(-maxShift, Math.min(maxShift, (dx / distance) * maxShift));
                const shiftY = Math.max(-maxShift, Math.min(maxShift, (dy / distance) * maxShift));
                leftPupilRef.current.setAttribute('cx', (8.5 + shiftX).toFixed(2));
                leftPupilRef.current.setAttribute('cy', (10.5 + shiftY).toFixed(2));
                rightPupilRef.current.setAttribute('cx', (15.5 + shiftX).toFixed(2));
                rightPupilRef.current.setAttribute('cy', (10.5 + shiftY).toFixed(2));
            }

            prevPos.current = { x, y };
        };

        const onMouseMove = (e) => {
            latestPos.current = { x: e.clientX, y: e.clientY };
            if (!rafId.current) {
                rafId.current = requestAnimationFrame(updateDOM);
            }
        };

        const onMouseLeave = () => {
            visibleRef.current = false;
            if (cursorRef.current) cursorRef.current.style.opacity = '0';
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        document.body.addEventListener('mouseleave', onMouseLeave);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.body.removeEventListener('mouseleave', onMouseLeave);
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
            style={{ opacity: 0, transform: 'translate3d(-100px, -100px, 0)' }}
        >
            <div className="relative -top-3 -left-3">
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="5" cy="5" r="3.5" fill="#1e293b" />
                    <circle cx="19" cy="5" r="3.5" fill="#1e293b" />
                    <circle cx="12" cy="12" r="8.5" fill="#1e293b" />
                    <ellipse cx="12" cy="14.5" rx="3.5" ry="2.2" fill="#cbd5e1" />
                    <ellipse cx="12" cy="13.5" rx="1.2" ry="0.8" fill="#0f172a" />
                    <circle cx="8.5" cy="10.5" r="1.8" fill="#ffffff" />
                    <circle cx="15.5" cy="10.5" r="1.8" fill="#ffffff" />
                    <circle ref={leftPupilRef} cx="8.5" cy="10.5" r="1" fill="#0f172a" />
                    <circle ref={rightPupilRef} cx="15.5" cy="10.5" r="1" fill="#0f172a" />
                </svg>
            </div>
        </div>
    );
};

export default TeddyCursor;
