import { Head } from '@inertiajs/react'
import SettingsLayout from '~/layouts/SettingsLayout'

export default function LegalPage() {
  return (
    <SettingsLayout>
      <Head title="Mentions légales | Project NOMAD" />
      <div className="xl:pl-72 w-full">
        <main className="px-12 py-6 max-w-4xl">
          <h1 className="text-4xl font-semibold mb-8">Mentions légales</h1>

          {/* License Agreement */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Contrat de licence</h2>
            <p className="text-text-primary mb-3">Copyright 2024-2026 Crosstalk Solutions, LLC</p>
            <p className="text-text-primary mb-3">
              Sous licence Apache, version 2.0 (la &quot;Licence&quot;) ; vous ne pouvez utiliser ce fichier que dans le respect de la Licence. Vous pouvez obtenir une copie de la Licence à l'adresse
            </p>
            <p className="text-text-primary mb-3">
              <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.apache.org/licenses/LICENSE-2.0</a>
            </p>
            <p className="text-text-primary">
              Sauf obligation légale ou accord écrit, le logiciel distribué sous la Licence l'est &quot;EN L'ÉTAT&quot;, SANS GARANTIE NI CONDITION D'AUCUNE SORTE, expresse ou implicite. Consultez la Licence pour connaître les autorisations et limitations applicables. (Traduction indicative : seul le texte anglais de la Licence fait foi.)
            </p>
          </section>

          {/* Third-Party Software */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Mentions des logiciels tiers</h2>
            <p className="text-text-primary mb-4">
              Project NOMAD&trade; intègre les projets open source suivants. Nous remercions leurs développeurs et leurs communautés :
            </p>
            <ul className="space-y-3 text-text-primary">
              <li>
                <strong>Kiwix</strong> - Lecteur hors ligne de Wikipédia et d'autres contenus (licence GPL-3.0)
                <br />
                <a href="https://kiwix.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://kiwix.org</a>
              </li>
              <li>
                <strong>Kolibri</strong> - Plateforme d'apprentissage hors ligne de Learning Equality (licence MIT)
                <br />
                <a href="https://learningequality.org/kolibri" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://learningequality.org/kolibri</a>
              </li>
              <li>
                <strong>Ollama</strong> - Moteur d'exécution local de grands modèles de langage (licence MIT)
                <br />
                <a href="https://ollama.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://ollama.com</a>
              </li>
              <li>
                <strong>CyberChef</strong> - Boîte à outils d'analyse et d'encodage de données du GCHQ (licence Apache 2.0)
                <br />
                <a href="https://github.com/gchq/CyberChef" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/gchq/CyberChef</a>
              </li>
              <li>
                <strong>FlatNotes</strong> - Application de prise de notes auto-hébergée (licence MIT)
                <br />
                <a href="https://github.com/dullage/flatnotes" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/dullage/flatnotes</a>
              </li>
              <li>
                <strong>Qdrant</strong> - Moteur de recherche vectorielle pour la base de connaissances IA (licence Apache 2.0)
                <br />
                <a href="https://github.com/qdrant/qdrant" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://github.com/qdrant/qdrant</a>
              </li>
            </ul>
          </section>

          {/* Privacy Statement */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Déclaration de confidentialité</h2>
            <p className="text-text-primary mb-3">
              Project NOMAD est conçu avec la confidentialité comme principe fondamental :
            </p>
            <ul className="list-disc list-inside space-y-2 text-text-primary">
              <li><strong>Zéro télémétrie :</strong> NOMAD ne collecte, ne transmet et ne stocke aucune donnée d'usage, d'analyse ou de télémétrie.</li>
              <li><strong>Local d'abord :</strong> Toutes vos données, contenus téléchargés, conversations IA et notes restent sur votre appareil.</li>
              <li><strong>Aucun compte requis :</strong> NOMAD fonctionne par défaut sans compte utilisateur ni authentification.</li>
              <li><strong>Réseau facultatif :</strong> Une connexion Internet n'est nécessaire que pour télécharger du contenu ou des mises à jour. Toutes les fonctions installées marchent entièrement hors ligne.</li>
            </ul>
          </section>

          {/* Content Disclaimer */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Avertissement sur le contenu</h2>
            <p className="text-text-primary mb-3">
              Project NOMAD fournit des outils pour télécharger et consulter du contenu de sources tierces, notamment Wikipédia, Wikilivres, des références médicales, des plateformes éducatives et d'autres ressources publiques.
            </p>
            <p className="text-text-primary mb-3">
              Crosstalk Solutions, LLC ne crée pas, ne contrôle pas, ne vérifie pas et ne garantit pas l'exactitude, l'exhaustivité ou la fiabilité des contenus tiers. La présence d'un contenu ne vaut pas approbation.
            </p>
            <p className="text-text-primary">
              Il appartient aux utilisateurs d'évaluer la pertinence et l'exactitude des contenus qu'ils téléchargent et utilisent.
            </p>
          </section>

          {/* Medical Disclaimer */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Avertissement sur les informations médicales et d'urgence</h2>
            <p className="text-text-primary mb-3">
              Certains contenus accessibles via NOMAD comprennent des références médicales, des guides de premiers secours et des informations de préparation aux situations d'urgence. Ces contenus sont fournis à titre d'information générale uniquement.
            </p>
            <p className="text-text-primary mb-3 font-semibold">
              Ces informations NE remplacent PAS un avis, un diagnostic ou un traitement médical professionnel.
            </p>
            <ul className="list-disc list-inside space-y-2 text-text-primary mb-3">
              <li>Demandez toujours l'avis de professionnels de santé qualifiés pour toute question médicale.</li>
              <li>N'ignorez jamais un avis médical professionnel et ne tardez pas à consulter à cause de ce que vous avez lu dans un contenu hors ligne.</li>
              <li>En cas d'urgence médicale, appelez immédiatement les secours (15 ou 112) s'ils sont joignables.</li>
              <li>Les informations médicales peuvent devenir obsolètes. Vérifiez les informations critiques auprès de sources professionnelles à jour lorsque c'est possible.</li>
            </ul>
          </section>

          {/* Data Storage Notice */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Stockage des données</h2>
            <p className="text-text-primary mb-3">
              Toutes les données liées à Project NOMAD sont stockées localement sur votre appareil :
            </p>
            <ul className="list-disc list-inside space-y-2 text-text-primary">
              <li><strong>Dossier d'installation :</strong> /opt/project-nomad</li>
              <li><strong>Contenu téléchargé :</strong> /opt/project-nomad/storage</li>
              <li><strong>Données des applications :</strong> Stockées dans des volumes Docker sur votre système local</li>
            </ul>
            <p className="text-text-primary mt-3">
              Vous gardez le contrôle total de vos données. Désinstaller NOMAD ou supprimer ces dossiers efface définitivement toutes les données associées.
            </p>
          </section>

        </main>
      </div>
    </SettingsLayout>
  )
}
