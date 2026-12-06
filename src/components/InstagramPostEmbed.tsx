type Props = { postId?: string; account?: string }

export default function InstagramPostEmbed({ postId, account }: Props) {
  const accountName = account || 'Deklana Rajsa'
  if (!postId || !/^[A-Za-z0-9_-]+$/.test(postId)) return null

  const postUrl = `https://www.instagram.com/p/${postId}/`

  return (
    <figure style={{ margin: '0 0 2rem', padding: '1rem', borderRadius: '20px', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C4A35A', marginBottom: '0.8rem' }}>
        Sa Instagram naloga {accountName}
      </div>
      <iframe
        src={`${postUrl}embed`}
        title={`Instagram objava: ${accountName}`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        style={{ display: 'block', width: '100%', maxWidth: '540px', height: '660px', margin: '0 auto', border: 0, borderRadius: '12px', background: '#fff' }}
      />
      <figcaption style={{ marginTop: '0.75rem', textAlign: 'center', fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)' }}>
        <a href={postUrl} target="_blank" rel="noreferrer" style={{ color: '#C4A35A' }}>Otvori originalnu objavu na Instagramu</a>
      </figcaption>
    </figure>
  )
}
