// Sets animation-delay only. Tailwind's delay-* also delays transitions, which makes
// hover effects lag on the later items of a list.
export const getDelayClass = (index: number) => {
  const delays = [
    '[animation-delay:0ms]',
    '[animation-delay:75ms]',
    '[animation-delay:100ms]',
    '[animation-delay:150ms]',
    '[animation-delay:200ms]',
    '[animation-delay:250ms]',
    '[animation-delay:300ms]',
    '[animation-delay:400ms]',
    '[animation-delay:500ms]',
    '[animation-delay:600ms]',
    '[animation-delay:700ms]',
    '[animation-delay:800ms]',
    '[animation-delay:900ms]',
    '[animation-delay:1000ms]',
    '[animation-delay:1200ms]',
    '[animation-delay:1400ms]',
    '[animation-delay:1600ms]',
    '[animation-delay:1800ms]',
    '[animation-delay:2000ms]',
  ];
  return delays[Math.min(index, delays.length - 1)];
};
