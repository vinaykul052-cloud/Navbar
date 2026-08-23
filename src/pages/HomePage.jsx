import React, { useState, useEffect } from 'react'
import { useSearchParams } from "react-router-dom"
import InfiniteScroll from 'react-infinite-scroll-component';

import NewsItem from '../components/NewsItem'

export default function HomePage() {
  let [articles, setArticles] = useState([])  // hume 2 articles chahiye 
  let [totalResults, setTotalResults] = useState(0)
  /*
      useEffect(() => {                // iske andr ek self call function bnayege
         (async() =>{                       // ye self call function hai,
                             // ye tab tab chalega jab jab dependency change hogi
                  // abhi blank chhod diya hai i.e.  ek baar hi chaalega
  
         })
      }, [] )
      */

  let [q, setQ] = useState("All")
  let [language, setLanguage] = useState("hi")
  let [searchParams] = useSearchParams()

  async function getAPIData(q, language) {
    let response = await fetch(`https://newsapi.org/v2/everything?q=${q}&sortBy=publishedAt&language=${language}&page=1&pageSize=24&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`)
    
      
      //api is not hardcoded


      response = await response.json()
      if (response.status === 'ok') {
        setArticles(response.articles)
        setTotalResults(response.totalResults)
      
    }
  }


  useEffect(() => {
    (() => {
      let q = searchParams?.get("q") ?? "All"     // dono ko ek variable mei store kra dege
      let language = searchParams?.get("language") ?? "hi"
      setQ(q)
      setLanguage(language)

      //setQ(searchParams?.get("q")??"All")
      //setLanguage(searchParams?.get("language") ?? "hi")

      getAPIData(q, language)  // yahaa  uper define getAPIData ko call krega

    })()
  }, [searchParams])

  useEffect(() => {
    (async () => {
      /*let response = await fetch(`https://newsapi.org/v2/everything?q=cricket&sortBy=publishedAt&apiKey=2354497192724daa84ad2c78df5d9189`)
      response = await response.json()
      if (response.status === 'ok') {
        setArticles(response.articles)
        setTotalResults(response.totalResults)
      }*/
    })()
  }, [])

  return (
    <div className='container-fluid my-3'>
      <h5 className='text-center'>All News Articles</h5>
      <div className="row">
        {
          articles.map((item, index) => {
            return <NewsItem
              key={index}
              // source pass karege
              source={item.source.name}
              title={item.title}
              description={item.description}
              url={item.url}
              pic={item.urlToImage}
              date={item.publishedAt} />
          })}
      </div>
    </div>
  )
}
