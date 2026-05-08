export const farmImages = Array.from({ length: 17 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return `/assets/images_farm/farm-${n}.jpeg`;
});

export const farm = (n: number) => farmImages[(n - 1) % farmImages.length];
