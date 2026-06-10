import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export default function Terms() {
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
        <h1 className="font-display text-4xl font-bold tracking-tighter mb-2">Terms of Service</h1>
        <p className="font-mono text-xs text-muted mb-10">Last updated: January 2024</p>
        <div className="prose prose-invert max-w-none space-y-6 text-muted text-sm leading-relaxed">
          <p>By using Rebirth New England's platform and services, you agree to these Terms of Service. Please read them carefully.</p>
          <h2 className="font-display text-xl font-bold text-ink">Use of Services</h2>
          <p>You may use our services only as permitted by law and these terms. You are responsible for all activity on your account.</p>
          <h2 className="font-display text-xl font-bold text-ink">Intellectual Property</h2>
          <p>All brand assets, designs, and content you create through our platform remain your intellectual property. We make no claim to ownership of creator-generated content.</p>
          <h2 className="font-display text-xl font-bold text-ink">Contact Us</h2>
          <p>Questions? Email us at <a href="mailto:hello@rebirthne.com" className="text-primary hover:underline">hello@rebirthne.com</a>.</p>
        </div>
      </div>
    </div>
  )
}
