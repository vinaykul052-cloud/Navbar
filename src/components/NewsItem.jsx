import React from 'react'

export default function NewsItem(props) {
  return (

    //<div className='col-xl-2 col-lg-3 col-md-4 col-sm-6 '>Newsitem</div>   -->  Newsitem  ke jagah humne card banaya hai jo ki bootstrap ka component hai.
    // props.pic    -->  Homepage.jsx mei humne pic naam ka prop pass kiya hai, usko yaha use karenge. props.pic se hume urlToImage milega.
    // props.title  -->  Homepage.jsx mei humne title naam ka prop pass kiya hai, usko yaha use karenge. props.title se hume title milega.
    // props.description  -->  Homepage.jsx mei humne description naam ka prop pass kiya hai, usko yaha use karenge. props.description se hume description milega.
    // props.url  -->  Homepage.jsx mei humne url naam ka prop pass kiya hai, usko yaha use karenge. props.url se hume url milega.
    // props.date  -->  Homepage.jsx mei humne date naam ka prop pass kiya hai, usko yaha use karenge. props.date se hume publishedAt milega.
    <div className='col-xl-2 col-lg-3 col-md-4 col-sm-6 '>
      <div className="card">
        <img src={props.pic??"/images/noimage.jpg"} height={200} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{props.title}</h5>
          <div className='source'>
            <p>{props.source}</p>
            <p>{new Date(props.date).toLocaleDateString()}</p>
          </div>
          <p className="card-text">{props.description}</p>
          <a href={props.url} target='_blank' className="btn btn-secondary w-100">Read Full Article</a>
        </div>
      </div>
    </div>
  )
}

