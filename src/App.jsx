import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://pizza.sulla.hu/pizza')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status)
        return res.json()
      })
      .then((data) => setItems(Array.isArray(data) ? data : data.items || [data]))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const pickImage = (item) => {
    return (
      item.image_url || item.kep || item.kepUrl || item.image || item.imageUrl || item.pic || item.photo || item.img || item.url || item.link || null
    )
  }


  // Pick a short caption/text to show under the image (try common field names)
  const pickText = (item) => {
    return (
      item.description || item.leiras || item.text || item.info || item.name || item.title || ''
    )
  }
  return (
    <div className="app">
      <h1>Pizza lista</h1>
      {loading && <p>Betöltés...</p>}
      {error && <p className="error">Hiba: {error}</p>}

      <div className="grid">
        {items.map((item, idx) => {
          const id = item.id ?? item._id ?? idx
          const img = pickImage(item)
          return (
            <div className="card-item" key={id}>
              <h2>ID: {id}</h2>
              {img ? (
                <>
                  <img className="card-image" src={img} alt={`image-${id}`} />
                  <div className="card-caption">{pickText(item)}</div>
                </>
              ) : (
                <>
                  <div style={{height:160,display:'flex',alignItems:'center',justifyContent:'center',color:'#888'}}>Nincs kép</div>
                  <div className="card-caption">{pickText(item)}</div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
