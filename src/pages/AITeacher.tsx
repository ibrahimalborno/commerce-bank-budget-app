import { useLocation } from "react-router-dom";
import ChatBox from "../components/ChatBox";
import PageHeader from "../components/PageHeader";

export default function AITeacher() {
  const { state } = useLocation();
  return (
    <>
      <PageHeader title="AI Teacher">
        Answers are for learning and can be wrong. They aren't financial advice.
      </PageHeader>
      <ChatBox firstQuestion={state?.question} />
    </>
  );
}
