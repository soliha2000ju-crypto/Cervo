'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

const Dashboard = () => {
  const {t} = useTranslation()
  return (
    <>
    <div className="card">
      <button className='btn'>{t('numbers')}</button>
      <h1>{t('We believe')}</h1>
      <div className="cards">
        <div className="card1">
          <p>{t('Products')}</p>
          <h4>120+</h4>
          <img src="https://cervo-seven.vercel.app/img/numbers-icon-1.svg" alt="" />
        </div>
        <div className="card2">
          <p>{t('Years')}</p>
          <h4>12+</h4>
          <img src="https://cervo-seven.vercel.app/img/numbers-icon-2.svg" alt="" />
        </div>
        <div className="card3">
          <p>{t('Global')}</p>
          <h4>40+</h4>
          <img src="https://cervo-seven.vercel.app/img/numbers-icon-3.svg" alt="" />
        </div>
        <div className="card4">
          <p>{t("Satisfied")}</p>
          <h4>1000+</h4>
          <img src="https://cervo-seven.vercel.app/img/numbers-icon-4.svg" alt="" />
        </div>
      </div>
    </div>
    </>
  )
}

export default Dashboard
