'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

const Products = () => {
  const {t} = useTranslation()
  return (
    <section className="advantages">
      <div className="container">
        <p className="badge">{t("Benefits")}</p>
        <h2>{t("Advantages")}</h2>
        <p className="desc">
          {t("We manufacture")}
        </p>

        <div className="grid">
          <div className="kcard">
            <div className="icon">
              <img width={80} src="https://cervo-seven.vercel.app/img/benefits-icon-1.svg" alt="" />
            </div>
            <h3>{t("Wide")}</h3>
            <p>{t("A variety")}</p>
          </div>

          <div className="kcard">
            <div className="icon">
              <img width={80} src="https://cervo-seven.vercel.app/img/benefits-icon-2.svg" alt="" />
            </div>
            <h3>{t("Guaranteed")}</h3>
            <p>{t("Certified products from trusted manufacturers")}</p>
          </div>

          <div className="kcard">
            <div className="icon">
              <img width={80} src="https://cervo-seven.vercel.app/img/benefits-icon-3.svg" alt="" />
            </div>
            <h3>{t("International")}</h3>
            <p>{t("Fast")}</p>
          </div>

          <div className="kcard">
            <div className="icon">
              <img width={80} src="https://cervo-seven.vercel.app/img/benefits-icon-4.svg" alt="" />
            </div>
            <h3>{t("Personal")}</h3>
            <p>{t("Individual")}</p>
          </div>

          <div className="kcard">
            <div className="icon">
              <img width={80} src="https://cervo-seven.vercel.app/img/benefits-icon-5.svg" alt="" />
            </div>
            <h3>{t("24/7 Customer")}</h3>
            <p>{t("Professional")}</p>
          </div>

          <div className="kcard">
            <div className="icon">
              <img width={80} src="https://cervo-seven.vercel.app/img/benefits-icon-6.svg" alt="" />
            </div>
            <h3>{t("Profitable")}</h3>
            <p>{t("Exclusive discounts and offers for wholesale clients")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Products
