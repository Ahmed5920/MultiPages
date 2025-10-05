import { Outlet, useParams, Link, useMatch, useNavigate } from "react-router-dom";
import HighlightedQuote from "../components/quotes/HighlightedQuote";
import useHttp from "../hooks/use-http";
import { getSingleQuote } from "../lib/api";
import { useEffect } from "react";
import LoadingSpinner from "../components/UI/LoadingSpinner";

const QuoteDetails = () => {
  const { sendRequest ,status ,data: loadedQuote ,error } = useHttp(getSingleQuote,true)
  const match = useMatch("/quotes/:quoteId/comments");
  const params = useParams();
  const navigate = useNavigate();
  const {quoteId} = params;

  //use use location instead of match
  // const location = useLocation();

  useEffect(()=>{
    sendRequest(quoteId);
  },[sendRequest,quoteId])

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

  if(!loadedQuote.text){
    return <p className="centered">No Quota Found</p>
  }

  // const isCommentsShow = location.pathname.endsWith("/comments");

  return (
    <div>
      <HighlightedQuote text={loadedQuote.text} author={loadedQuote.author} />
      {!match && (
        <div className="centered">
          <Link className="btn--flat" to={"comments"}>
            Comments
          </Link>
        </div>
      )}
      <Outlet />
    </div>
  );
};

export default QuoteDetails;
