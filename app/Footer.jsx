'use client'
import Link from 'next/link'
import React from 'react'
import { useTranslation } from 'react-i18next'

const Footer = () => {
  const {t} = useTranslation()

  return (
    <>
    <footer>
      <div className="logo">
    <img width={150} src="https://cervo-seven.vercel.app/img/logo.png" alt="" />
    </div>
      <div className="links">
      <Link href={'/'}>{t("dashboard")}</Link>
      <Link href={'/'}>{t("products")}</Link>
      <Link href={'/'}>{t("services")}</Link>
      <Link href={'/'}>{t("about")}</Link>
      <Link href={'/'}>{t("contacts")}</Link>
      </div>

      <p>{t("year")}</p>
      </footer>
    </>
  )
}

export default Footer
