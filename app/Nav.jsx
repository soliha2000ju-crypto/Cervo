'use client'
import Link from 'next/link'
import React from 'react'
import { useTranslation } from 'react-i18next'
import i18n from './i18n'

const Nav = () => {
  const {t} = useTranslation()

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };
  return (
    <>
    <nav>

      <img src="https://cervo-seven.vercel.app/img/logo.png" alt="" />

      <div className="links">
      <Link href={'/'}>{t("dashboard")}</Link>
      <Link href={'/'}>{t("products")}</Link>
      <Link href={'/'}>{t("services")}</Link>
      <Link href={'/'}>{t("about")}</Link>
      <Link href={'/'}>{t("contacts")}</Link>
      </div>
      <div className="lng">
        <img onClick={()=> changeLanguage("en")} src="https://cervo-seven.vercel.app/img/flag-icon-us.svg" alt="" />
        <img onClick={()=> changeLanguage("ru")} src="https://cervo-seven.vercel.app/img/flag-icon-ru.webp" alt="" />
        <img onClick={()=> changeLanguage("ar")} src="https://cervo-seven.vercel.app/img/flag-icon-ar.svg" alt="" />
      </div>
      <button>{t("apply")}</button>
    </nav>
    </>
  )
}

export default Nav
