'use client'

import { useState } from 'react'

export default function CopyField({ value }) {
    const [done, setDone] = useState(false)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value)
            setDone(true)
            setTimeout(() => setDone(false), 1800)
        } catch {
            setDone(false)
        }
    }

    return (
        <div className="input-group">
            <input className="form-control" value={value} readOnly dir="ltr" />
            <button className="btn btn-brand" type="button" onClick={copy}>
                {done ? 'تم النسخ' : 'نسخ'}
            </button>
        </div>
    )
}