import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <Link to="/" className="inline-flex items-center gap-2 mb-10 text-sm text-muted hover:text-ink transition-colors">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 text-white" strokeWidth={2.2} />
          </div>
          Rebirth New England
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-3">Legal</p>
        <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Privacy Policy</h1>
        <p className="font-mono text-xs text-muted mb-10">Last updated: January 2024</p>
        <div className="prose prose-invert max-w-none space-y-6 text-muted text-sm leading-relaxed">
          <p>Rebirth New England ("we," "us," or "our") respects your privacy. This policy explains how we collect, use, and protect information when you use our platform and services.</p>
          <h2 className="font-display text-xl font-bold text-ink">Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, email address, and brand details when you sign up or contact us.</p>
          <h2 className="font-display text-xl font-bold text-ink">How We Use Your Information</h2>
          <p>We use the information to provide and improve our services, communicate with you, and send relevant updates about your brand or platform activity.</p>
          <h2 className="font-display text-xl font-bold text-ink">Contact Us</h2>
          <p>Questions? Email us at <a href="mailto:hello@rebirthne.com" className="text-primary hover:underline">hello@rebirthne.com</a>.</p>
        </div>
      </div>
    </div>
  )
}
