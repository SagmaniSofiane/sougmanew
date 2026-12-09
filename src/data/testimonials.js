// Vidéos de témoignages clients (liens YouTube d'origine conservés).
// Aucun nom, citation ni note n'est ajouté : seuls les libellés neutres ci-dessous sont affichés.
const make = (n, id) => ({
  id,
  label: `Témoignage ${n}`,
  watchUrl: `https://www.youtube.com/watch?v=${id}`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`, // pas d'autoplay
  thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, // miniature officielle YouTube
})

export const testimonials = [make(1, 'NQFK964EdC0'), make(2, 'CepAt7JnlBE'), make(3, 'jExxoVksgvA')]
