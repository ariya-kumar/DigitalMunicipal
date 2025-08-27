import React from 'react'
import { Link } from 'react-router-dom'

function Card({ icon, title, description, to }) {
  const content = (
    <div className="service-card">
      {icon ? <img src={icon} alt="" aria-hidden="true" /> : null}
      {title ? <h3>{title}</h3> : null}
      {description ? <p>{description}</p> : null}
    </div>
  )

  if (to) {
    return (
      <Link to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
        {content}
      </Link>
    )
  }

  return content
}

export default Card

