import { useEffect } from "react";
import QuoteList from "../components/quotes/QuoteList";
import useHttp from "../hooks/use-http";
import { getAllQuotes } from "../lib/api";
import LoadingSpinner from "../components/UI/LoadingSpinner";
import { useNavigate } from "react-router-dom";
import NoQuotesFound from "../components/quotes/NoQuotesFound";

const AllQuotes = () => {
  const navigate = useNavigate();
  const {
    sendRequest,
    status,
    error,
    data: loadedQuotes,
  } = useHttp(getAllQuotes, true);

  useEffect(() => {
    sendRequest();
  }, [sendRequest]);

  if (status === "pending") {
    return (
      <div className="centered">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p className="centered focused">{error}</p>
        <button className="centered btn" onClick={() => navigate(0)}>
          Refresh
        </button>
      </div>
    );
  }

  if (status === "completed" && (!loadedQuotes || loadedQuotes.length === 0)) {
    return <NoQuotesFound />;
  }


    return <QuoteList quotes={loadedQuotes} />;

};

export default AllQuotes;
