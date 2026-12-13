import PhotoSkeleton from './PhotoSkeleton.jsx'

export default function Story({ captions, photos }) {
  const list = captions || []
  const images = photos || []

  return (
    <section className="sec soft" id="historia">
      <div className="k">Un recorrido de nuestros mejores momentos</div>
      <h2 className="script">Junto a la persona más importante de mi vida</h2>
      <div className="divider"></div>
      <div className="photos">
        {list.map((caption, index) => {
          const src = images[index]
          return (
            <figure className="photo" key={index}>
              {src ? <img src={src} alt={`Recuerdo ${index + 1}`} /> : <PhotoSkeleton />}
              <figcaption className="caption">{caption}</figcaption>
            </figure>
          )
        })}
      </div>
    </section>
  )
}
