import { Link, useNavigate } from 'react-router-dom';

const ViewTransitionLink = ({ to, replace, state, onClick, ...props }) => {
  const navigate = useNavigate();

  const handleClick = (event) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target
    ) {
      return;
    }

    event.preventDefault();
    const transition = () => navigate(to, { replace, state });

    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(transition);
    } else {
      transition();
    }
  };

  return <Link to={to} replace={replace} state={state} onClick={handleClick} {...props} />;
};

export default ViewTransitionLink;
