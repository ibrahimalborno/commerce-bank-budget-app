import { useLocation } from "react-router-dom";
import ChatBox from "../components/ChatBox";

export default function Coach() {
  const { state } = useLocation();
  return (
    <div className="wrap pt-5 pb-28 md:pb-8">
      <h1 className="text-5xl tracking-[-0.06em] sm:text-6xl">
        Ask me about money.
      </h1>
      <p className="text-haze mt-3 mb-7 text-lg">
        Answers can be wrong, and they aren't financial advice.
      </p>
      <ChatBox firstQuestion={state?.question} />
    </div>
  );
}
