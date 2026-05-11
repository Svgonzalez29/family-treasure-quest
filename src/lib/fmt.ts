// Stable number formatter (avoids SSR/CSR locale mismatch)
export const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
