document.addEventListener('DOMContentLoaded', () => {
   const artistData = [
        {name:'Henrique & Juliano', image:'./assets/artista-henrique-juliano.jpg'},
        {name:'Jorge & Mateus', image:'./assets/artista-jorge-mateus.jpg'},
        {name:'Zé neto & Cristiano', image:'./assets/artista-ze-neto.jpg'},
        {name:'Gusttavo Lima', image:'./assets/artista-gustavo-limma.jpg'},
        {name:'Luan Santana', image:'./assets/artista-luan-santana.jpg'},
        {name:'Matheus & Kauan', image:'./assets/artista-mateus-kauan.jpg'},
    ];

    const albumsData = [
        {name: 'White Noise (Sleep & Relaxation Sounds)', artist:'Sleepy John', image: './assets/album-white-noise.jpg'},
        {name: 'Vida loka', artist:'Racionais', image: './assets/album-vida-loka.jpg'},
        {name: 'Caju', artist:'Liniker', image: './assets/album-caju.jpg'},
        {name: 'O Céu Explica Tudo', artist:'Henrique & Juliano', image: './assets/album-ceu-explica.jpg'},
        {name: 'Escândalo íntimo', artist:'Luiza Sonza', image: './assets/album-escandalo.jpg'},
        {name: 'HIT ME HARD AND SOFT', artist:'Billie Eilish', image: './assets/album-hit-me.jpg'},
    ] ;

    const artistGrid = document.querySelector('.artist-grid')
    const albumsGrid = document.querySelector('.albums-grid')

    artistData.forEach (artist => {
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')
        
        artistCard.innerHTML = `
            <img src="${artist.image}" alt= "imagem do ${artist.name}">
            <h3>${artist.name}</h3>
            <p>Artista</p>
        ` 
        artistGrid.appendChild(artistCard)
    })

    albumsData.forEach ( album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')
        
        albumCard.innerHTML = `
            <img src="${album.image}" alt= "imagem do ${album.name}">
            <p><b>${album.name}</b> : ${album.artist}</p>
        ` 
        albumsGrid.appendChild(albumCard)
    })
})










