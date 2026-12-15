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
        `w-full rounded-2xl border-2 bg-gray-50 px-4 py-3.5 font-medium text-gray-900 transition-colors focus:bg-white focus:outline-none sm:px-6 sm:py-4 ${errors[field] ? 'border-red-500 focus:border-red-600' : 'border-transparent focus:border-red-600'}`

    const renderError = (field: ContactField) =>
        errors[field] ? (
            <p id={`contact-${field}-error`} className="ml-1 text-sm font-semibold text-red-600">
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
            className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-red-800 via-red-600 to-red-700 py-20 md:py-32"
        >
            <div className="absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/2 translate-y-1/2 rounded-full bg-black/20 blur-3xl" aria-hidden="true" />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center md:mb-20">
                    <h2 className="mb-6 text-4xl font-black capitalize italic leading-none tracking-tighter text-white md:text-6xl">
                        {t('title')} <span>{t('titleHighlight')}</span>
                    </h2>
                    <div className="mx-auto mb-8 h-2 w-24 bg-white" />
                    <p className="mx-auto max-w-2xl text-lg font-bold leading-relaxed text-white/90">
                        {t('description')}
                    </p>
                </div>

                <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
                    {/* FORM */}
                    <div className="rounded-3xl border border-white/20 bg-white p-5 shadow-2xl sm:p-8 md:rounded-[2.5rem] md:p-12">
                        <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="contact-name" className="ml-1 block text-xs font-black capitalize tracking-widest text-gray-900">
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
                                    <label htmlFor="contact-email" className="ml-1 block text-xs font-black capitalize tracking-widest text-gray-900">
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
                                <label htmlFor="contact-message" className="ml-1 block text-xs font-black capitalize tracking-widest text-gray-900">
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
                                className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-red-600 text-sm font-black capitalize tracking-[0.2em] text-white shadow-xl transition-colors duration-300 hover:bg-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {status === 'loading' ? t('sending') : t('submit')}
                                <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                            </button>

                            <div role="status" aria-live="polite" className="min-h-6">
                                {status === 'success' && (
                                    <p className="flex items-center justify-center gap-2 text-center text-sm font-bold text-green-700">
                                        <CheckCircle2 size={18} aria-hidden="true" />
                                        {t('success')}
                                    </p>
                                )}
                                {status === 'error' && errorCode && (
                                    <p className="flex items-center justify-center gap-2 text-center text-sm font-bold text-red-600">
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
                            <h3 className="text-3xl font-black capitalize italic leading-tight tracking-tighter md:text-4xl">
                                {t('directTitle')}
                            </h3>
                            <p className="max-w-md text-lg font-medium text-white/80">{t('directDesc')}</p>
                        </div>

                        <ul className="space-y-5">
                            {info.map(({ icon: Icon, label, text, href }) => {
                                const content = (
                                    <>
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                                            <Icon size={24} aria-hidden="true" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="sr-only">{label}: </span>
                                            <span className="break-words text-lg font-bold tracking-tight">{text}</span>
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
