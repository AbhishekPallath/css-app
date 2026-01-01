export default function Artistrow() {
  const artists = [
    "ECHO",
    "LEX",
    "PHANTOM",
    "SAPHIRE",
    "ANIMEZONE",
    "MOVIETALK"
  ]

  return (
    <div className="artist-row">
      {artists.map(artist => (
        <div key={artist} className="artist-card">
          <div className="avatar"></div>
          <p>{artist}</p>
        </div>
      ))}
    </div>
  )
}
