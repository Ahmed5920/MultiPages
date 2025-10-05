import QuoteForm from "../components/quotes/QuoteForm";
import { useNavigate } from "react-router-dom";
import useHttp from "../hooks/use-http";
import { addQuote } from "../lib/api";
import { useEffect } from "react";

const NewQuote = () => {
  const { sendRequest, status, error } = useHttp(addQuote);
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "completed" && !error) {
      navigate("/quotes");
    }
  }, [status, error, navigate]);

  const addQuotaHandler = (quotaData) => {
    sendRequest(quotaData);
  };

  if (status === "completed" && error) {
    return (
      <div>
        <p className="centered focused">{error}</p>
        <button className="centered btn" onClick={() => navigate(0)}>Refresh</button>
      </div>
    );
  }

  return (
    <QuoteForm onAddQuote={addQuotaHandler} isLoading={status === "pending"} />
  );
};

export default NewQuote;
