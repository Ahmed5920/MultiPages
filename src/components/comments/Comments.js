import { useState,useEffect, useCallback } from 'react';
import classes from './Comments.module.css';
import NewCommentForm from './NewCommentForm';
import CommentsList from './CommentsList';
import { useParams,useNavigate } from 'react-router-dom';
import useHttp from '../../hooks/use-http';
import { getAllComments } from '../../lib/api';
import LoadingSpinner from '../UI/LoadingSpinner';

const Comments = () => {
  const {sendRequest,status,data,error} = useHttp(getAllComments,true);
  const [isAddingComment, setIsAddingComment] = useState(false);
  const params = useParams();
  const {quoteId} = params; 
  const navigate = useNavigate();

  // it getet comments when the page is reloaded
  useEffect(()=>{
    sendRequest(quoteId);
  },[sendRequest,quoteId])

  const startAddCommentHandler = () => {
    setIsAddingComment(true);
  };

  // it get comments when added comment is finished
  const commentAddedHandler = useCallback(() => {
    sendRequest(quoteId);
  }, [sendRequest, quoteId]);

  let comments;

  if (status === 'pending') {
    comments = (
      <div className='centered'>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    comments= (
      <div>
        <p className="centered focused">{error}</p>
        <button className="centered btn" onClick={() => navigate(0)}>
          Refresh
        </button>
      </div>
    );
  }
  
  if (status === 'completed' && data && data.length > 0) {
    comments = <CommentsList comments={data} />;
  }
  
  if (status === 'completed' && (!data || data.length === 0)) {
    comments = <p className='centered'>No Comments added yet</p>;
  }

  return (
    <section className={classes.comments}>
      <h2>User Comments</h2>
      {!isAddingComment && (
        <button className='btn' onClick={startAddCommentHandler}>
          Add a Comment
        </button>
      )}
      {isAddingComment && <NewCommentForm quoteId={quoteId} onAddedComment={commentAddedHandler}/>}
      {comments}
    </section>
  );
};

export default Comments;