'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

const Services = () => {
  const {t} = useTranslation()
  return (
    <section className="contact">
      <div className="top">
        <p className="badge">{t("Contacts")}</p>
        <h2>{t("Let’s")}</h2>
        <p className="desc1">
          {t("It's")}
        </p>

        <div className="contact-grid">
          <div className="item">
            <div className="icon">
              <img src="https://cervo-seven.vercel.app/img/contacts-wrap-icon-1.svg" alt="" />
            </div>
            <h3>{t("Email")}</h3>
            <p>info@cervo.global</p>
          </div>

          <div className="item">
            <div className="icon">
              <img src="https://cervo-seven.vercel.app/img/contacts-wrap-icon-2.svg" alt="" />
            </div>
            <h3>{t("Phone")}</h3>
            <p>+998(99) 999-99-99</p>
          </div>

          <div className="item">
            <div className="icon">
              <img src="https://cervo-seven.vercel.app/img/contacts-wrap-icon-3.svg" alt="" />
            </div>
            <h3>{t("Socials")}</h3>
            <div className="socials">
              <span>
                <img src="https://cervo-seven.vercel.app/img/social-icon-fb.svg" alt="" />
              </span>
              <span>
                <img src="https://cervo-seven.vercel.app/img/social-icon-tw.svg" alt="" />
              </span>
              <span>
                <img src="https://cervo-seven.vercel.app/img/social-icon-inst.svg" alt="" />
              </span>
              <span>
                <img src="https://cervo-seven.vercel.app/img/social-icon-in.svg" alt="" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div className="overlay">
          <p className='text'>
            {t("Leave")} <span>{t("feedback")}</span> {t("— we")} <br /> {t("are")}
          </p>

          <div className="form">
            <input type="text" placeholder={t("Feedback")} />
            <button>{t("SEND")}</button>
          </div>

          <div className="check">
            <input type="checkbox" />
            <label>
              {t("I")} <span>{t("terms")}</span> {t("for")}
            </label>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
