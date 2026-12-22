import { IconAlertTriangle } from '@tabler/icons-react'

/**
 * Co-located safety note for AFFIRMATIVE self-care / natural-remedy guidance.
 *
 * Distinct from {@link SafetyBanner}, which leads a page and frames FDA
 * label-indication *matches*. This note sits at the head of every block that
 * offers affirmative remedy guidance (the natural-remedy sections on the Drug
 * Reference and "When to use what" pages), so the "informational only, not
 * medical advice, seek real care in an emergency" framing appears WITH the
 * guidance itself — not only in a one-time banner the reader may have scrolled
 * past. Same amber alert language as SafetyBanner so the two read as one system.
 */
export default function RemedySafetyNote() {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-lg border-2 border-amber-400 bg-amber-50 px-3 py-2.5 text-xs text-amber-900"
    >
      <IconAlertTriangle
        size={18}
        className="mt-0.5 flex-shrink-0 text-amber-600"
        aria-hidden="true"
      />
      <div className="space-y-1">
        <p className="font-bold">À titre informatif uniquement — ceci n'est pas un avis médical.</p>
        <p className="text-amber-800">
          Ces remèdes reposent sur des preuves limitées ou contradictoires, ne sont pas évalués par les autorités de santé et ne remplacent pas des soins professionnels. Demandez l'avis d'un professionnel de santé avant d'en utiliser un, et avant de l'associer à un médicament que vous prenez déjà.
        </p>
        <p className="text-amber-800">
          En cas d'urgence, ou si les symptômes sont graves ou s'aggravent,{' '}
          <strong>consultez un vrai professionnel de santé — appelez les secours (15 ou 112)</strong>.
        </p>
      </div>
    </div>
  )
}
