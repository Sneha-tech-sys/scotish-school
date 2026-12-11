import React from 'react'

const FloatingNews = () => {
  return (
    <div className="footer-news-ticker">
      <iframe
        src="https://forms.edunexttechnologies.com/website-service/tshsdxp/news/"
        className="newsiframe w-100"
        title="Latest News"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        loading="lazy"
      />
    </div>
  )
}

export default FloatingNews
