'use client'

import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useTranslations } from 'next-intl'
import { AlertCircle, ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { sendContact, type ContactErrorCode } from '@/lib/contact'
import {
    CONTACT_LIMITS,
    telHref,
    validateContact,
    type ContactField,
    type ContactFieldError,
    type ContactFieldErrors,
} from '@/lib/contact-validation'
import { accentBarClass, buttonClass } from '@/lib/ui'

type Status = 'idle' | 'loading' | 'success' | 'error'

const EMPTY = { name: '', email: '', message: '' }

export default function ContactSection() {
    const t = useTranslations('Contact')
    const [form, setForm] = useState(EMPTY)
    const [website, setWebsite] = useState('') // honeypot
    const [errors, setErrors] = useState<ContactFieldErrors>({})
    const [status, setStatus] = useState<Status>('idle')
    const [errorCode, setErrorCode] = useState<ContactErrorCode | null>(null)

    const email = t('email')
    const phone = t('phone')

    const fieldMessage = (field: ContactField, code: ContactFieldError) => {
        const limits = CONTACT_LIMITS[field] as { min?: number; max?: number }
        return t(`validation.${code}`, { min: limits.min ?? 0, max: limits.max ?? 0 })
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const field = e.target.name as ContactField
        setForm((prev) => ({ ...prev, [field]: e.target.value }))
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
        if (status === 'success' || status === 'error') setStatus('idle')
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (status === 'loading') return

        const { errors: clientErrors } = validateContact(form)
        if (Object.keys(clientErrors).length > 0) {
            setErrors(clientErrors)
            const first = (['name', 'email', 'message'] as const).find((f) => clientErrors[f])
            if (first) document.getElementById(`contact-${first}`)?.focus()
            return
        }

        setStatus('loading')
        setErrorCode(null)
        const result = await sendContact({ ...form, website })
        if (result.ok) {
            setStatus('success')
            setForm(EMPTY)
            setErrors({})
        } else {
            setStatus('error')
            setErrorCode(result.error)
            if (result.fields) setErrors(result.fields)
        }
    }

    const inputClass = (field: ContactField) =>
        `w-full rounded-control border bg-white px-4 py-3 text-base text-ink placeholder:text-muted transition-colors focus:outline-none focus:ring-2 focus:ring-brand-600/20 disabled:opacity-60 ${errors[field] ? 'border-danger focus:border-danger' : 'border-line hover:border-muted focus:border-brand-600'}`

    const renderError = (field: ContactField) =>
        errors[field] ? (
            <p id={`contact-${field}-error`} className="text-sm font-medium text-danger">
                {fieldMessage(field, errors[field]!)}
            </p>
        ) : null

    const fieldProps = (field: ContactField) => ({
        id: `contact-${field}`,
        name: field,
        value: form[field],
        onChange: handleChange,
        required: true,
        'aria-invalid': errors[field] ? true : undefined,
        'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
        className: inputClass(field),
    })

    const info = [
        { icon: MapPin, label: t('infoAddress'), text: t('address') },
        { icon: Phone, label: t('infoPhone'), text: phone, href: telHref(phone) },
        { icon: Mail, label: t('infoEmail'), text: email, href: `mailto:${email}` },
    ]

    return (
        <section
            id="contact"
            className="scroll-mt-(--nav-height) bg-navy-950 py-section md:py-section-lg"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center md:mb-16">
                    <h2 className="mb-4 font-display text-h2 font-bold text-white">
                        {t('title')} <span>{t('titleHighlight')}</span>
                    </h2>
                    <div className={`${accentBarClass} mx-auto mb-6`} aria-hidden="true" />
                    <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/75">
                        {t('description')}
                    </p>
                </div>

                <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
                    {/* FORM */}
                    <div className="rounded-card bg-white p-5 shadow-raised sm:p-8 md:p-10">
                        <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">
                                        {t('nameLabel')}
                                    </label>
                                    <input
                                        type="text"
                                        autoComplete="name"
                                        maxLength={CONTACT_LIMITS.name.max}
                                        placeholder={t('namePlaceholder')}
                                        {...fieldProps('name')}
                                    />
                                    {renderError('name')}
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="contact-email" className="block text-sm font-semibold text-ink">
                                        {t('emailLabel')}
                                    </label>
                                    <input
                                        type="email"
                                        inputMode="email"
                                        autoComplete="email"
                                        maxLength={CONTACT_LIMITS.email.max}
                                        placeholder={t('emailPlaceholder')}
                                        {...fieldProps('email')}
                                    />
                                    {renderError('email')}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-message" className="block text-sm font-semibold text-ink">
                                    {t('messageLabel')}
                                </label>
                                <textarea
                                    rows={4}
                                    maxLength={CONTACT_LIMITS.message.max}
                                    placeholder={t('messagePlaceholder')}
                                    {...fieldProps('message')}
                                    className={`${inputClass('message')} resize-none`}
                                />
                                {renderError('message')}
                            </div>

                            {/* Honeypot: disembunyikan dari pengguna dan pembaca layar */}
                            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                                <label htmlFor="contact-website">{t('honeypotLabel')}</label>
                                <input
                                    id="contact-website"
                                    type="text"
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={website}
                                    onChange={(e) => setWebsite(e.target.value)}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'loading'}
                                aria-busy={status === 'loading'}
                                className={buttonClass('primary', 'group w-full min-h-12')}
                            >
                                {status === 'loading' ? t('sending') : t('submit')}
                                <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                            </button>

                            <div role="status" aria-live="polite" className="min-h-6">
                                {status === 'success' && (
                                    <p className="flex items-center justify-center gap-2 text-center text-sm font-semibold text-success">
                                        <CheckCircle2 size={18} aria-hidden="true" />
                                        {t('success')}
                                    </p>
                                )}
                                {status === 'error' && errorCode && (
                                    <p className="flex items-center justify-center gap-2 text-center text-sm font-semibold text-danger">
                                        <AlertCircle size={18} aria-hidden="true" />
                                        {t(`errors.${errorCode}`)}
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* INFO KONTAK */}
                    <div className="space-y-10 text-white lg:pt-8">
                        <div className="space-y-4">
                            <h3 className="font-display text-h3 font-semibold">
                                {t('directTitle')}
                            </h3>
                            <p className="max-w-md text-lg leading-relaxed text-white/75">{t('directDesc')}</p>
                        </div>

                        <ul className="space-y-5">
                            {info.map(({ icon: Icon, label, text, href }) => {
                                const content = (
                                    <>
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-white/15 bg-white/5 text-brand-400">
                                            <Icon size={22} aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="sr-only">{label}: </span>
                                            <span className="break-words text-lg font-medium">{text}</span>
                                        </span>
                                    </>
                                )
                                return (
                                    <li key={label}>
                                        {href ? (
                                            <a
                                                href={href}
                                                className="flex items-center gap-5 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                                            >
                                                {content}
                                            </a>
                                        ) : (
                                            <div className="flex items-center gap-5">{content}</div>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
