import CaseStudyHero from "../components/case-study/CaseStudyHero";
import Section from "../components/case-study/Section";
import SectionNav from "../components/case-study/SectionNav";
import Figure from "../components/case-study/Figure";
import QuestionList from "../components/case-study/QuestionList";

const img = (file) => `/projets/talenthub/${file}`;

const sections = [
  "Le contexte",
  "Le risque",
  "Ce que j'ai fait",
  "La vérification",
  "Ce que j'en retiens",
  "Questions et réponses",
];

const questions = [
  {
    question:
      "Pourquoi l'authentification seule ne protégeait-elle pas les identifiants ?",
    answer:
      "Le navigateur envoie l'identifiant et le mot de passe dans chaque requête, simplement encodés en Base64. Le Base64 n'est pas un chiffrement : n'importe qui peut le décoder instantanément. Wireshark le décode même tout seul.",
  },
  {
    question: "Qu'apporte le HTTPS ?",
    answer:
      "Il chiffre tout ce qui circule entre le navigateur et le serveur. Il garantit aussi que personne n'a modifié les échanges, et que l'on parle bien au vrai serveur, grâce au certificat.",
  },
  {
    question: "À quoi sert le certificat ?",
    answer:
      "C'est la carte d'identité du serveur. Il est signé par une autorité de certification, et le navigateur vérifie cette signature. Sans certificat valide, on pourrait se connecter à un imposteur sans le savoir.",
  },
  {
    question: "Pourquoi la redirection ne suffit-elle pas à elle seule ?",
    answer:
      "La toute première visite part encore en clair, avant d'être redirigée. Un attaquant pourrait l'intercepter à ce moment-là. Seul le chiffrement protège vraiment les échanges.",
  },
  {
    question: "Pourquoi le risque passe-t-il de 16 à 8, et pas plus bas ?",
    answer:
      "La probabilité baisse de 4 à 2, parce que l'écoute du réseau ne révèle plus rien. Mais la gravité reste à 4 : si les données des candidats fuitaient malgré tout, ce serait toujours aussi grave.",
  },
  {
    question:
      "Pourquoi le responsable RH accepte-t-il le risque, et pas l'administrateur ?",
    answer:
      "Le responsable RH répond des données des candidats et de leurs conséquences pour l'entreprise. L'administrateur met en place les mesures : s'il acceptait lui-même le risque, il serait juge et partie.",
  },
  {
    question:
      "Pourquoi un mot de passe bien stocké a-t-il quand même été retrouvé ?",
    answer:
      "Un bon stockage rend chaque essai plus lent, mais « bonjour » fait partie des premiers mots essayés. Il suffit de quelques essais. Le stockage protège bien les mots de passe solides, pas les mots de passe faibles.",
  },
  {
    question:
      "Que voit encore quelqu'un qui observe le réseau malgré le HTTPS ?",
    answer:
      "Qui parle à qui, à quel moment, et la quantité de données échangées. Mais il ne voit plus le contenu : ni les identifiants, ni les pages.",
  },
  {
    question: "Qu'a vérifié le mini-audit ?",
    answer:
      "Huit points : la clé secrète du serveur est bien protégée, le certificat est valide, les anciennes versions du protocole sont refusées, la redirection fonctionne, la page est refusée sans identifiants, les mots de passe sont bien stockés, les refus d'accès sont enregistrés, et le serveur est à jour.",
  },
];

export default function ProjectTalentHub() {
  return (
    <article>
      <CaseStudyHero
        eyebrow="Analyse de risques · Projet de cours en binôme"
        title="TalentHub"
      />

      <div className="mx-auto max-w-5xl px-6 pb-24 md:px-10 lg:grid lg:grid-cols-[180px_1fr] lg:gap-16">
        <SectionNav sections={sections} />

        <div>
          <Section title="Le contexte">
            <p>
              TalentHub est un site de recrutement fictif, créé pour un TP. Il
              contient des données de candidats. Au départ, il fonctionnait
              sans chiffrement : tout ce qui passait sur le réseau était
              lisible. J'ai réalisé le TP sur mon propre ordinateur, et le
              rapport a été écrit en binôme.
            </p>
            <Figure
              src={img("01-donnees-en-clair.jpg")}
              alt="Wireshark : la page du candidat est lisible en clair sur le réseau"
              caption="Avant : dans Wireshark, la fiche du candidat fictif (nom, e-mail, prétentions salariales) se lit en clair."
            />
            <Figure
              src={img("02-identifiants-visibles.jpg")}
              alt="Wireshark : l'en-tête d'authentification transporte les identifiants"
              caption="Avant : les identifiants voyagent dans chaque requête. Je les ai masqués sur la capture."
            />
          </Section>

          <Section title="Le risque">
            <p>
              Le risque étudié : quelqu'un sur le même réseau intercepte les
              identifiants des RH et accède aux données des candidats.
            </p>
            <p>
              Avec la méthode de la norme ISO 27005, on note la probabilité et
              la gravité de 1 à 4, puis on les multiplie. Le risque était de{" "}
              <strong>16 sur 16</strong>. Après les mesures, il est de{" "}
              <strong>8</strong> : la gravité ne change pas, mais l'attaque
              devient beaucoup plus difficile.
            </p>
            <p>
              Ce risque restant doit être accepté par le responsable des RH, et
              non par l'administrateur : c'est lui qui répond des données des
              candidats.
            </p>
          </Section>

          <Section title="Ce que j'ai fait">
            <ul>
              <li>
                <strong>Passer le site en HTTPS</strong>, pour que les échanges
                soient chiffrés. Il a fallu créer un certificat pour le
                serveur.
              </li>
              <li>
                <strong>Rediriger automatiquement</strong> les connexions non
                chiffrées vers la version chiffrée.
              </li>
              <li>
                <strong>Stocker les mots de passe de façon protégée</strong>,
                pour qu'ils ne soient pas lisibles même si le fichier est volé.
              </li>
            </ul>
            <Figure
              src={img("04-connexion-securisee.jpg")}
              alt="Firefox affiche une connexion sécurisée vérifiée"
              caption="Après : le navigateur affiche une connexion sécurisée, vérifiée par l'autorité de certification du laboratoire."
            />
          </Section>

          <Section title="La vérification">
            <ul>
              <li>
                Avec <strong>Wireshark</strong>, un outil qui montre le trafic
                réseau, j'ai comparé avant et après : sans HTTPS, le mot de
                passe apparaît en clair ; avec HTTPS, il n'est plus lisible.
              </li>
            </ul>
            <Figure
              src={img("06-donnees-chiffrees.jpg")}
              alt="Wireshark : seules des données chiffrées circulent"
              caption="Après : Wireshark ne voit plus que des données chiffrées (« Encrypted Application Data »)."
            />
            <Figure
              src={img("05-verification-tls.jpg")}
              alt="OpenSSL confirme une connexion TLS 1.3 vérifiée"
              caption="La vérification du certificat réussit : « Verification: OK »."
            />
            <Figure
              src={img("07-redirection-et-acces.jpg")}
              alt="Redirection vers HTTPS et accès refusé sans identifiants"
              caption="Une visite en HTTP est redirigée vers HTTPS (301), et la page reste refusée sans identifiants (401)."
            />
            <ul>
              <li>
                J'ai aussi testé la solidité du stockage des mots de passe avec{" "}
                <strong>John the Ripper</strong>, un outil qui essaie des mots
                de passe courants.
              </li>
            </ul>
            <Figure
              src={img("03-mot-de-passe-faible-retrouve.jpg")}
              alt="John the Ripper retrouve un mot de passe faible"
              caption="Un mot de passe faible de test (« bonjour ») est retrouvé en moins d'une seconde, même bien stocké."
            />
            <ul>
              <li>
                J'ai terminé par un <strong>mini-audit de 8 points</strong>,
                pour vérifier que chaque mesure était bien en place. Les 8
                points étaient conformes.
              </li>
            </ul>
            <Figure
              src={img("08-audit-verifications.jpg")}
              alt="Vérifications du mini-audit côté client"
              caption="Extrait de l'audit : les anciennes versions du protocole sont refusées, la redirection et le contrôle d'accès fonctionnent."
            />
          </Section>

          <Section title="Ce que j'en retiens">
            <p>
              Une seule protection ne suffit pas. Un mot de passe bien stocké
              peut quand même être intercepté sur le réseau, et le chiffrement
              ne protège pas un mot de passe trop simple. C'est l'addition des
              protections qui sécurise le site.
            </p>
          </Section>

          <Section title="Questions et réponses">
            <QuestionList items={questions} />
          </Section>
        </div>
      </div>
    </article>
  );
}
