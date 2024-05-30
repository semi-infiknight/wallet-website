import React from 'react'
import styles from "./pitchdeck.module.css";

const page = () => {
  return (
    <iframe
      className={styles.iFrame}
      src="https://docs.google.com/presentation/d/e/2PACX-1vSSr0c-KkQMmddGisb-DueafAacEDhIXsliuPuLF82KpUsJJTfuWIoh7xrkr4riqw/embed?start=true&loop=true&delayms=5000"
      frameBorder="0"
      width="1920"
      height="1109"
      allowFullScreen={true}
    ></iframe>
  )
}

export default page