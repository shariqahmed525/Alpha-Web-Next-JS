import TextInput from "@/components/inputs/TextInput"
import BasicButton from "@/components/inputs/buttons/BasicButton"
import { MdAdd, MdDelete } from "react-icons/md"
import { Question } from "./RushClientPage"

interface QuestionProps {
  question: Question
  onChange: (question: Question) => void
  remove: () => void
}

const Question = ({ question, onChange, remove }: QuestionProps) => {
  return <div className="flex p-2 gap-2 items-center dark:bg-neutral-900 rounded-md">
    <TextInput value={question.question} onChange={(e) => onChange({ question: e.currentTarget.value, id: question.id })} />
    <MdDelete
      size={20} onClick={() => remove()} className={'cursor-pointer hover:text-red-500 transition-all'} />
  </div>
}

interface QuestionInputProps {
  questions: Question[]
  setQuestions: (questions: Question[]) => void
}

const QuestionInput = ({ questions, setQuestions }: QuestionInputProps) => {
  return <div className="w-full dark:bg-neutral-800 rounded-md space-y-2 p-2">
    <div className="p-2 gap-2 dark:bg-neutral-900 rounded-md">
      Name
      <a className="text-red-500 font-medium text-xs ml-1">required</a>
    </div>
    <div className="flex p-2 gap-2 items-center dark:bg-neutral-900 rounded-md">
      Phone Number
      <a className="text-red-500 font-medium text-xs ml-1">required</a>
    </div>
    <div className="flex p-2 gap-2 items-center dark:bg-neutral-900 rounded-md">
      Grade
      <a className="text-red-500 font-medium text-xs ml-1">required</a>
    </div>
    {questions.map(q =>
      <Question
        key={q.id}
        question={q}
        onChange={(q) => setQuestions(questions.map(qs => qs.id === q.id ? q : qs))}
        remove={() => setQuestions(questions.filter(qs => qs.id !== q.id))}
      />
    )}
    <div>
      <button
        onClick={(e) => {
          e.preventDefault()
          setQuestions([...questions, { question: "", id: Math.random() }])
        }}
        className="w-full dark:text-neutral-300 hover:dark:text-black font-bold rounded-lg p-2 hover:dark:bg-white transition-all cursor-pointer flex items-center justify-center"
      >
        <div className="transition-all mr-2 hover"><MdAdd /></div>
        <div className="transition-all">Add Question</div>
      </button>
    </div>
  </div>
}

export default QuestionInput
