import { useLocation } from "react-router-dom";
import ChatBox from "../components/ChatBox";
import PageTop from "../components/PageTop";

export default function Coach() {
  const { state } = useLocation();
  return (
    <>
      <PageTop title="Coach">
        Answers can be wrong, and they aren't financial advice.
      </PageTop>
      <ChatBox firstQuestion={state?.question} />
    </>
  );
}
