import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './App.css'

const pickImage = (item) => {
  return (
    item.image_url || item.kep || item.kepUrl || item.image || item.imageUrl || item.pic || item.photo || item.img || item.url || item.link || null
  )
}

const pickTitle = (item) => item.name || item.title || item.description || item.leiras || ''

export default function PizzaDetail() {
  const { id } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    fetch(`https://pizza.sulla.hu/pizza/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status)
        return res.json()
      })
      .then((data) => setItem(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Betöltés...</p>
  if (error) return <p className="error">Hiba: {error}</p>
  if (!item) return <p>Nincs adat ehhez az ID-hez.</p>

  const img = pickImage(item)

  return (
    <div className="card-item" style={{maxWidth:720}}>
      <h2>{pickTitle(item)}</h2>
      <h4>ID: {id}</h4>
      {img ? (
        <img className="card-image" src={img} alt={`image-${id}`} />
      ) : (
        <div style={{height:240,display:'flex',alignItems:'center',justifyContent:'center',color:'#888'}}>Nincs kép</div>
      )}
      <div className="card-caption" style={{whiteSpace:'pre-wrap',marginTop:12}}>
        {item.description || item.leiras || item.info || item.text || ''}
      </div>

      <details style={{marginTop:12}}>
        <summary>További mezők (nyitás)</summary>
        <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(item, null, 2)}</pre>
      </details>

      <div style={{marginTop:12}}>
        <Link to="/">← Vissza a listához</Link>
      </div>
    </div>
  )
}
