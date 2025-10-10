const getImageUrl = (imagePath) => {
  // Ambil URL dasar backend dari environment variable.
  // Jika tidak ada, default ke string kosong agar tidak error.
  const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL || '';

  if (typeof imagePath !== 'string' || !imagePath) {
    return ''; // Kembalikan string kosong jika path gambar tidak ada
  }

  // Gabungkan URL dasar backend dengan path gambar
  return `${backendBaseUrl}${imagePath}`;
};

export { getImageUrl };
