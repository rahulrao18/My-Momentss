import { photoGroups } from '../data/photos'

export default function Gallery() {
  return (
    <>
      <hr />
      <h3>SOME OF MY WORK</h3>
      <hr />
      <div id="photocontainerdiv">
        {photoGroups.map(({ className, photos }) => (
          <ul className={className} key={className}>
            {photos.map(({ src, landscape }) => (
              <li key={src}>
                <img
                  className="listphoto"
                  id={landscape ? 'landscape' : undefined}
                  src={src}
                  alt=""
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </>
  )
}
