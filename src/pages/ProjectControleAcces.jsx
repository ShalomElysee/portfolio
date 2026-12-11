import CaseStudyHero from "../components/case-study/CaseStudyHero";
import Section from "../components/case-study/Section";
import SectionNav from "../components/case-study/SectionNav";
import FigurePlaceholder from "../components/case-study/FigurePlaceholder";
import QuestionList from "../components/case-study/QuestionList";
import { slugify } from "../lib/slugify";

const sections = [
  "Le besoin",
  "Ma partie",
  "Ce que je recommande",
  "Où en est le projet",
  "Questions et réponses",
];

const questions = [
  {
    question: "Qu'est-ce qu'un annuaire ?",
    answer:
      "C'est le registre central de l'entreprise. Il liste les personnes, les machines et les groupes auxquels elles appartiennent. Par exemple, à l'école, ce sont les mêmes identifiants qui ouvrent notre compte et le Wi-Fi : derrière, il y a un seul annuaire.",
  },
  {
    question: "Comment le réseau décide-t-il de laisser entrer quelqu'un ?",
    answer:
      "Trois éléments travaillent ensemble. La norme 802.1X joue le rôle du portier : la prise réseau ou le Wi-Fi restent fermés tant que l'on n'est pas reconnu. Le serveur RADIUS joue le rôle du juge : il reçoit la demande et dit oui ou non. Pour décider, il interroge l'annuaire. L'ordinateur ne parle jamais directement à l'annuaire.",
  },
  {
    question: "Que se passe-t-il quand un salarié quitte l'entreprise ?",
    answer:
      "On désactive son compte dans l'annuaire. Il est alors refusé dès sa connexion suivante. S'il est déjà connecté à ce moment-là, sa session continue : il faut soit obliger les postes à se reconnecter régulièrement, soit que le serveur coupe l'accès en cours de session.",
  },
  {
    question: "Pourquoi le compte du serveur peut-il seulement lire l'annuaire ?",
    answer:
      "C'est le principe du moindre privilège : on donne à chaque compte uniquement les droits dont il a besoin. Le serveur a seulement besoin de vérifier les comptes et leurs groupes. Si ce compte était volé, l'attaquant ne pourrait rien modifier.",
  },
  {
    question: "Pourquoi un annuaire central est-il aussi une cible ?",
    answer:
      "Le même identifiant ouvre le réseau, l'ordinateur et tout ce que l'entreprise protège avec ce compte. S'il est volé, c'est tout le système d'information qui est exposé. C'est pourquoi l'annuaire doit être particulièrement bien protégé.",
  },
  {
    question: "Comment un faux Wi-Fi peut-il voler un mot de passe ?",
    answer:
      "L'attaquant crée un réseau Wi-Fi qui porte le même nom que celui de l'entreprise. Si l'ordinateur ne vérifie pas qu'il parle au vrai serveur, il s'y connecte et envoie de quoi retrouver le mot de passe. C'est pour éviter cela que je recommande le certificat.",
  },
];

export default function ProjectControleAcces() {
  return (
    <article>
      <CaseStudyHero
        eyebrow="Contrôle d'accès au réseau · Projet de groupe M1 · En cours"
        title="Contrôle d'accès au réseau"
      />

      <div className="mx-auto max-w-5xl px-6 pb-24 md:px-10 lg:grid lg:grid-cols-[180px_1fr] lg:gap-16">
        <SectionNav sections={sections} />

        <div>
          <Section title="Le besoin">
            <p>
              Dans une entreprise, un appareil inconnu ne devrait pas pouvoir
              se brancher au réseau et accéder à tout. Dans ce projet de 4e
              année, mené à cinq, nous construisons un système qui vérifie qui
              se connecte avant de lui ouvrir l'accès.
            </p>
          </Section>

          <Section title="Ma partie : l'annuaire" id={slugify("Ma partie")}>
            <p>
              L'annuaire est le registre central de l'entreprise : il contient
              les comptes des personnes et des machines, rangés par groupes.
              C'est lui qui permet de savoir qui a le droit d'entrer.
            </p>
            <p>Dans la maquette du projet, j'ai créé :</p>
            <ul>
              <li>
                des <strong>groupes par profil</strong> : employés,
                administrateurs, invités ;
              </li>
              <li>
                des <strong>comptes de test</strong>, dont le compte d'un
                salarié qui a quitté l'entreprise, désactivé, pour vérifier
                qu'il sera bien refusé ;
              </li>
              <li>
                un{" "}
                <strong>
                  compte réservé au serveur qui vérifie les connexions
                </strong>
                , qui peut seulement lire l'annuaire, sans rien modifier.
              </li>
            </ul>
            <FigurePlaceholder />
            <p>
              J'ai aussi présenté à l'oral le fonctionnement des annuaires et
              les attaques qui les visent.
            </p>
            <p>
              Le diaporama de ma présentation :{" "}
              <a
                href="/docs/identites-et-annuaires.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-blue underline underline-offset-2 hover:text-blue-deep"
              >
                Identités et annuaires (PDF)
              </a>
            </p>
          </Section>

          <Section title="Ce que je recommande">
            <p>
              Se connecter avec un mot de passe est simple, mais un mot de
              passe peut être volé, par exemple avec un faux réseau Wi-Fi. Je
              recommande d'utiliser plutôt un <strong>certificat</strong>{" "}
              installé sur l'ordinateur : il n'y a rien à taper, donc rien à
              voler.
            </p>
          </Section>

          <Section title="Où en est le projet">
            <p>
              La maquette est en cours de finalisation. Il reste à tester, avec
              le reste de l'équipe, que le salarié parti est bien refusé. Je
              mettrai cette page à jour après ce test.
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
