// Add a photo: drop the original in /originals, run `npm run images`, add a line here.
const list = [
  ['amlidih-talab-blue.jpg', 'Blue Hour at the Talab'],
  ['Amlidih_Talab_garden.jpg', 'Garden by the Talab'],
  ['bel-pedd-sunset.jpg', 'Bel Tree at Sunset'],
  ['bel_ka_pedd.jpg', 'Branches in Monochrome'],
  ['Caterpillar.jpeg', 'Tiny Traveller'],
  ['caterpillar2.jpeg', 'Caterpillar on a Leaf'],
  ['phool-ki-kali-water-droplets.jpeg', 'Bud After Rain'],
  ['Miniatur_storne_structure_2.jpeg', 'Stone Balance'],
  ['marine-drive-at-night-.jpeg', 'Marine Drive, Night'],
  ['Miniature-stone_struecture.jpeg', 'Stacked Stones'],
  ['miniature_bike.jpeg', 'Miniature Bike'],
  ['Nagpur-masjid.jpg', 'Nagpur Masjid'],
  ['view-from-my-college.jpg', 'View from My College'],
  ['sunset-on-a-train.jpg', 'Sunset on a Train'],
  ['Sunset_on_rooftop.jpeg', 'Rooftop Sunset'],
  ['Ducks_in_amlidh_talab.jpg', 'Ducks at the Talab'],
  ['rain-drops-at-night.jpg', 'Rain at Night'],
  ['raindropsintalab.jpg', 'Raindrops on the Talab'],
  ['Rain_drops_in_talab.jpg', 'Ripples'],
  ['water_droplets_in_Amlidih_talab.jpg', 'Droplets, Amlidih'],
  ['waterdroplets_in_leaves.jpg', 'Droplets on Leaves'],
  ['tree_roots.jpg', 'Roots'],
  ['khet.jpeg', 'The Fields'],
  ['sabji Mandi.jpeg', 'Sabji Mandi'],
  ['Stone_miniature.jpg', 'Stone Miniature'],
  ['college-corridoor.jpeg', 'College Corridor'],
  ['wall-with-walllights.jpeg', 'Wall Lights'],
  ['IMG_20210204_173523-01-01-01.jpeg', 'Golden Hour'],
]

const base = import.meta.env.BASE_URL
const slug = (file) => encodeURIComponent(file.replace(/\.[^.]+$/, ''))

export const photos = list.map(([file, title], i) => ({
  thumb: `${base}images/thumb/${slug(file)}.webp`, // grid (small)
  src: `${base}images/full/${slug(file)}.webp`, // lightbox (large)
  title,
  id: String(i + 1).padStart(2, '0'),
}))
