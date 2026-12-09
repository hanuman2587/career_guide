import { useEffect, useRef, useState } from 'react'

const GSI_SCRIPT_ID = 'google-identity-services-script'

function GoogleLogo() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

/**
 * Official Google Identity Services "Continue with Google" button.
 * Renders the GSI button when VITE_GOOGLE_CLIENT_ID is configured, or surfaces an honest
 * configuration notice when clicked before VITE_GOOGLE_CLIENT_ID is added.
 */
function GoogleSignInButton({ onCredential, onError, disabled = false }) {
  const clientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim()
  const buttonContainerRef = useRef(null)
  const [gsiReady, setGsiReady] = useState(false)

  useEffect(() => {
    if (!clientId) return

    let cancelled = false

    const initGsi = () => {
      if (cancelled || !window.google?.accounts?.id || !buttonContainerRef.current) return
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          if (response?.credential) {
            onCredential(response.credential)
          } else {
            onError?.('Google Sign-In did not return a valid credential.')
          }
        },
      })

      buttonContainerRef.current.innerHTML = ''
      window.google.accounts.id.renderButton(buttonContainerRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        width: buttonContainerRef.current.offsetWidth || 350,
      })
      setGsiReady(true)
    }

    if (window.google?.accounts?.id) {
      initGsi()
      return () => {
        cancelled = true
      }
    }

    let script = document.getElementById(GSI_SCRIPT_ID)
    if (!script) {
      script = document.createElement('script')
      script.id = GSI_SCRIPT_ID
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }

    script.addEventListener('load', initGsi)
    return () => {
      cancelled = true
      script.removeEventListener('load', initGsi)
    }
  }, [clientId, onCredential, onError])

  if (!clientId) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() =>
          onError?.(
            'Google Sign-In is not configured yet. Add your OAuth 2.0 Web Client ID to VITE_GOOGLE_CLIENT_ID in frontend/.env and GOOGLE_CLIENT_ID in backend/.env.',
          )
        }
        className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <GoogleLogo />
        <span>Continue with Google</span>
      </button>
    )
  }

  return (
    <div className="w-full">
      <div
        ref={buttonContainerRef}
        className={`flex min-h-[42px] w-full items-center justify-center ${
          disabled ? 'pointer-events-none opacity-60' : ''
        }`}
      />
      {!gsiReady && (
        <div className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-500">
          <GoogleLogo />
          <span>Loading Google Sign-In...</span>
        </div>
      )}
    </div>
  )
}

export default GoogleSignInButton
