// Questions et réponses, toujours visibles : la question en gras, la réponse dessous.
export default function QuestionList({ items }) {
  return (
    <div>
      {items.map(({ question, answer }) => (
        <div key={question} className="mt-6 first:mt-0">
          <p>
            <strong>{question}</strong>
          </p>
          <p className="mt-1.5">{answer}</p>
        </div>
      ))}
    </div>
  );
}
