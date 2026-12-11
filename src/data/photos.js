const img = (name, extra = {}) => ({ src: `/images/${name}`, ...extra })

// Each group maps to one row of the gallery (and its CSS class).
export const photoGroups = [
  {
    className: 'photocontainer',
    photos: [
      img('amlidih-talab-blue.jpg'),
      img('Amlidih_Talab_garden.jpg'),
      img('bel-pedd-sunset.jpg'),
      img('bel_ka_pedd.jpg'),
    ],
  },
  {
    className: 'photocontainer1',
    photos: [
      img('Caterpillar.jpeg'),
      img('caterpillar2.jpeg'),
      img('phool-ki-kali-water-droplets.jpeg'),
    ],
  },
  {
    className: 'photocontainer2',
    photos: [
      img('Miniatur_storne_structure_2.jpeg'),
      img('marine-drive-at-night-.jpeg'),
      img('Miniature-stone_struecture.jpeg'),
      img('miniature_bike.jpeg'),
    ],
  },
  {
    className: 'photocontainer3',
    photos: [
      img('Nagpur-masjid.jpg', { landscape: true }),
      img('view-from-my-college.jpg', { landscape: true }),
    ],
  },
]
